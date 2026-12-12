import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptMarketplaceRegistrationInput as Schemas_AcceptMarketplaceRegistrationInput,
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateIamRoleToResourceInput as Schemas_AssociateIamRoleToResourceInput,
  AssociateVirtualMachinesToExadbVmClusterInput as Schemas_AssociateVirtualMachinesToExadbVmClusterInput,
  AssociateVirtualMachinesToExadbVmClusterOutput as Schemas_AssociateVirtualMachinesToExadbVmClusterOutput,
  ConflictException as Schemas_ConflictException,
  CreateAutonomousDatabaseBackupInput as Schemas_CreateAutonomousDatabaseBackupInput,
  CreateAutonomousDatabaseBackupOutput as Schemas_CreateAutonomousDatabaseBackupOutput,
  CreateAutonomousDatabaseInput as Schemas_CreateAutonomousDatabaseInput,
  CreateAutonomousDatabaseOutput as Schemas_CreateAutonomousDatabaseOutput,
  CreateAutonomousDatabaseWalletInput as Schemas_CreateAutonomousDatabaseWalletInput,
  CreateAutonomousDatabaseWalletOutput as Schemas_CreateAutonomousDatabaseWalletOutput,
  CreateCloudAutonomousVmClusterInput as Schemas_CreateCloudAutonomousVmClusterInput,
  CreateCloudAutonomousVmClusterOutput as Schemas_CreateCloudAutonomousVmClusterOutput,
  CreateCloudExadataInfrastructureInput as Schemas_CreateCloudExadataInfrastructureInput,
  CreateCloudExadataInfrastructureOutput as Schemas_CreateCloudExadataInfrastructureOutput,
  CreateCloudVmClusterInput as Schemas_CreateCloudVmClusterInput,
  CreateCloudVmClusterOutput as Schemas_CreateCloudVmClusterOutput,
  CreateExadbVmClusterInput as Schemas_CreateExadbVmClusterInput,
  CreateExadbVmClusterOutput as Schemas_CreateExadbVmClusterOutput,
  CreateExascaleDbStorageVaultInput as Schemas_CreateExascaleDbStorageVaultInput,
  CreateExascaleDbStorageVaultOutput as Schemas_CreateExascaleDbStorageVaultOutput,
  CreateOdbNetworkInput as Schemas_CreateOdbNetworkInput,
  CreateOdbNetworkOutput as Schemas_CreateOdbNetworkOutput,
  CreateOdbPeeringConnectionInput as Schemas_CreateOdbPeeringConnectionInput,
  CreateOdbPeeringConnectionOutput as Schemas_CreateOdbPeeringConnectionOutput,
  DeleteAutonomousDatabaseBackupInput as Schemas_DeleteAutonomousDatabaseBackupInput,
  DeleteAutonomousDatabaseInput as Schemas_DeleteAutonomousDatabaseInput,
  DeleteCloudAutonomousVmClusterInput as Schemas_DeleteCloudAutonomousVmClusterInput,
  DeleteCloudExadataInfrastructureInput as Schemas_DeleteCloudExadataInfrastructureInput,
  DeleteCloudVmClusterInput as Schemas_DeleteCloudVmClusterInput,
  DeleteExadbVmClusterInput as Schemas_DeleteExadbVmClusterInput,
  DeleteExascaleDbStorageVaultInput as Schemas_DeleteExascaleDbStorageVaultInput,
  DeleteOdbNetworkInput as Schemas_DeleteOdbNetworkInput,
  DeleteOdbPeeringConnectionInput as Schemas_DeleteOdbPeeringConnectionInput,
  DisassociateIamRoleFromResourceInput as Schemas_DisassociateIamRoleFromResourceInput,
  DisassociateVirtualMachinesFromExadbVmClusterInput as Schemas_DisassociateVirtualMachinesFromExadbVmClusterInput,
  DisassociateVirtualMachinesFromExadbVmClusterOutput as Schemas_DisassociateVirtualMachinesFromExadbVmClusterOutput,
  FailoverAutonomousDatabaseInput as Schemas_FailoverAutonomousDatabaseInput,
  FailoverAutonomousDatabaseOutput as Schemas_FailoverAutonomousDatabaseOutput,
  GetAutonomousDatabaseBackupInput as Schemas_GetAutonomousDatabaseBackupInput,
  GetAutonomousDatabaseBackupOutput as Schemas_GetAutonomousDatabaseBackupOutput,
  GetAutonomousDatabaseInput as Schemas_GetAutonomousDatabaseInput,
  GetAutonomousDatabaseOutput as Schemas_GetAutonomousDatabaseOutput,
  GetAutonomousDatabaseWalletDetailsInput as Schemas_GetAutonomousDatabaseWalletDetailsInput,
  GetAutonomousDatabaseWalletDetailsOutput as Schemas_GetAutonomousDatabaseWalletDetailsOutput,
  GetCloudAutonomousVmClusterInput as Schemas_GetCloudAutonomousVmClusterInput,
  GetCloudAutonomousVmClusterOutput as Schemas_GetCloudAutonomousVmClusterOutput,
  GetCloudExadataInfrastructureInput as Schemas_GetCloudExadataInfrastructureInput,
  GetCloudExadataInfrastructureOutput as Schemas_GetCloudExadataInfrastructureOutput,
  GetCloudExadataInfrastructureUnallocatedResourcesInput as Schemas_GetCloudExadataInfrastructureUnallocatedResourcesInput,
  GetCloudExadataInfrastructureUnallocatedResourcesOutput as Schemas_GetCloudExadataInfrastructureUnallocatedResourcesOutput,
  GetCloudVmClusterInput as Schemas_GetCloudVmClusterInput,
  GetCloudVmClusterOutput as Schemas_GetCloudVmClusterOutput,
  GetDbNodeInput as Schemas_GetDbNodeInput,
  GetDbNodeOutput as Schemas_GetDbNodeOutput,
  GetDbServerInput as Schemas_GetDbServerInput,
  GetDbServerOutput as Schemas_GetDbServerOutput,
  GetExadbVmClusterInput as Schemas_GetExadbVmClusterInput,
  GetExadbVmClusterOutput as Schemas_GetExadbVmClusterOutput,
  GetExascaleDbStorageVaultInput as Schemas_GetExascaleDbStorageVaultInput,
  GetExascaleDbStorageVaultOutput as Schemas_GetExascaleDbStorageVaultOutput,
  GetOciOnboardingStatusInput as Schemas_GetOciOnboardingStatusInput,
  GetOciOnboardingStatusOutput as Schemas_GetOciOnboardingStatusOutput,
  GetOdbNetworkInput as Schemas_GetOdbNetworkInput,
  GetOdbNetworkOutput as Schemas_GetOdbNetworkOutput,
  GetOdbPeeringConnectionInput as Schemas_GetOdbPeeringConnectionInput,
  GetOdbPeeringConnectionOutput as Schemas_GetOdbPeeringConnectionOutput,
  InitializeServiceInput as Schemas_InitializeServiceInput,
  InternalServerException as Schemas_InternalServerException,
  ListAutonomousDatabaseBackupsInput as Schemas_ListAutonomousDatabaseBackupsInput,
  ListAutonomousDatabaseBackupsOutput as Schemas_ListAutonomousDatabaseBackupsOutput,
  ListAutonomousDatabaseCharacterSetsInput as Schemas_ListAutonomousDatabaseCharacterSetsInput,
  ListAutonomousDatabaseCharacterSetsOutput as Schemas_ListAutonomousDatabaseCharacterSetsOutput,
  ListAutonomousDatabaseClonesInput as Schemas_ListAutonomousDatabaseClonesInput,
  ListAutonomousDatabaseClonesOutput as Schemas_ListAutonomousDatabaseClonesOutput,
  ListAutonomousDatabasePeersInput as Schemas_ListAutonomousDatabasePeersInput,
  ListAutonomousDatabasePeersOutput as Schemas_ListAutonomousDatabasePeersOutput,
  ListAutonomousDatabasesInput as Schemas_ListAutonomousDatabasesInput,
  ListAutonomousDatabasesOutput as Schemas_ListAutonomousDatabasesOutput,
  ListAutonomousDatabaseVersionsInput as Schemas_ListAutonomousDatabaseVersionsInput,
  ListAutonomousDatabaseVersionsOutput as Schemas_ListAutonomousDatabaseVersionsOutput,
  ListAutonomousVirtualMachinesInput as Schemas_ListAutonomousVirtualMachinesInput,
  ListAutonomousVirtualMachinesOutput as Schemas_ListAutonomousVirtualMachinesOutput,
  ListCloudAutonomousVmClustersInput as Schemas_ListCloudAutonomousVmClustersInput,
  ListCloudAutonomousVmClustersOutput as Schemas_ListCloudAutonomousVmClustersOutput,
  ListCloudExadataInfrastructuresInput as Schemas_ListCloudExadataInfrastructuresInput,
  ListCloudExadataInfrastructuresOutput as Schemas_ListCloudExadataInfrastructuresOutput,
  ListCloudVmClustersInput as Schemas_ListCloudVmClustersInput,
  ListCloudVmClustersOutput as Schemas_ListCloudVmClustersOutput,
  ListDbNodesInput as Schemas_ListDbNodesInput,
  ListDbNodesOutput as Schemas_ListDbNodesOutput,
  ListDbServersInput as Schemas_ListDbServersInput,
  ListDbServersOutput as Schemas_ListDbServersOutput,
  ListDbSystemShapesInput as Schemas_ListDbSystemShapesInput,
  ListDbSystemShapesOutput as Schemas_ListDbSystemShapesOutput,
  ListExadbVmClustersInput as Schemas_ListExadbVmClustersInput,
  ListExadbVmClustersOutput as Schemas_ListExadbVmClustersOutput,
  ListExascaleDbStorageVaultsInput as Schemas_ListExascaleDbStorageVaultsInput,
  ListExascaleDbStorageVaultsOutput as Schemas_ListExascaleDbStorageVaultsOutput,
  ListFlexComponentsInput as Schemas_ListFlexComponentsInput,
  ListFlexComponentsOutput as Schemas_ListFlexComponentsOutput,
  ListGiMinorVersionsInput as Schemas_ListGiMinorVersionsInput,
  ListGiMinorVersionsOutput as Schemas_ListGiMinorVersionsOutput,
  ListGiVersionsInput as Schemas_ListGiVersionsInput,
  ListGiVersionsOutput as Schemas_ListGiVersionsOutput,
  ListOdbNetworksInput as Schemas_ListOdbNetworksInput,
  ListOdbNetworksOutput as Schemas_ListOdbNetworksOutput,
  ListOdbPeeringConnectionsInput as Schemas_ListOdbPeeringConnectionsInput,
  ListOdbPeeringConnectionsOutput as Schemas_ListOdbPeeringConnectionsOutput,
  ListSystemVersionsInput as Schemas_ListSystemVersionsInput,
  ListSystemVersionsOutput as Schemas_ListSystemVersionsOutput,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RebootAutonomousDatabaseInput as Schemas_RebootAutonomousDatabaseInput,
  RebootAutonomousDatabaseOutput as Schemas_RebootAutonomousDatabaseOutput,
  RebootDbNodeInput as Schemas_RebootDbNodeInput,
  RebootDbNodeOutput as Schemas_RebootDbNodeOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreAutonomousDatabaseInput as Schemas_RestoreAutonomousDatabaseInput,
  RestoreAutonomousDatabaseOutput as Schemas_RestoreAutonomousDatabaseOutput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ShrinkAutonomousDatabaseInput as Schemas_ShrinkAutonomousDatabaseInput,
  ShrinkAutonomousDatabaseOutput as Schemas_ShrinkAutonomousDatabaseOutput,
  StartAutonomousDatabaseInput as Schemas_StartAutonomousDatabaseInput,
  StartAutonomousDatabaseOutput as Schemas_StartAutonomousDatabaseOutput,
  StartDbNodeInput as Schemas_StartDbNodeInput,
  StartDbNodeOutput as Schemas_StartDbNodeOutput,
  StopAutonomousDatabaseInput as Schemas_StopAutonomousDatabaseInput,
  StopAutonomousDatabaseOutput as Schemas_StopAutonomousDatabaseOutput,
  StopDbNodeInput as Schemas_StopDbNodeInput,
  StopDbNodeOutput as Schemas_StopDbNodeOutput,
  SwitchoverAutonomousDatabaseInput as Schemas_SwitchoverAutonomousDatabaseInput,
  SwitchoverAutonomousDatabaseOutput as Schemas_SwitchoverAutonomousDatabaseOutput,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAutonomousDatabaseBackupInput as Schemas_UpdateAutonomousDatabaseBackupInput,
  UpdateAutonomousDatabaseBackupOutput as Schemas_UpdateAutonomousDatabaseBackupOutput,
  UpdateAutonomousDatabaseInput as Schemas_UpdateAutonomousDatabaseInput,
  UpdateAutonomousDatabaseOutput as Schemas_UpdateAutonomousDatabaseOutput,
  UpdateCloudExadataInfrastructureInput as Schemas_UpdateCloudExadataInfrastructureInput,
  UpdateCloudExadataInfrastructureOutput as Schemas_UpdateCloudExadataInfrastructureOutput,
  UpdateExadbVmClusterInput as Schemas_UpdateExadbVmClusterInput,
  UpdateExadbVmClusterOutput as Schemas_UpdateExadbVmClusterOutput,
  UpdateExascaleCloudExadataInfrastructureInput as Schemas_UpdateExascaleCloudExadataInfrastructureInput,
  UpdateExascaleCloudExadataInfrastructureOutput as Schemas_UpdateExascaleCloudExadataInfrastructureOutput,
  UpdateExascaleDbStorageVaultInput as Schemas_UpdateExascaleDbStorageVaultInput,
  UpdateExascaleDbStorageVaultOutput as Schemas_UpdateExascaleDbStorageVaultOutput,
  UpdateOdbNetworkInput as Schemas_UpdateOdbNetworkInput,
  UpdateOdbNetworkOutput as Schemas_UpdateOdbNetworkOutput,
  UpdateOdbPeeringConnectionInput as Schemas_UpdateOdbPeeringConnectionInput,
  UpdateOdbPeeringConnectionOutput as Schemas_UpdateOdbPeeringConnectionOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const odbService: AwsServiceDefinition = {
  service: "com.amazonaws.odb#Odb",
  version: "2024-08-20",
  protocol: "awsJson1_0",
  signingName: "odb",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://odb.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://odb.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://odb.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://odb.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://odb.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://odb.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://odb-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://odb-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://odb-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://odb-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://odb-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://odb-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://odb.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://odb.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://odb.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://odb.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://odb.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://odb.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://odb-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://odb-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://odb-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://odb-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://odb-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://odb-fips.{region}.api.amazonwebservices.eu",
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

const odbErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const odbErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const odbErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const odbErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const odbErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const odbErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const odbErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const acceptMarketplaceRegistrationOperation = () =>
  ({
    name: "AcceptMarketplaceRegistration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.AcceptMarketplaceRegistration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AcceptMarketplaceRegistrationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptMarketplaceRegistrationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const associateIamRoleToResourceOperation = () =>
  ({
    name: "AssociateIamRoleToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.AssociateIamRoleToResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateIamRoleToResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateIamRoleToResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const associateVirtualMachinesToExadbVmClusterOperation = () =>
  ({
    name: "AssociateVirtualMachinesToExadbVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.AssociateVirtualMachinesToExadbVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateVirtualMachinesToExadbVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateVirtualMachinesToExadbVmClusterInput,
    output: Schemas_AssociateVirtualMachinesToExadbVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createAutonomousDatabaseOperation = () =>
  ({
    name: "CreateAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAutonomousDatabaseInput,
    output: Schemas_CreateAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createAutonomousDatabaseBackupOperation = () =>
  ({
    name: "CreateAutonomousDatabaseBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateAutonomousDatabaseBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateAutonomousDatabaseBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAutonomousDatabaseBackupInput,
    output: Schemas_CreateAutonomousDatabaseBackupOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createAutonomousDatabaseWalletOperation = () =>
  ({
    name: "CreateAutonomousDatabaseWallet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateAutonomousDatabaseWallet",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateAutonomousDatabaseWalletInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAutonomousDatabaseWalletInput,
    output: Schemas_CreateAutonomousDatabaseWalletOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createCloudAutonomousVmClusterOperation = () =>
  ({
    name: "CreateCloudAutonomousVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateCloudAutonomousVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateCloudAutonomousVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCloudAutonomousVmClusterInput,
    output: Schemas_CreateCloudAutonomousVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createCloudExadataInfrastructureOperation = () =>
  ({
    name: "CreateCloudExadataInfrastructure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateCloudExadataInfrastructure",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateCloudExadataInfrastructureInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCloudExadataInfrastructureInput,
    output: Schemas_CreateCloudExadataInfrastructureOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createCloudVmClusterOperation = () =>
  ({
    name: "CreateCloudVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateCloudVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateCloudVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCloudVmClusterInput,
    output: Schemas_CreateCloudVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createExadbVmClusterOperation = () =>
  ({
    name: "CreateExadbVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateExadbVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateExadbVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateExadbVmClusterInput,
    output: Schemas_CreateExadbVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createExascaleDbStorageVaultOperation = () =>
  ({
    name: "CreateExascaleDbStorageVault",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateExascaleDbStorageVault",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateExascaleDbStorageVaultInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateExascaleDbStorageVaultInput,
    output: Schemas_CreateExascaleDbStorageVaultOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createOdbNetworkOperation = () =>
  ({
    name: "CreateOdbNetwork",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateOdbNetwork",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateOdbNetworkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateOdbNetworkInput,
    output: Schemas_CreateOdbNetworkOutput,
    errors: [
      odbErrorValidationException,
      odbErrorServiceQuotaExceededException,
      odbErrorAccessDeniedException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const createOdbPeeringConnectionOperation = () =>
  ({
    name: "CreateOdbPeeringConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.CreateOdbPeeringConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateOdbPeeringConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateOdbPeeringConnectionInput,
    output: Schemas_CreateOdbPeeringConnectionOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteAutonomousDatabaseOperation = () =>
  ({
    name: "DeleteAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAutonomousDatabaseInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteAutonomousDatabaseBackupOperation = () =>
  ({
    name: "DeleteAutonomousDatabaseBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteAutonomousDatabaseBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAutonomousDatabaseBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAutonomousDatabaseBackupInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteCloudAutonomousVmClusterOperation = () =>
  ({
    name: "DeleteCloudAutonomousVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteCloudAutonomousVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteCloudAutonomousVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCloudAutonomousVmClusterInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteCloudExadataInfrastructureOperation = () =>
  ({
    name: "DeleteCloudExadataInfrastructure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteCloudExadataInfrastructure",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteCloudExadataInfrastructureInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCloudExadataInfrastructureInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteCloudVmClusterOperation = () =>
  ({
    name: "DeleteCloudVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteCloudVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteCloudVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCloudVmClusterInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteExadbVmClusterOperation = () =>
  ({
    name: "DeleteExadbVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteExadbVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteExadbVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteExadbVmClusterInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteExascaleDbStorageVaultOperation = () =>
  ({
    name: "DeleteExascaleDbStorageVault",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteExascaleDbStorageVault",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteExascaleDbStorageVaultInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteExascaleDbStorageVaultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteOdbNetworkOperation = () =>
  ({
    name: "DeleteOdbNetwork",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteOdbNetwork",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteOdbNetworkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteOdbNetworkInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const deleteOdbPeeringConnectionOperation = () =>
  ({
    name: "DeleteOdbPeeringConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DeleteOdbPeeringConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteOdbPeeringConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteOdbPeeringConnectionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const disassociateIamRoleFromResourceOperation = () =>
  ({
    name: "DisassociateIamRoleFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DisassociateIamRoleFromResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateIamRoleFromResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateIamRoleFromResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const disassociateVirtualMachinesFromExadbVmClusterOperation = () =>
  ({
    name: "DisassociateVirtualMachinesFromExadbVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DisassociateVirtualMachinesFromExadbVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateVirtualMachinesFromExadbVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateVirtualMachinesFromExadbVmClusterInput,
    output: Schemas_DisassociateVirtualMachinesFromExadbVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const failoverAutonomousDatabaseOperation = () =>
  ({
    name: "FailoverAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.FailoverAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_FailoverAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_FailoverAutonomousDatabaseInput,
    output: Schemas_FailoverAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getAutonomousDatabaseOperation = () =>
  ({
    name: "GetAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAutonomousDatabaseInput,
    output: Schemas_GetAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getAutonomousDatabaseBackupOperation = () =>
  ({
    name: "GetAutonomousDatabaseBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetAutonomousDatabaseBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAutonomousDatabaseBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAutonomousDatabaseBackupInput,
    output: Schemas_GetAutonomousDatabaseBackupOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getAutonomousDatabaseWalletDetailsOperation = () =>
  ({
    name: "GetAutonomousDatabaseWalletDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetAutonomousDatabaseWalletDetails",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAutonomousDatabaseWalletDetailsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAutonomousDatabaseWalletDetailsInput,
    output: Schemas_GetAutonomousDatabaseWalletDetailsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getCloudAutonomousVmClusterOperation = () =>
  ({
    name: "GetCloudAutonomousVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetCloudAutonomousVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCloudAutonomousVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCloudAutonomousVmClusterInput,
    output: Schemas_GetCloudAutonomousVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getCloudExadataInfrastructureOperation = () =>
  ({
    name: "GetCloudExadataInfrastructure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetCloudExadataInfrastructure",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCloudExadataInfrastructureInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCloudExadataInfrastructureInput,
    output: Schemas_GetCloudExadataInfrastructureOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getCloudExadataInfrastructureUnallocatedResourcesOperation = () =>
  ({
    name: "GetCloudExadataInfrastructureUnallocatedResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetCloudExadataInfrastructureUnallocatedResources",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_GetCloudExadataInfrastructureUnallocatedResourcesInput.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_GetCloudExadataInfrastructureUnallocatedResourcesInput,
    output: Schemas_GetCloudExadataInfrastructureUnallocatedResourcesOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getCloudVmClusterOperation = () =>
  ({
    name: "GetCloudVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetCloudVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCloudVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCloudVmClusterInput,
    output: Schemas_GetCloudVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getDbNodeOperation = () =>
  ({
    name: "GetDbNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetDbNode",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDbNodeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDbNodeInput,
    output: Schemas_GetDbNodeOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getDbServerOperation = () =>
  ({
    name: "GetDbServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetDbServer",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDbServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDbServerInput,
    output: Schemas_GetDbServerOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getExadbVmClusterOperation = () =>
  ({
    name: "GetExadbVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetExadbVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetExadbVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetExadbVmClusterInput,
    output: Schemas_GetExadbVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getExascaleDbStorageVaultOperation = () =>
  ({
    name: "GetExascaleDbStorageVault",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetExascaleDbStorageVault",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetExascaleDbStorageVaultInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetExascaleDbStorageVaultInput,
    output: Schemas_GetExascaleDbStorageVaultOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getOciOnboardingStatusOperation = () =>
  ({
    name: "GetOciOnboardingStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetOciOnboardingStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetOciOnboardingStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetOciOnboardingStatusInput,
    output: Schemas_GetOciOnboardingStatusOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getOdbNetworkOperation = () =>
  ({
    name: "GetOdbNetwork",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetOdbNetwork",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetOdbNetworkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetOdbNetworkInput,
    output: Schemas_GetOdbNetworkOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const getOdbPeeringConnectionOperation = () =>
  ({
    name: "GetOdbPeeringConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.GetOdbPeeringConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetOdbPeeringConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetOdbPeeringConnectionInput,
    output: Schemas_GetOdbPeeringConnectionOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const initializeServiceOperation = () =>
  ({
    name: "InitializeService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.InitializeService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_InitializeServiceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_InitializeServiceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabaseBackupsOperation = () =>
  ({
    name: "ListAutonomousDatabaseBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabaseBackups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousDatabaseBackupsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousDatabaseBackupsInput,
    output: Schemas_ListAutonomousDatabaseBackupsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabaseCharacterSetsOperation = () =>
  ({
    name: "ListAutonomousDatabaseCharacterSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabaseCharacterSets",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousDatabaseCharacterSetsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousDatabaseCharacterSetsInput,
    output: Schemas_ListAutonomousDatabaseCharacterSetsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabaseClonesOperation = () =>
  ({
    name: "ListAutonomousDatabaseClones",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabaseClones",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousDatabaseClonesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousDatabaseClonesInput,
    output: Schemas_ListAutonomousDatabaseClonesOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabasePeersOperation = () =>
  ({
    name: "ListAutonomousDatabasePeers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabasePeers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousDatabasePeersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousDatabasePeersInput,
    output: Schemas_ListAutonomousDatabasePeersOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabaseVersionsOperation = () =>
  ({
    name: "ListAutonomousDatabaseVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabaseVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousDatabaseVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousDatabaseVersionsInput,
    output: Schemas_ListAutonomousDatabaseVersionsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabasesOperation = () =>
  ({
    name: "ListAutonomousDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabases",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousDatabasesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousDatabasesInput,
    output: Schemas_ListAutonomousDatabasesOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousVirtualMachinesOperation = () =>
  ({
    name: "ListAutonomousVirtualMachines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousVirtualMachines",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAutonomousVirtualMachinesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutonomousVirtualMachinesInput,
    output: Schemas_ListAutonomousVirtualMachinesOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listCloudAutonomousVmClustersOperation = () =>
  ({
    name: "ListCloudAutonomousVmClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListCloudAutonomousVmClusters",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCloudAutonomousVmClustersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCloudAutonomousVmClustersInput,
    output: Schemas_ListCloudAutonomousVmClustersOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listCloudExadataInfrastructuresOperation = () =>
  ({
    name: "ListCloudExadataInfrastructures",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListCloudExadataInfrastructures",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCloudExadataInfrastructuresInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCloudExadataInfrastructuresInput,
    output: Schemas_ListCloudExadataInfrastructuresOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listCloudVmClustersOperation = () =>
  ({
    name: "ListCloudVmClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListCloudVmClusters",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCloudVmClustersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCloudVmClustersInput,
    output: Schemas_ListCloudVmClustersOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listDbNodesOperation = () =>
  ({
    name: "ListDbNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListDbNodes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbNodesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbNodesInput,
    output: Schemas_ListDbNodesOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listDbServersOperation = () =>
  ({
    name: "ListDbServers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListDbServers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbServersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbServersInput,
    output: Schemas_ListDbServersOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listDbSystemShapesOperation = () =>
  ({
    name: "ListDbSystemShapes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListDbSystemShapes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbSystemShapesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbSystemShapesInput,
    output: Schemas_ListDbSystemShapesOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listExadbVmClustersOperation = () =>
  ({
    name: "ListExadbVmClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListExadbVmClusters",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListExadbVmClustersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListExadbVmClustersInput,
    output: Schemas_ListExadbVmClustersOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listExascaleDbStorageVaultsOperation = () =>
  ({
    name: "ListExascaleDbStorageVaults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListExascaleDbStorageVaults",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListExascaleDbStorageVaultsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListExascaleDbStorageVaultsInput,
    output: Schemas_ListExascaleDbStorageVaultsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listFlexComponentsOperation = () =>
  ({
    name: "ListFlexComponents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListFlexComponents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFlexComponentsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFlexComponentsInput,
    output: Schemas_ListFlexComponentsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listGiMinorVersionsOperation = () =>
  ({
    name: "ListGiMinorVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListGiMinorVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListGiMinorVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListGiMinorVersionsInput,
    output: Schemas_ListGiMinorVersionsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listGiVersionsOperation = () =>
  ({
    name: "ListGiVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListGiVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListGiVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListGiVersionsInput,
    output: Schemas_ListGiVersionsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listOdbNetworksOperation = () =>
  ({
    name: "ListOdbNetworks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListOdbNetworks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListOdbNetworksInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListOdbNetworksInput,
    output: Schemas_ListOdbNetworksOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listOdbPeeringConnectionsOperation = () =>
  ({
    name: "ListOdbPeeringConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListOdbPeeringConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListOdbPeeringConnectionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListOdbPeeringConnectionsInput,
    output: Schemas_ListOdbPeeringConnectionsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listSystemVersionsOperation = () =>
  ({
    name: "ListSystemVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListSystemVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSystemVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSystemVersionsInput,
    output: Schemas_ListSystemVersionsOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListTagsForResource",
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
    errors: [odbErrorResourceNotFoundException],
  }) as const;

const rebootAutonomousDatabaseOperation = () =>
  ({
    name: "RebootAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.RebootAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RebootAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RebootAutonomousDatabaseInput,
    output: Schemas_RebootAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const rebootDbNodeOperation = () =>
  ({
    name: "RebootDbNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.RebootDbNode",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RebootDbNodeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RebootDbNodeInput,
    output: Schemas_RebootDbNodeOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const restoreAutonomousDatabaseOperation = () =>
  ({
    name: "RestoreAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.RestoreAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RestoreAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RestoreAutonomousDatabaseInput,
    output: Schemas_RestoreAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const shrinkAutonomousDatabaseOperation = () =>
  ({
    name: "ShrinkAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ShrinkAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ShrinkAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ShrinkAutonomousDatabaseInput,
    output: Schemas_ShrinkAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const startAutonomousDatabaseOperation = () =>
  ({
    name: "StartAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.StartAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartAutonomousDatabaseInput,
    output: Schemas_StartAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const startDbNodeOperation = () =>
  ({
    name: "StartDbNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.StartDbNode",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartDbNodeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartDbNodeInput,
    output: Schemas_StartDbNodeOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const stopAutonomousDatabaseOperation = () =>
  ({
    name: "StopAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.StopAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopAutonomousDatabaseInput,
    output: Schemas_StopAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const stopDbNodeOperation = () =>
  ({
    name: "StopDbNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.StopDbNode",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopDbNodeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopDbNodeInput,
    output: Schemas_StopDbNodeOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const switchoverAutonomousDatabaseOperation = () =>
  ({
    name: "SwitchoverAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.SwitchoverAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SwitchoverAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SwitchoverAutonomousDatabaseInput,
    output: Schemas_SwitchoverAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.TagResource",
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
      odbErrorServiceQuotaExceededException,
      odbErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UntagResource",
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
    errors: [odbErrorResourceNotFoundException],
  }) as const;

const updateAutonomousDatabaseOperation = () =>
  ({
    name: "UpdateAutonomousDatabase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateAutonomousDatabase",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAutonomousDatabaseInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAutonomousDatabaseInput,
    output: Schemas_UpdateAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateAutonomousDatabaseBackupOperation = () =>
  ({
    name: "UpdateAutonomousDatabaseBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateAutonomousDatabaseBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAutonomousDatabaseBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAutonomousDatabaseBackupInput,
    output: Schemas_UpdateAutonomousDatabaseBackupOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateCloudExadataInfrastructureOperation = () =>
  ({
    name: "UpdateCloudExadataInfrastructure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateCloudExadataInfrastructure",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateCloudExadataInfrastructureInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateCloudExadataInfrastructureInput,
    output: Schemas_UpdateCloudExadataInfrastructureOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateExadbVmClusterOperation = () =>
  ({
    name: "UpdateExadbVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateExadbVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateExadbVmClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateExadbVmClusterInput,
    output: Schemas_UpdateExadbVmClusterOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateExascaleCloudExadataInfrastructureOperation = () =>
  ({
    name: "UpdateExascaleCloudExadataInfrastructure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateExascaleCloudExadataInfrastructure",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateExascaleCloudExadataInfrastructureInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateExascaleCloudExadataInfrastructureInput,
    output: Schemas_UpdateExascaleCloudExadataInfrastructureOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateExascaleDbStorageVaultOperation = () =>
  ({
    name: "UpdateExascaleDbStorageVault",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateExascaleDbStorageVault",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateExascaleDbStorageVaultInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateExascaleDbStorageVaultInput,
    output: Schemas_UpdateExascaleDbStorageVaultOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateOdbNetworkOperation = () =>
  ({
    name: "UpdateOdbNetwork",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateOdbNetwork",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateOdbNetworkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateOdbNetworkInput,
    output: Schemas_UpdateOdbNetworkOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateOdbPeeringConnectionOperation = () =>
  ({
    name: "UpdateOdbPeeringConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateOdbPeeringConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateOdbPeeringConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateOdbPeeringConnectionInput,
    output: Schemas_UpdateOdbPeeringConnectionOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

/** Registers the Amazon Web Services Marketplace token for your Amazon Web Services account to activate your Oracle Database@Amazon Web Services subscription. Success means AWS accepted the request. */
export const makeAcceptMarketplaceRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(acceptMarketplaceRegistrationOperation()),
  );

/** Associates an Amazon Web Services Identity and Access Management (IAM) service role with a specified resource to enable Amazon Web Services service integration. Success means AWS accepted the request. */
export const makeAssociateIamRoleToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(associateIamRoleToResourceOperation()),
  );

/** Adds virtual machines to the specified Exascale VM cluster. */
export const makeAssociateVirtualMachinesToExadbVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      associateVirtualMachinesToExadbVmClusterOperation(),
    ),
  );

/** Creates a new Autonomous Database. */
export const makeCreateAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createAutonomousDatabaseOperation()),
  );

/** Creates a new backup of the specified Autonomous Database. */
export const makeCreateAutonomousDatabaseBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createAutonomousDatabaseBackupOperation()),
  );

/** Creates a new wallet for the specified Autonomous Database. */
export const makeCreateAutonomousDatabaseWallet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createAutonomousDatabaseWalletOperation()),
  );

/** Creates a new Autonomous VM cluster in the specified Exadata infrastructure. */
export const makeCreateCloudAutonomousVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createCloudAutonomousVmClusterOperation()),
  );

/** Creates an Exadata infrastructure. */
export const makeCreateCloudExadataInfrastructure = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createCloudExadataInfrastructureOperation()),
  );

/** Creates a VM cluster on the specified Exadata infrastructure. */
export const makeCreateCloudVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createCloudVmClusterOperation()),
  );

/** Creates an Exascale VM cluster. */
export const makeCreateExadbVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createExadbVmClusterOperation()),
  );

/** Creates an Exascale storage vault. */
export const makeCreateExascaleDbStorageVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createExascaleDbStorageVaultOperation()),
  );

/** Creates an ODB network. */
export const makeCreateOdbNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createOdbNetworkOperation()),
  );

/** Creates a peering connection between an ODB network and a VPC. */
export const makeCreateOdbPeeringConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createOdbPeeringConnectionOperation()),
  );

/** Deletes the specified Autonomous Database. Success means AWS accepted the request. */
export const makeDeleteAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteAutonomousDatabaseOperation()),
  );

/** Deletes the specified Autonomous Database backup. Success means AWS accepted the request. */
export const makeDeleteAutonomousDatabaseBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteAutonomousDatabaseBackupOperation()),
  );

/** Deletes an Autonomous VM cluster. Success means AWS accepted the request. */
export const makeDeleteCloudAutonomousVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteCloudAutonomousVmClusterOperation()),
  );

/** Deletes the specified Exadata infrastructure. Before you use this operation, make sure to delete all of the VM clusters that are hosted on this Exadata infrastructure. Success means AWS accepted the request. */
export const makeDeleteCloudExadataInfrastructure = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteCloudExadataInfrastructureOperation()),
  );

/** Deletes the specified VM cluster. Success means AWS accepted the request. */
export const makeDeleteCloudVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteCloudVmClusterOperation()),
  );

/** Deletes the specified Exascale VM cluster. Success means AWS accepted the request. */
export const makeDeleteExadbVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteExadbVmClusterOperation()),
  );

/** Deletes the specified Exascale storage vault. Success means AWS accepted the request. */
export const makeDeleteExascaleDbStorageVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteExascaleDbStorageVaultOperation()),
  );

/** Deletes the specified ODB network. Success means AWS accepted the request. */
export const makeDeleteOdbNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteOdbNetworkOperation()),
  );

/** Deletes an ODB peering connection. Success means AWS accepted the request. */
export const makeDeleteOdbPeeringConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteOdbPeeringConnectionOperation()),
  );

/** Disassociates an Amazon Web Services Identity and Access Management (IAM) service role from a specified resource to disable Amazon Web Services service integration. Success means AWS accepted the request. */
export const makeDisassociateIamRoleFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(disassociateIamRoleFromResourceOperation()),
  );

/** Removes virtual machines from the specified Exascale VM cluster. */
export const makeDisassociateVirtualMachinesFromExadbVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      disassociateVirtualMachinesFromExadbVmClusterOperation(),
    ),
  );

/** Initiates a failover of the specified Autonomous Database to a standby peer database. */
export const makeFailoverAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(failoverAutonomousDatabaseOperation()),
  );

/** Gets information about a specific Autonomous Database. */
export const makeGetAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getAutonomousDatabaseOperation()),
  );

/** Gets information about a specific Autonomous Database backup. */
export const makeGetAutonomousDatabaseBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getAutonomousDatabaseBackupOperation()),
  );

/** Gets the wallet details for the specified Autonomous Database. */
export const makeGetAutonomousDatabaseWalletDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      getAutonomousDatabaseWalletDetailsOperation(),
    ),
  );

/** Gets information about a specific Autonomous VM cluster. */
export const makeGetCloudAutonomousVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getCloudAutonomousVmClusterOperation()),
  );

/** Returns information about the specified Exadata infrastructure. */
export const makeGetCloudExadataInfrastructure = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getCloudExadataInfrastructureOperation()),
  );

/** Retrieves information about unallocated resources in a specified Cloud Exadata Infrastructure. */
export const makeGetCloudExadataInfrastructureUnallocatedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      getCloudExadataInfrastructureUnallocatedResourcesOperation(),
    ),
  );

/** Returns information about the specified VM cluster. */
export const makeGetCloudVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getCloudVmClusterOperation()),
  );

/** Returns information about the specified DB node. */
export const makeGetDbNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getDbNodeOperation()),
  );

/** Returns information about the specified database server. */
export const makeGetDbServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getDbServerOperation()),
  );

/** Returns information about the specified Exascale VM cluster. */
export const makeGetExadbVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getExadbVmClusterOperation()),
  );

/** Returns information about the specified Exascale storage vault. */
export const makeGetExascaleDbStorageVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getExascaleDbStorageVaultOperation()),
  );

/** Returns the tenancy activation link and onboarding status for your Amazon Web Services account. */
export const makeGetOciOnboardingStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getOciOnboardingStatusOperation()),
  );

/** Returns information about the specified ODB network. */
export const makeGetOdbNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getOdbNetworkOperation()),
  );

/** Retrieves information about an ODB peering connection. */
export const makeGetOdbPeeringConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getOdbPeeringConnectionOperation()),
  );

/** Initializes the ODB service for the first time in an account. Success means AWS accepted the request. */
export const makeInitializeService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(initializeServiceOperation()),
  );

/** Lists the backups of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseBackupsPages to read subsequent pages. */
export const makeListAutonomousDatabaseBackups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabaseBackupsOperation()),
  );

/** Lists the available character sets for Autonomous Databases. This call returns one page. Use listAutonomousDatabaseCharacterSetsPages to read subsequent pages. */
export const makeListAutonomousDatabaseCharacterSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      listAutonomousDatabaseCharacterSetsOperation(),
    ),
  );

/** Lists the clones of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseClonesPages to read subsequent pages. */
export const makeListAutonomousDatabaseClones = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabaseClonesOperation()),
  );

/** Lists the peer databases of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabasePeersPages to read subsequent pages. */
export const makeListAutonomousDatabasePeers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabasePeersOperation()),
  );

/** Lists the available Oracle Database software versions for Autonomous Databases. This call returns one page. Use listAutonomousDatabaseVersionsPages to read subsequent pages. */
export const makeListAutonomousDatabaseVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabaseVersionsOperation()),
  );

/** Returns information about the Autonomous Databases owned by your Amazon Web Services account in the current Amazon Web Services Region. This call returns one page. Use listAutonomousDatabasesPages to read subsequent pages. */
export const makeListAutonomousDatabases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabasesOperation()),
  );

/** Lists all Autonomous VMs in an Autonomous VM cluster. This call returns one page. Use listAutonomousVirtualMachinesPages to read subsequent pages. */
export const makeListAutonomousVirtualMachines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousVirtualMachinesOperation()),
  );

/** Lists all Autonomous VM clusters in a specified Cloud Exadata infrastructure. This call returns one page. Use listCloudAutonomousVmClustersPages to read subsequent pages. */
export const makeListCloudAutonomousVmClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listCloudAutonomousVmClustersOperation()),
  );

/** Returns information about the Exadata infrastructures owned by your Amazon Web Services account. This call returns one page. Use listCloudExadataInfrastructuresPages to read subsequent pages. */
export const makeListCloudExadataInfrastructures = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listCloudExadataInfrastructuresOperation()),
  );

/** Returns information about the VM clusters owned by your Amazon Web Services account or only the ones on the specified Exadata infrastructure. This call returns one page. Use listCloudVmClustersPages to read subsequent pages. */
export const makeListCloudVmClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listCloudVmClustersOperation()),
  );

/** Returns information about the DB nodes for the specified VM cluster. This call returns one page. Use listDbNodesPages to read subsequent pages. */
export const makeListDbNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listDbNodesOperation()),
  );

/** Returns information about the database servers that belong to the specified Exadata infrastructure. This call returns one page. Use listDbServersPages to read subsequent pages. */
export const makeListDbServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listDbServersOperation()),
  );

/** Returns information about the shapes that are available for an Exadata infrastructure. This call returns one page. Use listDbSystemShapesPages to read subsequent pages. */
export const makeListDbSystemShapes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listDbSystemShapesOperation()),
  );

/** Returns information about the Exascale VM clusters owned by your Amazon Web Services account. This call returns one page. Use listExadbVmClustersPages to read subsequent pages. */
export const makeListExadbVmClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listExadbVmClustersOperation()),
  );

/** Returns information about the Exascale storage vaults owned by your Amazon Web Services account. This call returns one page. Use listExascaleDbStorageVaultsPages to read subsequent pages. */
export const makeListExascaleDbStorageVaults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listExascaleDbStorageVaultsOperation()),
  );

/** Returns information about the flex components that are available for an Exadata infrastructure. This call returns one page. Use listFlexComponentsPages to read subsequent pages. */
export const makeListFlexComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listFlexComponentsOperation()),
  );

/** Returns a list of the Oracle Grid Infrastructure (GI) minor versions for the specified major version. This call returns one page. Use listGiMinorVersionsPages to read subsequent pages. */
export const makeListGiMinorVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listGiMinorVersionsOperation()),
  );

/** Returns information about Oracle Grid Infrastructure (GI) software versions that are available for a VM cluster for the specified shape. This call returns one page. Use listGiVersionsPages to read subsequent pages. */
export const makeListGiVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listGiVersionsOperation()),
  );

/** Returns information about the ODB networks owned by your Amazon Web Services account. This call returns one page. Use listOdbNetworksPages to read subsequent pages. */
export const makeListOdbNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listOdbNetworksOperation()),
  );

/** Lists all ODB peering connections or those associated with a specific ODB network. This call returns one page. Use listOdbPeeringConnectionsPages to read subsequent pages. */
export const makeListOdbPeeringConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listOdbPeeringConnectionsOperation()),
  );

/** Returns information about the system versions that are available for a VM cluster for the specified giVersion and shape. This call returns one page. Use listSystemVersionsPages to read subsequent pages. */
export const makeListSystemVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listSystemVersionsOperation()),
  );

/** Returns information about the tags applied to this resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listTagsForResourceOperation()),
  );

/** Reboots the specified Autonomous Database. */
export const makeRebootAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(rebootAutonomousDatabaseOperation()),
  );

/** Reboots the specified DB node in a VM cluster. */
export const makeRebootDbNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(rebootDbNodeOperation()),
  );

/** Restores the specified Autonomous Database to a point in time. */
export const makeRestoreAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(restoreAutonomousDatabaseOperation()),
  );

/** Shrinks the storage of the specified Autonomous Database to reclaim unused space. */
export const makeShrinkAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(shrinkAutonomousDatabaseOperation()),
  );

/** Starts the specified Autonomous Database. */
export const makeStartAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(startAutonomousDatabaseOperation()),
  );

/** Starts the specified DB node in a VM cluster. */
export const makeStartDbNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(startDbNodeOperation()),
  );

/** Stops the specified Autonomous Database. */
export const makeStopAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(stopAutonomousDatabaseOperation()),
  );

/** Stops the specified DB node in a VM cluster. */
export const makeStopDbNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(stopDbNodeOperation()),
  );

/** Performs a switchover of the specified Autonomous Database to a standby peer database. */
export const makeSwitchoverAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(switchoverAutonomousDatabaseOperation()),
  );

/** Applies tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(untagResourceOperation()),
  );

/** Updates the properties of an Autonomous Database. */
export const makeUpdateAutonomousDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateAutonomousDatabaseOperation()),
  );

/** Updates the properties of an Autonomous Database backup. */
export const makeUpdateAutonomousDatabaseBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateAutonomousDatabaseBackupOperation()),
  );

/** Updates the properties of an Exadata infrastructure resource. */
export const makeUpdateCloudExadataInfrastructure = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateCloudExadataInfrastructureOperation()),
  );

/** Updates the specified Exascale VM cluster. */
export const makeUpdateExadbVmCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateExadbVmClusterOperation()),
  );

/** Configures or updates the Exascale storage on an Exadata infrastructure. After you configure Exascale storage, you can create Exascale storage vaults on the infrastructure and VM clusters that use Exascale storage. */
export const makeUpdateExascaleCloudExadataInfrastructure = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      updateExascaleCloudExadataInfrastructureOperation(),
    ),
  );

/** Updates the specified Exascale storage vault. */
export const makeUpdateExascaleDbStorageVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateExascaleDbStorageVaultOperation()),
  );

/** Updates properties of a specified ODB network. */
export const makeUpdateOdbNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateOdbNetworkOperation()),
  );

/** Modifies the settings of an Oracle Database@Amazon Web Services peering connection. You can update the display name and add or remove CIDR blocks from the peering connection. */
export const makeUpdateOdbPeeringConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateOdbPeeringConnectionOperation()),
  );

/** The makeodbClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeodbClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(odbService);
  const bindOperationPages = aws.bindOperationPages(odbService);
  const listAutonomousDatabaseBackupsOperationDefinition =
    listAutonomousDatabaseBackupsOperation();
  const listAutonomousDatabaseCharacterSetsOperationDefinition =
    listAutonomousDatabaseCharacterSetsOperation();
  const listAutonomousDatabaseClonesOperationDefinition =
    listAutonomousDatabaseClonesOperation();
  const listAutonomousDatabasePeersOperationDefinition =
    listAutonomousDatabasePeersOperation();
  const listAutonomousDatabaseVersionsOperationDefinition =
    listAutonomousDatabaseVersionsOperation();
  const listAutonomousDatabasesOperationDefinition =
    listAutonomousDatabasesOperation();
  const listAutonomousVirtualMachinesOperationDefinition =
    listAutonomousVirtualMachinesOperation();
  const listCloudAutonomousVmClustersOperationDefinition =
    listCloudAutonomousVmClustersOperation();
  const listCloudExadataInfrastructuresOperationDefinition =
    listCloudExadataInfrastructuresOperation();
  const listCloudVmClustersOperationDefinition = listCloudVmClustersOperation();
  const listDbNodesOperationDefinition = listDbNodesOperation();
  const listDbServersOperationDefinition = listDbServersOperation();
  const listDbSystemShapesOperationDefinition = listDbSystemShapesOperation();
  const listExadbVmClustersOperationDefinition = listExadbVmClustersOperation();
  const listExascaleDbStorageVaultsOperationDefinition =
    listExascaleDbStorageVaultsOperation();
  const listFlexComponentsOperationDefinition = listFlexComponentsOperation();
  const listGiMinorVersionsOperationDefinition = listGiMinorVersionsOperation();
  const listGiVersionsOperationDefinition = listGiVersionsOperation();
  const listOdbNetworksOperationDefinition = listOdbNetworksOperation();
  const listOdbPeeringConnectionsOperationDefinition =
    listOdbPeeringConnectionsOperation();
  const listSystemVersionsOperationDefinition = listSystemVersionsOperation();
  return {
    /** Registers the Amazon Web Services Marketplace token for your Amazon Web Services account to activate your Oracle Database@Amazon Web Services subscription. Success means AWS accepted the request. */
    acceptMarketplaceRegistration: bindOperation(
      acceptMarketplaceRegistrationOperation(),
    ),
    /** Associates an Amazon Web Services Identity and Access Management (IAM) service role with a specified resource to enable Amazon Web Services service integration. Success means AWS accepted the request. */
    associateIamRoleToResource: bindOperation(
      associateIamRoleToResourceOperation(),
    ),
    /** Adds virtual machines to the specified Exascale VM cluster. */
    associateVirtualMachinesToExadbVmCluster: bindOperation(
      associateVirtualMachinesToExadbVmClusterOperation(),
    ),
    /** Creates a new Autonomous Database. */
    createAutonomousDatabase: bindOperation(
      createAutonomousDatabaseOperation(),
    ),
    /** Creates a new backup of the specified Autonomous Database. */
    createAutonomousDatabaseBackup: bindOperation(
      createAutonomousDatabaseBackupOperation(),
    ),
    /** Creates a new wallet for the specified Autonomous Database. */
    createAutonomousDatabaseWallet: bindOperation(
      createAutonomousDatabaseWalletOperation(),
    ),
    /** Creates a new Autonomous VM cluster in the specified Exadata infrastructure. */
    createCloudAutonomousVmCluster: bindOperation(
      createCloudAutonomousVmClusterOperation(),
    ),
    /** Creates an Exadata infrastructure. */
    createCloudExadataInfrastructure: bindOperation(
      createCloudExadataInfrastructureOperation(),
    ),
    /** Creates a VM cluster on the specified Exadata infrastructure. */
    createCloudVmCluster: bindOperation(createCloudVmClusterOperation()),
    /** Creates an Exascale VM cluster. */
    createExadbVmCluster: bindOperation(createExadbVmClusterOperation()),
    /** Creates an Exascale storage vault. */
    createExascaleDbStorageVault: bindOperation(
      createExascaleDbStorageVaultOperation(),
    ),
    /** Creates an ODB network. */
    createOdbNetwork: bindOperation(createOdbNetworkOperation()),
    /** Creates a peering connection between an ODB network and a VPC. */
    createOdbPeeringConnection: bindOperation(
      createOdbPeeringConnectionOperation(),
    ),
    /** Deletes the specified Autonomous Database. Success means AWS accepted the request. */
    deleteAutonomousDatabase: bindOperation(
      deleteAutonomousDatabaseOperation(),
    ),
    /** Deletes the specified Autonomous Database backup. Success means AWS accepted the request. */
    deleteAutonomousDatabaseBackup: bindOperation(
      deleteAutonomousDatabaseBackupOperation(),
    ),
    /** Deletes an Autonomous VM cluster. Success means AWS accepted the request. */
    deleteCloudAutonomousVmCluster: bindOperation(
      deleteCloudAutonomousVmClusterOperation(),
    ),
    /** Deletes the specified Exadata infrastructure. Before you use this operation, make sure to delete all of the VM clusters that are hosted on this Exadata infrastructure. Success means AWS accepted the request. */
    deleteCloudExadataInfrastructure: bindOperation(
      deleteCloudExadataInfrastructureOperation(),
    ),
    /** Deletes the specified VM cluster. Success means AWS accepted the request. */
    deleteCloudVmCluster: bindOperation(deleteCloudVmClusterOperation()),
    /** Deletes the specified Exascale VM cluster. Success means AWS accepted the request. */
    deleteExadbVmCluster: bindOperation(deleteExadbVmClusterOperation()),
    /** Deletes the specified Exascale storage vault. Success means AWS accepted the request. */
    deleteExascaleDbStorageVault: bindOperation(
      deleteExascaleDbStorageVaultOperation(),
    ),
    /** Deletes the specified ODB network. Success means AWS accepted the request. */
    deleteOdbNetwork: bindOperation(deleteOdbNetworkOperation()),
    /** Deletes an ODB peering connection. Success means AWS accepted the request. */
    deleteOdbPeeringConnection: bindOperation(
      deleteOdbPeeringConnectionOperation(),
    ),
    /** Disassociates an Amazon Web Services Identity and Access Management (IAM) service role from a specified resource to disable Amazon Web Services service integration. Success means AWS accepted the request. */
    disassociateIamRoleFromResource: bindOperation(
      disassociateIamRoleFromResourceOperation(),
    ),
    /** Removes virtual machines from the specified Exascale VM cluster. */
    disassociateVirtualMachinesFromExadbVmCluster: bindOperation(
      disassociateVirtualMachinesFromExadbVmClusterOperation(),
    ),
    /** Initiates a failover of the specified Autonomous Database to a standby peer database. */
    failoverAutonomousDatabase: bindOperation(
      failoverAutonomousDatabaseOperation(),
    ),
    /** Gets information about a specific Autonomous Database. */
    getAutonomousDatabase: bindOperation(getAutonomousDatabaseOperation()),
    /** Gets information about a specific Autonomous Database backup. */
    getAutonomousDatabaseBackup: bindOperation(
      getAutonomousDatabaseBackupOperation(),
    ),
    /** Gets the wallet details for the specified Autonomous Database. */
    getAutonomousDatabaseWalletDetails: bindOperation(
      getAutonomousDatabaseWalletDetailsOperation(),
    ),
    /** Gets information about a specific Autonomous VM cluster. */
    getCloudAutonomousVmCluster: bindOperation(
      getCloudAutonomousVmClusterOperation(),
    ),
    /** Returns information about the specified Exadata infrastructure. */
    getCloudExadataInfrastructure: bindOperation(
      getCloudExadataInfrastructureOperation(),
    ),
    /** Retrieves information about unallocated resources in a specified Cloud Exadata Infrastructure. */
    getCloudExadataInfrastructureUnallocatedResources: bindOperation(
      getCloudExadataInfrastructureUnallocatedResourcesOperation(),
    ),
    /** Returns information about the specified VM cluster. */
    getCloudVmCluster: bindOperation(getCloudVmClusterOperation()),
    /** Returns information about the specified DB node. */
    getDbNode: bindOperation(getDbNodeOperation()),
    /** Returns information about the specified database server. */
    getDbServer: bindOperation(getDbServerOperation()),
    /** Returns information about the specified Exascale VM cluster. */
    getExadbVmCluster: bindOperation(getExadbVmClusterOperation()),
    /** Returns information about the specified Exascale storage vault. */
    getExascaleDbStorageVault: bindOperation(
      getExascaleDbStorageVaultOperation(),
    ),
    /** Returns the tenancy activation link and onboarding status for your Amazon Web Services account. */
    getOciOnboardingStatus: bindOperation(getOciOnboardingStatusOperation()),
    /** Returns information about the specified ODB network. */
    getOdbNetwork: bindOperation(getOdbNetworkOperation()),
    /** Retrieves information about an ODB peering connection. */
    getOdbPeeringConnection: bindOperation(getOdbPeeringConnectionOperation()),
    /** Initializes the ODB service for the first time in an account. Success means AWS accepted the request. */
    initializeService: bindOperation(initializeServiceOperation()),
    /** Lists the backups of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseBackupsPages to read subsequent pages. */
    listAutonomousDatabaseBackups: bindOperation(
      listAutonomousDatabaseBackupsOperationDefinition,
    ),
    /** Lists the available character sets for Autonomous Databases. This call returns one page. Use listAutonomousDatabaseCharacterSetsPages to read subsequent pages. */
    listAutonomousDatabaseCharacterSets: bindOperation(
      listAutonomousDatabaseCharacterSetsOperationDefinition,
    ),
    /** Lists the clones of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseClonesPages to read subsequent pages. */
    listAutonomousDatabaseClones: bindOperation(
      listAutonomousDatabaseClonesOperationDefinition,
    ),
    /** Lists the peer databases of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabasePeersPages to read subsequent pages. */
    listAutonomousDatabasePeers: bindOperation(
      listAutonomousDatabasePeersOperationDefinition,
    ),
    /** Lists the available Oracle Database software versions for Autonomous Databases. This call returns one page. Use listAutonomousDatabaseVersionsPages to read subsequent pages. */
    listAutonomousDatabaseVersions: bindOperation(
      listAutonomousDatabaseVersionsOperationDefinition,
    ),
    /** Returns information about the Autonomous Databases owned by your Amazon Web Services account in the current Amazon Web Services Region. This call returns one page. Use listAutonomousDatabasesPages to read subsequent pages. */
    listAutonomousDatabases: bindOperation(
      listAutonomousDatabasesOperationDefinition,
    ),
    /** Lists all Autonomous VMs in an Autonomous VM cluster. This call returns one page. Use listAutonomousVirtualMachinesPages to read subsequent pages. */
    listAutonomousVirtualMachines: bindOperation(
      listAutonomousVirtualMachinesOperationDefinition,
    ),
    /** Lists all Autonomous VM clusters in a specified Cloud Exadata infrastructure. This call returns one page. Use listCloudAutonomousVmClustersPages to read subsequent pages. */
    listCloudAutonomousVmClusters: bindOperation(
      listCloudAutonomousVmClustersOperationDefinition,
    ),
    /** Returns information about the Exadata infrastructures owned by your Amazon Web Services account. This call returns one page. Use listCloudExadataInfrastructuresPages to read subsequent pages. */
    listCloudExadataInfrastructures: bindOperation(
      listCloudExadataInfrastructuresOperationDefinition,
    ),
    /** Returns information about the VM clusters owned by your Amazon Web Services account or only the ones on the specified Exadata infrastructure. This call returns one page. Use listCloudVmClustersPages to read subsequent pages. */
    listCloudVmClusters: bindOperation(listCloudVmClustersOperationDefinition),
    /** Returns information about the DB nodes for the specified VM cluster. This call returns one page. Use listDbNodesPages to read subsequent pages. */
    listDbNodes: bindOperation(listDbNodesOperationDefinition),
    /** Returns information about the database servers that belong to the specified Exadata infrastructure. This call returns one page. Use listDbServersPages to read subsequent pages. */
    listDbServers: bindOperation(listDbServersOperationDefinition),
    /** Returns information about the shapes that are available for an Exadata infrastructure. This call returns one page. Use listDbSystemShapesPages to read subsequent pages. */
    listDbSystemShapes: bindOperation(listDbSystemShapesOperationDefinition),
    /** Returns information about the Exascale VM clusters owned by your Amazon Web Services account. This call returns one page. Use listExadbVmClustersPages to read subsequent pages. */
    listExadbVmClusters: bindOperation(listExadbVmClustersOperationDefinition),
    /** Returns information about the Exascale storage vaults owned by your Amazon Web Services account. This call returns one page. Use listExascaleDbStorageVaultsPages to read subsequent pages. */
    listExascaleDbStorageVaults: bindOperation(
      listExascaleDbStorageVaultsOperationDefinition,
    ),
    /** Returns information about the flex components that are available for an Exadata infrastructure. This call returns one page. Use listFlexComponentsPages to read subsequent pages. */
    listFlexComponents: bindOperation(listFlexComponentsOperationDefinition),
    /** Returns a list of the Oracle Grid Infrastructure (GI) minor versions for the specified major version. This call returns one page. Use listGiMinorVersionsPages to read subsequent pages. */
    listGiMinorVersions: bindOperation(listGiMinorVersionsOperationDefinition),
    /** Returns information about Oracle Grid Infrastructure (GI) software versions that are available for a VM cluster for the specified shape. This call returns one page. Use listGiVersionsPages to read subsequent pages. */
    listGiVersions: bindOperation(listGiVersionsOperationDefinition),
    /** Returns information about the ODB networks owned by your Amazon Web Services account. This call returns one page. Use listOdbNetworksPages to read subsequent pages. */
    listOdbNetworks: bindOperation(listOdbNetworksOperationDefinition),
    /** Lists all ODB peering connections or those associated with a specific ODB network. This call returns one page. Use listOdbPeeringConnectionsPages to read subsequent pages. */
    listOdbPeeringConnections: bindOperation(
      listOdbPeeringConnectionsOperationDefinition,
    ),
    /** Returns information about the system versions that are available for a VM cluster for the specified giVersion and shape. This call returns one page. Use listSystemVersionsPages to read subsequent pages. */
    listSystemVersions: bindOperation(listSystemVersionsOperationDefinition),
    /** Returns information about the tags applied to this resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Reboots the specified Autonomous Database. */
    rebootAutonomousDatabase: bindOperation(
      rebootAutonomousDatabaseOperation(),
    ),
    /** Reboots the specified DB node in a VM cluster. */
    rebootDbNode: bindOperation(rebootDbNodeOperation()),
    /** Restores the specified Autonomous Database to a point in time. */
    restoreAutonomousDatabase: bindOperation(
      restoreAutonomousDatabaseOperation(),
    ),
    /** Shrinks the storage of the specified Autonomous Database to reclaim unused space. */
    shrinkAutonomousDatabase: bindOperation(
      shrinkAutonomousDatabaseOperation(),
    ),
    /** Starts the specified Autonomous Database. */
    startAutonomousDatabase: bindOperation(startAutonomousDatabaseOperation()),
    /** Starts the specified DB node in a VM cluster. */
    startDbNode: bindOperation(startDbNodeOperation()),
    /** Stops the specified Autonomous Database. */
    stopAutonomousDatabase: bindOperation(stopAutonomousDatabaseOperation()),
    /** Stops the specified DB node in a VM cluster. */
    stopDbNode: bindOperation(stopDbNodeOperation()),
    /** Performs a switchover of the specified Autonomous Database to a standby peer database. */
    switchoverAutonomousDatabase: bindOperation(
      switchoverAutonomousDatabaseOperation(),
    ),
    /** Applies tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the properties of an Autonomous Database. */
    updateAutonomousDatabase: bindOperation(
      updateAutonomousDatabaseOperation(),
    ),
    /** Updates the properties of an Autonomous Database backup. */
    updateAutonomousDatabaseBackup: bindOperation(
      updateAutonomousDatabaseBackupOperation(),
    ),
    /** Updates the properties of an Exadata infrastructure resource. */
    updateCloudExadataInfrastructure: bindOperation(
      updateCloudExadataInfrastructureOperation(),
    ),
    /** Updates the specified Exascale VM cluster. */
    updateExadbVmCluster: bindOperation(updateExadbVmClusterOperation()),
    /** Configures or updates the Exascale storage on an Exadata infrastructure. After you configure Exascale storage, you can create Exascale storage vaults on the infrastructure and VM clusters that use Exascale storage. */
    updateExascaleCloudExadataInfrastructure: bindOperation(
      updateExascaleCloudExadataInfrastructureOperation(),
    ),
    /** Updates the specified Exascale storage vault. */
    updateExascaleDbStorageVault: bindOperation(
      updateExascaleDbStorageVaultOperation(),
    ),
    /** Updates properties of a specified ODB network. */
    updateOdbNetwork: bindOperation(updateOdbNetworkOperation()),
    /** Modifies the settings of an Oracle Database@Amazon Web Services peering connection. You can update the display name and add or remove CIDR blocks from the peering connection. */
    updateOdbPeeringConnection: bindOperation(
      updateOdbPeeringConnectionOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousDatabaseBackupsPages: bindOperationPages(
      listAutonomousDatabaseBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousDatabaseCharacterSetsPages: bindOperationPages(
      listAutonomousDatabaseCharacterSetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousDatabaseClonesPages: bindOperationPages(
      listAutonomousDatabaseClonesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousDatabasePeersPages: bindOperationPages(
      listAutonomousDatabasePeersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousDatabaseVersionsPages: bindOperationPages(
      listAutonomousDatabaseVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousDatabasesPages: bindOperationPages(
      listAutonomousDatabasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAutonomousVirtualMachinesPages: bindOperationPages(
      listAutonomousVirtualMachinesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudAutonomousVmClustersPages: bindOperationPages(
      listCloudAutonomousVmClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudExadataInfrastructuresPages: bindOperationPages(
      listCloudExadataInfrastructuresOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCloudVmClustersPages: bindOperationPages(
      listCloudVmClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDbNodesPages: bindOperationPages(listDbNodesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDbServersPages: bindOperationPages(listDbServersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDbSystemShapesPages: bindOperationPages(
      listDbSystemShapesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExadbVmClustersPages: bindOperationPages(
      listExadbVmClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExascaleDbStorageVaultsPages: bindOperationPages(
      listExascaleDbStorageVaultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFlexComponentsPages: bindOperationPages(
      listFlexComponentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGiMinorVersionsPages: bindOperationPages(
      listGiMinorVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGiVersionsPages: bindOperationPages(listGiVersionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOdbNetworksPages: bindOperationPages(
      listOdbNetworksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOdbPeeringConnectionsPages: bindOperationPages(
      listOdbPeeringConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSystemVersionsPages: bindOperationPages(
      listSystemVersionsOperationDefinition,
    ),
  };
});
