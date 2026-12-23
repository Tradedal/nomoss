import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptMarketplaceRegistrationInput,
  AccessDeniedException,
  AssociateIamRoleToResourceInput,
  AssociateVirtualMachinesToCloudVmClusterInput,
  AssociateVirtualMachinesToCloudVmClusterOutput,
  AssociateVirtualMachinesToExadbVmClusterInput,
  AssociateVirtualMachinesToExadbVmClusterOutput,
  ConflictException,
  CreateAutonomousDatabaseBackupInput,
  CreateAutonomousDatabaseBackupOutput,
  CreateAutonomousDatabaseInput,
  CreateAutonomousDatabaseOutput,
  CreateAutonomousDatabaseWalletInput,
  CreateAutonomousDatabaseWalletOutput,
  CreateCloudAutonomousVmClusterInput,
  CreateCloudAutonomousVmClusterOutput,
  CreateCloudExadataInfrastructureInput,
  CreateCloudExadataInfrastructureOutput,
  CreateCloudVmClusterInput,
  CreateCloudVmClusterOutput,
  CreateExadbVmClusterInput,
  CreateExadbVmClusterOutput,
  CreateExascaleDbStorageVaultInput,
  CreateExascaleDbStorageVaultOutput,
  CreateOdbNetworkInput,
  CreateOdbNetworkOutput,
  CreateOdbPeeringConnectionInput,
  CreateOdbPeeringConnectionOutput,
  DeleteAutonomousDatabaseBackupInput,
  DeleteAutonomousDatabaseInput,
  DeleteCloudAutonomousVmClusterInput,
  DeleteCloudExadataInfrastructureInput,
  DeleteCloudVmClusterInput,
  DeleteExadbVmClusterInput,
  DeleteExascaleDbStorageVaultInput,
  DeleteOdbNetworkInput,
  DeleteOdbPeeringConnectionInput,
  DisassociateIamRoleFromResourceInput,
  DisassociateVirtualMachinesFromCloudVmClusterInput,
  DisassociateVirtualMachinesFromCloudVmClusterOutput,
  DisassociateVirtualMachinesFromExadbVmClusterInput,
  DisassociateVirtualMachinesFromExadbVmClusterOutput,
  FailoverAutonomousDatabaseInput,
  FailoverAutonomousDatabaseOutput,
  GetAutonomousDatabaseBackupInput,
  GetAutonomousDatabaseBackupOutput,
  GetAutonomousDatabaseInput,
  GetAutonomousDatabaseOutput,
  GetAutonomousDatabaseWalletDetailsInput,
  GetAutonomousDatabaseWalletDetailsOutput,
  GetCloudAutonomousVmClusterInput,
  GetCloudAutonomousVmClusterOutput,
  GetCloudExadataInfrastructureInput,
  GetCloudExadataInfrastructureOutput,
  GetCloudExadataInfrastructureUnallocatedResourcesInput,
  GetCloudExadataInfrastructureUnallocatedResourcesOutput,
  GetCloudVmClusterInput,
  GetCloudVmClusterOutput,
  GetDbNodeInput,
  GetDbNodeOutput,
  GetDbServerInput,
  GetDbServerOutput,
  GetExadbVmClusterInput,
  GetExadbVmClusterOutput,
  GetExascaleDbStorageVaultInput,
  GetExascaleDbStorageVaultOutput,
  GetOciOnboardingStatusInput,
  GetOciOnboardingStatusOutput,
  GetOdbNetworkInput,
  GetOdbNetworkOutput,
  GetOdbPeeringConnectionInput,
  GetOdbPeeringConnectionOutput,
  InitializeServiceInput,
  InternalServerException,
  ListAutonomousDatabaseBackupsInput,
  ListAutonomousDatabaseBackupsOutput,
  ListAutonomousDatabaseCharacterSetsInput,
  ListAutonomousDatabaseCharacterSetsOutput,
  ListAutonomousDatabaseClonesInput,
  ListAutonomousDatabaseClonesOutput,
  ListAutonomousDatabasePeersInput,
  ListAutonomousDatabasePeersOutput,
  ListAutonomousDatabaseRefreshableClonesInput,
  ListAutonomousDatabaseRefreshableClonesOutput,
  ListAutonomousDatabasesInput,
  ListAutonomousDatabasesOutput,
  ListAutonomousDatabaseVersionsInput,
  ListAutonomousDatabaseVersionsOutput,
  ListAutonomousVirtualMachinesInput,
  ListAutonomousVirtualMachinesOutput,
  ListCloudAutonomousVmClustersInput,
  ListCloudAutonomousVmClustersOutput,
  ListCloudExadataInfrastructuresInput,
  ListCloudExadataInfrastructuresOutput,
  ListCloudVmClustersInput,
  ListCloudVmClustersOutput,
  ListDbNodesInput,
  ListDbNodesOutput,
  ListDbServersInput,
  ListDbServersOutput,
  ListDbSystemShapesInput,
  ListDbSystemShapesOutput,
  ListExadbVmClustersInput,
  ListExadbVmClustersOutput,
  ListExascaleDbStorageVaultsInput,
  ListExascaleDbStorageVaultsOutput,
  ListFlexComponentsInput,
  ListFlexComponentsOutput,
  ListGiMinorVersionsInput,
  ListGiMinorVersionsOutput,
  ListGiVersionsInput,
  ListGiVersionsOutput,
  ListOdbNetworksInput,
  ListOdbNetworksOutput,
  ListOdbPeeringConnectionsInput,
  ListOdbPeeringConnectionsOutput,
  ListSystemVersionsInput,
  ListSystemVersionsOutput,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  RebootAutonomousDatabaseInput,
  RebootAutonomousDatabaseOutput,
  RebootDbNodeInput,
  RebootDbNodeOutput,
  ResourceNotFoundException,
  RestoreAutonomousDatabaseInput,
  RestoreAutonomousDatabaseOutput,
  ServiceQuotaExceededException,
  ShrinkAutonomousDatabaseInput,
  ShrinkAutonomousDatabaseOutput,
  StartAutonomousDatabaseInput,
  StartAutonomousDatabaseOutput,
  StartAutonomousDatabaseRefreshInput,
  StartAutonomousDatabaseRefreshOutput,
  StartDbNodeInput,
  StartDbNodeOutput,
  StopAutonomousDatabaseInput,
  StopAutonomousDatabaseOutput,
  StopDbNodeInput,
  StopDbNodeOutput,
  SwitchoverAutonomousDatabaseInput,
  SwitchoverAutonomousDatabaseOutput,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAutonomousDatabaseBackupInput,
  UpdateAutonomousDatabaseBackupOutput,
  UpdateAutonomousDatabaseInput,
  UpdateAutonomousDatabaseOutput,
  UpdateCloudAutonomousVmClusterInput,
  UpdateCloudAutonomousVmClusterOutput,
  UpdateCloudExadataInfrastructureInput,
  UpdateCloudExadataInfrastructureOutput,
  UpdateCloudExadataInfrastructureStorageCapacityInput,
  UpdateCloudExadataInfrastructureStorageCapacityOutput,
  UpdateCloudVmClusterInput,
  UpdateCloudVmClusterOutput,
  UpdateExadbVmClusterInput,
  UpdateExadbVmClusterOutput,
  UpdateExascaleCloudExadataInfrastructureInput,
  UpdateExascaleCloudExadataInfrastructureOutput,
  UpdateExascaleDbStorageVaultInput,
  UpdateExascaleDbStorageVaultOutput,
  UpdateOdbNetworkInput,
  UpdateOdbNetworkOutput,
  UpdateOdbPeeringConnectionInput,
  UpdateOdbPeeringConnectionOutput,
  ValidationException,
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
  schema: ValidationException,
};

const odbErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const odbErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const odbErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const odbErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const odbErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const odbErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      payload: AcceptMarketplaceRegistrationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptMarketplaceRegistrationInput,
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
      payload: AssociateIamRoleToResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateIamRoleToResourceInput,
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

const associateVirtualMachinesToCloudVmClusterOperation = () =>
  ({
    name: "AssociateVirtualMachinesToCloudVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.AssociateVirtualMachinesToCloudVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AssociateVirtualMachinesToCloudVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateVirtualMachinesToCloudVmClusterInput,
    output: AssociateVirtualMachinesToCloudVmClusterOutput,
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
      payload: AssociateVirtualMachinesToExadbVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateVirtualMachinesToExadbVmClusterInput,
    output: AssociateVirtualMachinesToExadbVmClusterOutput,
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
      payload: CreateAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAutonomousDatabaseInput,
    output: CreateAutonomousDatabaseOutput,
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
      payload: CreateAutonomousDatabaseBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAutonomousDatabaseBackupInput,
    output: CreateAutonomousDatabaseBackupOutput,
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
      payload: CreateAutonomousDatabaseWalletInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAutonomousDatabaseWalletInput,
    output: CreateAutonomousDatabaseWalletOutput,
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
      payload: CreateCloudAutonomousVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateCloudAutonomousVmClusterInput,
    output: CreateCloudAutonomousVmClusterOutput,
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
      payload: CreateCloudExadataInfrastructureInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateCloudExadataInfrastructureInput,
    output: CreateCloudExadataInfrastructureOutput,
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
      payload: CreateCloudVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateCloudVmClusterInput,
    output: CreateCloudVmClusterOutput,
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
      payload: CreateExadbVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateExadbVmClusterInput,
    output: CreateExadbVmClusterOutput,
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
      payload: CreateExascaleDbStorageVaultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateExascaleDbStorageVaultInput,
    output: CreateExascaleDbStorageVaultOutput,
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
      payload: CreateOdbNetworkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateOdbNetworkInput,
    output: CreateOdbNetworkOutput,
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
      payload: CreateOdbPeeringConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateOdbPeeringConnectionInput,
    output: CreateOdbPeeringConnectionOutput,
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
      payload: DeleteAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAutonomousDatabaseInput,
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
      payload: DeleteAutonomousDatabaseBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAutonomousDatabaseBackupInput,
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
      payload: DeleteCloudAutonomousVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteCloudAutonomousVmClusterInput,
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
      payload: DeleteCloudExadataInfrastructureInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteCloudExadataInfrastructureInput,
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
      payload: DeleteCloudVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteCloudVmClusterInput,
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
      payload: DeleteExadbVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteExadbVmClusterInput,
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
      payload: DeleteExascaleDbStorageVaultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteExascaleDbStorageVaultInput,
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
      payload: DeleteOdbNetworkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteOdbNetworkInput,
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
      payload: DeleteOdbPeeringConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteOdbPeeringConnectionInput,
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
      payload: DisassociateIamRoleFromResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateIamRoleFromResourceInput,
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

const disassociateVirtualMachinesFromCloudVmClusterOperation = () =>
  ({
    name: "DisassociateVirtualMachinesFromCloudVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.DisassociateVirtualMachinesFromCloudVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DisassociateVirtualMachinesFromCloudVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateVirtualMachinesFromCloudVmClusterInput,
    output: DisassociateVirtualMachinesFromCloudVmClusterOutput,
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
      payload: DisassociateVirtualMachinesFromExadbVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateVirtualMachinesFromExadbVmClusterInput,
    output: DisassociateVirtualMachinesFromExadbVmClusterOutput,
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
      payload: FailoverAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: FailoverAutonomousDatabaseInput,
    output: FailoverAutonomousDatabaseOutput,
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
      payload: GetAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAutonomousDatabaseInput,
    output: GetAutonomousDatabaseOutput,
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
      payload: GetAutonomousDatabaseBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAutonomousDatabaseBackupInput,
    output: GetAutonomousDatabaseBackupOutput,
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
      payload: GetAutonomousDatabaseWalletDetailsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAutonomousDatabaseWalletDetailsInput,
    output: GetAutonomousDatabaseWalletDetailsOutput,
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
      payload: GetCloudAutonomousVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCloudAutonomousVmClusterInput,
    output: GetCloudAutonomousVmClusterOutput,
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
      payload: GetCloudExadataInfrastructureInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCloudExadataInfrastructureInput,
    output: GetCloudExadataInfrastructureOutput,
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
      payload: GetCloudExadataInfrastructureUnallocatedResourcesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCloudExadataInfrastructureUnallocatedResourcesInput,
    output: GetCloudExadataInfrastructureUnallocatedResourcesOutput,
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
      payload: GetCloudVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCloudVmClusterInput,
    output: GetCloudVmClusterOutput,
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
      payload: GetDbNodeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDbNodeInput,
    output: GetDbNodeOutput,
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
      payload: GetDbServerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDbServerInput,
    output: GetDbServerOutput,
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
      payload: GetExadbVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetExadbVmClusterInput,
    output: GetExadbVmClusterOutput,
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
      payload: GetExascaleDbStorageVaultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetExascaleDbStorageVaultInput,
    output: GetExascaleDbStorageVaultOutput,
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
      payload: GetOciOnboardingStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetOciOnboardingStatusInput,
    output: GetOciOnboardingStatusOutput,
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
      payload: GetOdbNetworkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetOdbNetworkInput,
    output: GetOdbNetworkOutput,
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
      payload: GetOdbPeeringConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetOdbPeeringConnectionInput,
    output: GetOdbPeeringConnectionOutput,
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
      payload: InitializeServiceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: InitializeServiceInput,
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
      payload: ListAutonomousDatabaseBackupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabaseBackupsInput,
    output: ListAutonomousDatabaseBackupsOutput,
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
      payload: ListAutonomousDatabaseCharacterSetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabaseCharacterSetsInput,
    output: ListAutonomousDatabaseCharacterSetsOutput,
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
      payload: ListAutonomousDatabaseClonesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabaseClonesInput,
    output: ListAutonomousDatabaseClonesOutput,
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
      payload: ListAutonomousDatabasePeersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabasePeersInput,
    output: ListAutonomousDatabasePeersOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const listAutonomousDatabaseRefreshableClonesOperation = () =>
  ({
    name: "ListAutonomousDatabaseRefreshableClones",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.ListAutonomousDatabaseRefreshableClones",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutonomousDatabaseRefreshableClonesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabaseRefreshableClonesInput,
    output: ListAutonomousDatabaseRefreshableClonesOutput,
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
      payload: ListAutonomousDatabaseVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabaseVersionsInput,
    output: ListAutonomousDatabaseVersionsOutput,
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
      payload: ListAutonomousDatabasesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousDatabasesInput,
    output: ListAutonomousDatabasesOutput,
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
      payload: ListAutonomousVirtualMachinesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutonomousVirtualMachinesInput,
    output: ListAutonomousVirtualMachinesOutput,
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
      payload: ListCloudAutonomousVmClustersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCloudAutonomousVmClustersInput,
    output: ListCloudAutonomousVmClustersOutput,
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
      payload: ListCloudExadataInfrastructuresInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCloudExadataInfrastructuresInput,
    output: ListCloudExadataInfrastructuresOutput,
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
      payload: ListCloudVmClustersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCloudVmClustersInput,
    output: ListCloudVmClustersOutput,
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
      payload: ListDbNodesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDbNodesInput,
    output: ListDbNodesOutput,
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
      payload: ListDbServersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDbServersInput,
    output: ListDbServersOutput,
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
      payload: ListDbSystemShapesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDbSystemShapesInput,
    output: ListDbSystemShapesOutput,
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
      payload: ListExadbVmClustersInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListExadbVmClustersInput,
    output: ListExadbVmClustersOutput,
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
      payload: ListExascaleDbStorageVaultsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListExascaleDbStorageVaultsInput,
    output: ListExascaleDbStorageVaultsOutput,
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
      payload: ListFlexComponentsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFlexComponentsInput,
    output: ListFlexComponentsOutput,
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
      payload: ListGiMinorVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListGiMinorVersionsInput,
    output: ListGiMinorVersionsOutput,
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
      payload: ListGiVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListGiVersionsInput,
    output: ListGiVersionsOutput,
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
      payload: ListOdbNetworksInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOdbNetworksInput,
    output: ListOdbNetworksOutput,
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
      payload: ListOdbPeeringConnectionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOdbPeeringConnectionsInput,
    output: ListOdbPeeringConnectionsOutput,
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
      payload: ListSystemVersionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListSystemVersionsInput,
    output: ListSystemVersionsOutput,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: RebootAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RebootAutonomousDatabaseInput,
    output: RebootAutonomousDatabaseOutput,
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
      payload: RebootDbNodeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RebootDbNodeInput,
    output: RebootDbNodeOutput,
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
      payload: RestoreAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RestoreAutonomousDatabaseInput,
    output: RestoreAutonomousDatabaseOutput,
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
      payload: ShrinkAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ShrinkAutonomousDatabaseInput,
    output: ShrinkAutonomousDatabaseOutput,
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
      payload: StartAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartAutonomousDatabaseInput,
    output: StartAutonomousDatabaseOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const startAutonomousDatabaseRefreshOperation = () =>
  ({
    name: "StartAutonomousDatabaseRefresh",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.StartAutonomousDatabaseRefresh",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StartAutonomousDatabaseRefreshInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartAutonomousDatabaseRefreshInput,
    output: StartAutonomousDatabaseRefreshOutput,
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
      payload: StartDbNodeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartDbNodeInput,
    output: StartDbNodeOutput,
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
      payload: StopAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopAutonomousDatabaseInput,
    output: StopAutonomousDatabaseOutput,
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
      payload: StopDbNodeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopDbNodeInput,
    output: StopDbNodeOutput,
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
      payload: SwitchoverAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SwitchoverAutonomousDatabaseInput,
    output: SwitchoverAutonomousDatabaseOutput,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAutonomousDatabaseInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateAutonomousDatabaseInput,
    output: UpdateAutonomousDatabaseOutput,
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
      payload: UpdateAutonomousDatabaseBackupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateAutonomousDatabaseBackupInput,
    output: UpdateAutonomousDatabaseBackupOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateCloudAutonomousVmClusterOperation = () =>
  ({
    name: "UpdateCloudAutonomousVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateCloudAutonomousVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateCloudAutonomousVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateCloudAutonomousVmClusterInput,
    output: UpdateCloudAutonomousVmClusterOutput,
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
      payload: UpdateCloudExadataInfrastructureInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateCloudExadataInfrastructureInput,
    output: UpdateCloudExadataInfrastructureOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateCloudExadataInfrastructureStorageCapacityOperation = () =>
  ({
    name: "UpdateCloudExadataInfrastructureStorageCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateCloudExadataInfrastructureStorageCapacity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateCloudExadataInfrastructureStorageCapacityInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateCloudExadataInfrastructureStorageCapacityInput,
    output: UpdateCloudExadataInfrastructureStorageCapacityOutput,
    errors: [
      odbErrorValidationException,
      odbErrorAccessDeniedException,
      odbErrorResourceNotFoundException,
      odbErrorConflictException,
      odbErrorThrottlingException,
      odbErrorInternalServerException,
    ],
  }) as const;

const updateCloudVmClusterOperation = () =>
  ({
    name: "UpdateCloudVmCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Odb.UpdateCloudVmCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateCloudVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateCloudVmClusterInput,
    output: UpdateCloudVmClusterOutput,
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
      payload: UpdateExadbVmClusterInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateExadbVmClusterInput,
    output: UpdateExadbVmClusterOutput,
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
      payload: UpdateExascaleCloudExadataInfrastructureInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateExascaleCloudExadataInfrastructureInput,
    output: UpdateExascaleCloudExadataInfrastructureOutput,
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
      payload: UpdateExascaleDbStorageVaultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateExascaleDbStorageVaultInput,
    output: UpdateExascaleDbStorageVaultOutput,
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
      payload: UpdateOdbNetworkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateOdbNetworkInput,
    output: UpdateOdbNetworkOutput,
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
      payload: UpdateOdbPeeringConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateOdbPeeringConnectionInput,
    output: UpdateOdbPeeringConnectionOutput,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(acceptMarketplaceRegistrationOperation()),
  );

/** Associates an Amazon Web Services Identity and Access Management (IAM) service role with a specified resource to enable Amazon Web Services service integration. Success means AWS accepted the request. */
export const makeAssociateIamRoleToResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(associateIamRoleToResourceOperation()),
  );

/** Adds virtual machines to the specified VM cluster. */
export const makeAssociateVirtualMachinesToCloudVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      associateVirtualMachinesToCloudVmClusterOperation(),
    ),
  );

/** Adds virtual machines to the specified Exascale VM cluster. */
export const makeAssociateVirtualMachinesToExadbVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      associateVirtualMachinesToExadbVmClusterOperation(),
    ),
  );

/** Creates a new Autonomous Database. */
export const makeCreateAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createAutonomousDatabaseOperation()),
  );

/** Creates a new backup of the specified Autonomous Database. */
export const makeCreateAutonomousDatabaseBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createAutonomousDatabaseBackupOperation()),
  );

/** Creates a new wallet for the specified Autonomous Database. */
export const makeCreateAutonomousDatabaseWallet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createAutonomousDatabaseWalletOperation()),
  );

/** Creates a new Autonomous VM cluster in the specified Exadata infrastructure. */
export const makeCreateCloudAutonomousVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createCloudAutonomousVmClusterOperation()),
  );

/** Creates an Exadata infrastructure. */
export const makeCreateCloudExadataInfrastructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createCloudExadataInfrastructureOperation()),
  );

/** Creates a VM cluster on the specified Exadata infrastructure. */
export const makeCreateCloudVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createCloudVmClusterOperation()),
  );

/** Creates an Exascale VM cluster. */
export const makeCreateExadbVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createExadbVmClusterOperation()),
  );

/** Creates an Exascale storage vault. */
export const makeCreateExascaleDbStorageVault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createExascaleDbStorageVaultOperation()),
  );

/** Creates an ODB network. */
export const makeCreateOdbNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createOdbNetworkOperation()),
  );

/** Creates a peering connection between an ODB network and a VPC. */
export const makeCreateOdbPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(createOdbPeeringConnectionOperation()),
  );

/** Deletes the specified Autonomous Database. Success means AWS accepted the request. */
export const makeDeleteAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteAutonomousDatabaseOperation()),
  );

/** Deletes the specified Autonomous Database backup. Success means AWS accepted the request. */
export const makeDeleteAutonomousDatabaseBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteAutonomousDatabaseBackupOperation()),
  );

/** Deletes an Autonomous VM cluster. Success means AWS accepted the request. */
export const makeDeleteCloudAutonomousVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteCloudAutonomousVmClusterOperation()),
  );

/** Deletes the specified Exadata infrastructure. Before you use this operation, make sure to delete all of the VM clusters that are hosted on this Exadata infrastructure. Success means AWS accepted the request. */
export const makeDeleteCloudExadataInfrastructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteCloudExadataInfrastructureOperation()),
  );

/** Deletes the specified VM cluster. Success means AWS accepted the request. */
export const makeDeleteCloudVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteCloudVmClusterOperation()),
  );

/** Deletes the specified Exascale VM cluster. Success means AWS accepted the request. */
export const makeDeleteExadbVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteExadbVmClusterOperation()),
  );

/** Deletes the specified Exascale storage vault. Success means AWS accepted the request. */
export const makeDeleteExascaleDbStorageVault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteExascaleDbStorageVaultOperation()),
  );

/** Deletes the specified ODB network. Success means AWS accepted the request. */
export const makeDeleteOdbNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteOdbNetworkOperation()),
  );

/** Deletes an ODB peering connection. Success means AWS accepted the request. */
export const makeDeleteOdbPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(deleteOdbPeeringConnectionOperation()),
  );

/** Disassociates an Amazon Web Services Identity and Access Management (IAM) service role from a specified resource to disable Amazon Web Services service integration. Success means AWS accepted the request. */
export const makeDisassociateIamRoleFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(disassociateIamRoleFromResourceOperation()),
  );

/** Removes virtual machines from the specified VM cluster. */
export const makeDisassociateVirtualMachinesFromCloudVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      disassociateVirtualMachinesFromCloudVmClusterOperation(),
    ),
  );

/** Removes virtual machines from the specified Exascale VM cluster. */
export const makeDisassociateVirtualMachinesFromExadbVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      disassociateVirtualMachinesFromExadbVmClusterOperation(),
    ),
  );

/** Initiates a failover of the specified Autonomous Database to a standby peer database. */
export const makeFailoverAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(failoverAutonomousDatabaseOperation()),
  );

/** Gets information about a specific Autonomous Database. */
export const makeGetAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getAutonomousDatabaseOperation()),
  );

/** Gets information about a specific Autonomous Database backup. */
export const makeGetAutonomousDatabaseBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getAutonomousDatabaseBackupOperation()),
  );

/** Gets the wallet details for the specified Autonomous Database. */
export const makeGetAutonomousDatabaseWalletDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      getAutonomousDatabaseWalletDetailsOperation(),
    ),
  );

/** Gets information about a specific Autonomous VM cluster. */
export const makeGetCloudAutonomousVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getCloudAutonomousVmClusterOperation()),
  );

/** Returns information about the specified Exadata infrastructure. */
export const makeGetCloudExadataInfrastructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getCloudExadataInfrastructureOperation()),
  );

/** Retrieves information about unallocated resources in a specified Cloud Exadata Infrastructure. */
export const makeGetCloudExadataInfrastructureUnallocatedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      getCloudExadataInfrastructureUnallocatedResourcesOperation(),
    ),
  );

/** Returns information about the specified VM cluster. */
export const makeGetCloudVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getCloudVmClusterOperation()),
  );

/** Returns information about the specified DB node. */
export const makeGetDbNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getDbNodeOperation()),
  );

/** Returns information about the specified database server. */
export const makeGetDbServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getDbServerOperation()),
  );

/** Returns information about the specified Exascale VM cluster. */
export const makeGetExadbVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getExadbVmClusterOperation()),
  );

/** Returns information about the specified Exascale storage vault. */
export const makeGetExascaleDbStorageVault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getExascaleDbStorageVaultOperation()),
  );

/** Returns the tenancy activation link and onboarding status for your Amazon Web Services account. */
export const makeGetOciOnboardingStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getOciOnboardingStatusOperation()),
  );

/** Returns information about the specified ODB network. */
export const makeGetOdbNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getOdbNetworkOperation()),
  );

/** Retrieves information about an ODB peering connection. */
export const makeGetOdbPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(getOdbPeeringConnectionOperation()),
  );

/** Initializes the ODB service for the first time in an account. Success means AWS accepted the request. */
export const makeInitializeService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(initializeServiceOperation()),
  );

/** Lists the backups of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseBackupsPages to read subsequent pages. */
export const makeListAutonomousDatabaseBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabaseBackupsOperation()),
  );

/** Lists the available character sets for Autonomous Databases. This call returns one page. Use listAutonomousDatabaseCharacterSetsPages to read subsequent pages. */
export const makeListAutonomousDatabaseCharacterSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      listAutonomousDatabaseCharacterSetsOperation(),
    ),
  );

/** Lists the clones of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseClonesPages to read subsequent pages. */
export const makeListAutonomousDatabaseClones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabaseClonesOperation()),
  );

/** Lists the peer databases of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabasePeersPages to read subsequent pages. */
export const makeListAutonomousDatabasePeers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabasePeersOperation()),
  );

/** Lists the refreshable clones of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseRefreshableClonesPages to read subsequent pages. */
export const makeListAutonomousDatabaseRefreshableClones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      listAutonomousDatabaseRefreshableClonesOperation(),
    ),
  );

/** Lists the available Oracle Database software versions for Autonomous Databases. This call returns one page. Use listAutonomousDatabaseVersionsPages to read subsequent pages. */
export const makeListAutonomousDatabaseVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabaseVersionsOperation()),
  );

/** Returns information about the Autonomous Databases owned by your Amazon Web Services account in the current Amazon Web Services Region. This call returns one page. Use listAutonomousDatabasesPages to read subsequent pages. */
export const makeListAutonomousDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousDatabasesOperation()),
  );

/** Lists all Autonomous VMs in an Autonomous VM cluster. This call returns one page. Use listAutonomousVirtualMachinesPages to read subsequent pages. */
export const makeListAutonomousVirtualMachines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listAutonomousVirtualMachinesOperation()),
  );

/** Lists all Autonomous VM clusters in a specified Cloud Exadata infrastructure. This call returns one page. Use listCloudAutonomousVmClustersPages to read subsequent pages. */
export const makeListCloudAutonomousVmClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listCloudAutonomousVmClustersOperation()),
  );

/** Returns information about the Exadata infrastructures owned by your Amazon Web Services account. This call returns one page. Use listCloudExadataInfrastructuresPages to read subsequent pages. */
export const makeListCloudExadataInfrastructures = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listCloudExadataInfrastructuresOperation()),
  );

/** Returns information about the VM clusters owned by your Amazon Web Services account or only the ones on the specified Exadata infrastructure. This call returns one page. Use listCloudVmClustersPages to read subsequent pages. */
export const makeListCloudVmClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listCloudVmClustersOperation()),
  );

/** Returns information about the DB nodes for the specified VM cluster. This call returns one page. Use listDbNodesPages to read subsequent pages. */
export const makeListDbNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listDbNodesOperation()),
  );

/** Returns information about the database servers that belong to the specified Exadata infrastructure. This call returns one page. Use listDbServersPages to read subsequent pages. */
export const makeListDbServers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listDbServersOperation()),
  );

/** Returns information about the shapes that are available for an Exadata infrastructure. This call returns one page. Use listDbSystemShapesPages to read subsequent pages. */
export const makeListDbSystemShapes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listDbSystemShapesOperation()),
  );

/** Returns information about the Exascale VM clusters owned by your Amazon Web Services account. This call returns one page. Use listExadbVmClustersPages to read subsequent pages. */
export const makeListExadbVmClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listExadbVmClustersOperation()),
  );

/** Returns information about the Exascale storage vaults owned by your Amazon Web Services account. This call returns one page. Use listExascaleDbStorageVaultsPages to read subsequent pages. */
export const makeListExascaleDbStorageVaults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listExascaleDbStorageVaultsOperation()),
  );

/** Returns information about the flex components that are available for an Exadata infrastructure. This call returns one page. Use listFlexComponentsPages to read subsequent pages. */
export const makeListFlexComponents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listFlexComponentsOperation()),
  );

/** Returns a list of the Oracle Grid Infrastructure (GI) minor versions for the specified major version. This call returns one page. Use listGiMinorVersionsPages to read subsequent pages. */
export const makeListGiMinorVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listGiMinorVersionsOperation()),
  );

/** Returns information about Oracle Grid Infrastructure (GI) software versions that are available for a VM cluster for the specified shape. This call returns one page. Use listGiVersionsPages to read subsequent pages. */
export const makeListGiVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listGiVersionsOperation()),
  );

/** Returns information about the ODB networks owned by your Amazon Web Services account. This call returns one page. Use listOdbNetworksPages to read subsequent pages. */
export const makeListOdbNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listOdbNetworksOperation()),
  );

/** Lists all ODB peering connections or those associated with a specific ODB network. This call returns one page. Use listOdbPeeringConnectionsPages to read subsequent pages. */
export const makeListOdbPeeringConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listOdbPeeringConnectionsOperation()),
  );

/** Returns information about the system versions that are available for a VM cluster for the specified giVersion and shape. This call returns one page. Use listSystemVersionsPages to read subsequent pages. */
export const makeListSystemVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listSystemVersionsOperation()),
  );

/** Returns information about the tags applied to this resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(listTagsForResourceOperation()),
  );

/** Reboots the specified Autonomous Database. */
export const makeRebootAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(rebootAutonomousDatabaseOperation()),
  );

/** Reboots the specified DB node in a VM cluster. */
export const makeRebootDbNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(rebootDbNodeOperation()),
  );

/** Restores the specified Autonomous Database to a point in time. */
export const makeRestoreAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(restoreAutonomousDatabaseOperation()),
  );

/** Shrinks the storage of the specified Autonomous Database to reclaim unused space. */
export const makeShrinkAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(shrinkAutonomousDatabaseOperation()),
  );

/** Starts the specified Autonomous Database. */
export const makeStartAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(startAutonomousDatabaseOperation()),
  );

/** Starts a refresh of the specified refreshable clone Autonomous Database with data from its source database. The refresh runs asynchronously. To track its progress, check the refreshableStatus of the Autonomous Database. */
export const makeStartAutonomousDatabaseRefresh = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(startAutonomousDatabaseRefreshOperation()),
  );

/** Starts the specified DB node in a VM cluster. */
export const makeStartDbNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(startDbNodeOperation()),
  );

/** Stops the specified Autonomous Database. */
export const makeStopAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(stopAutonomousDatabaseOperation()),
  );

/** Stops the specified DB node in a VM cluster. */
export const makeStopDbNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(stopDbNodeOperation()),
  );

/** Performs a switchover of the specified Autonomous Database to a standby peer database. */
export const makeSwitchoverAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(switchoverAutonomousDatabaseOperation()),
  );

/** Applies tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(untagResourceOperation()),
  );

/** Updates the properties of an Autonomous Database. */
export const makeUpdateAutonomousDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateAutonomousDatabaseOperation()),
  );

/** Updates the properties of an Autonomous Database backup. */
export const makeUpdateAutonomousDatabaseBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateAutonomousDatabaseBackupOperation()),
  );

/** Updates the properties of the specified Autonomous VM cluster. */
export const makeUpdateCloudAutonomousVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateCloudAutonomousVmClusterOperation()),
  );

/** Updates the properties of an Exadata infrastructure resource. */
export const makeUpdateCloudExadataInfrastructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateCloudExadataInfrastructureOperation()),
  );

/** Adds storage capacity to the specified Exadata infrastructure. */
export const makeUpdateCloudExadataInfrastructureStorageCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      updateCloudExadataInfrastructureStorageCapacityOperation(),
    ),
  );

/** Updates the properties of the specified VM cluster. */
export const makeUpdateCloudVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateCloudVmClusterOperation()),
  );

/** Updates the specified Exascale VM cluster. */
export const makeUpdateExadbVmCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateExadbVmClusterOperation()),
  );

/** Configures or updates the Exascale storage on an Exadata infrastructure. After you configure Exascale storage, you can create Exascale storage vaults on the infrastructure and VM clusters that use Exascale storage. */
export const makeUpdateExascaleCloudExadataInfrastructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(
      updateExascaleCloudExadataInfrastructureOperation(),
    ),
  );

/** Updates the specified Exascale storage vault. */
export const makeUpdateExascaleDbStorageVault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateExascaleDbStorageVaultOperation()),
  );

/** Updates properties of a specified ODB network. */
export const makeUpdateOdbNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateOdbNetworkOperation()),
  );

/** Modifies the settings of an Oracle Database@Amazon Web Services peering connection. You can update the display name and add or remove CIDR blocks from the peering connection. */
export const makeUpdateOdbPeeringConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(odbService)(updateOdbPeeringConnectionOperation()),
  );

/** The makeodbClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeodbClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listAutonomousDatabaseRefreshableClonesOperationDefinition =
    listAutonomousDatabaseRefreshableClonesOperation();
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
    /** Adds virtual machines to the specified VM cluster. */
    associateVirtualMachinesToCloudVmCluster: bindOperation(
      associateVirtualMachinesToCloudVmClusterOperation(),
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
    /** Removes virtual machines from the specified VM cluster. */
    disassociateVirtualMachinesFromCloudVmCluster: bindOperation(
      disassociateVirtualMachinesFromCloudVmClusterOperation(),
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
    /** Lists the refreshable clones of the specified Autonomous Database. This call returns one page. Use listAutonomousDatabaseRefreshableClonesPages to read subsequent pages. */
    listAutonomousDatabaseRefreshableClones: bindOperation(
      listAutonomousDatabaseRefreshableClonesOperationDefinition,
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
    /** Starts a refresh of the specified refreshable clone Autonomous Database with data from its source database. The refresh runs asynchronously. To track its progress, check the refreshableStatus of the Autonomous Database. */
    startAutonomousDatabaseRefresh: bindOperation(
      startAutonomousDatabaseRefreshOperation(),
    ),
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
    /** Updates the properties of the specified Autonomous VM cluster. */
    updateCloudAutonomousVmCluster: bindOperation(
      updateCloudAutonomousVmClusterOperation(),
    ),
    /** Updates the properties of an Exadata infrastructure resource. */
    updateCloudExadataInfrastructure: bindOperation(
      updateCloudExadataInfrastructureOperation(),
    ),
    /** Adds storage capacity to the specified Exadata infrastructure. */
    updateCloudExadataInfrastructureStorageCapacity: bindOperation(
      updateCloudExadataInfrastructureStorageCapacityOperation(),
    ),
    /** Updates the properties of the specified VM cluster. */
    updateCloudVmCluster: bindOperation(updateCloudVmClusterOperation()),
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
    listAutonomousDatabaseRefreshableClonesPages: bindOperationPages(
      listAutonomousDatabaseRefreshableClonesOperationDefinition,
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
