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
  AssociateGatewayToServerInput as Schemas_AssociateGatewayToServerInput,
  AssociateGatewayToServerOutput as Schemas_AssociateGatewayToServerOutput,
  ConflictException as Schemas_ConflictException,
  CreateGatewayInput as Schemas_CreateGatewayInput,
  CreateGatewayOutput as Schemas_CreateGatewayOutput,
  DeleteGatewayInput as Schemas_DeleteGatewayInput,
  DeleteGatewayOutput as Schemas_DeleteGatewayOutput,
  DeleteHypervisorInput as Schemas_DeleteHypervisorInput,
  DeleteHypervisorOutput as Schemas_DeleteHypervisorOutput,
  DisassociateGatewayFromServerInput as Schemas_DisassociateGatewayFromServerInput,
  DisassociateGatewayFromServerOutput as Schemas_DisassociateGatewayFromServerOutput,
  GetBandwidthRateLimitScheduleInput as Schemas_GetBandwidthRateLimitScheduleInput,
  GetBandwidthRateLimitScheduleOutput as Schemas_GetBandwidthRateLimitScheduleOutput,
  GetGatewayInput as Schemas_GetGatewayInput,
  GetGatewayOutput as Schemas_GetGatewayOutput,
  GetHypervisorInput as Schemas_GetHypervisorInput,
  GetHypervisorOutput as Schemas_GetHypervisorOutput,
  GetHypervisorPropertyMappingsInput as Schemas_GetHypervisorPropertyMappingsInput,
  GetHypervisorPropertyMappingsOutput as Schemas_GetHypervisorPropertyMappingsOutput,
  GetVirtualMachineInput as Schemas_GetVirtualMachineInput,
  GetVirtualMachineOutput as Schemas_GetVirtualMachineOutput,
  ImportHypervisorConfigurationInput as Schemas_ImportHypervisorConfigurationInput,
  ImportHypervisorConfigurationOutput as Schemas_ImportHypervisorConfigurationOutput,
  InternalServerException as Schemas_InternalServerException,
  ListGatewaysInput as Schemas_ListGatewaysInput,
  ListGatewaysOutput as Schemas_ListGatewaysOutput,
  ListHypervisorsInput as Schemas_ListHypervisorsInput,
  ListHypervisorsOutput as Schemas_ListHypervisorsOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  ListVirtualMachinesInput as Schemas_ListVirtualMachinesInput,
  ListVirtualMachinesOutput as Schemas_ListVirtualMachinesOutput,
  PutBandwidthRateLimitScheduleInput as Schemas_PutBandwidthRateLimitScheduleInput,
  PutBandwidthRateLimitScheduleOutput as Schemas_PutBandwidthRateLimitScheduleOutput,
  PutHypervisorPropertyMappingsInput as Schemas_PutHypervisorPropertyMappingsInput,
  PutHypervisorPropertyMappingsOutput as Schemas_PutHypervisorPropertyMappingsOutput,
  PutMaintenanceStartTimeInput as Schemas_PutMaintenanceStartTimeInput,
  PutMaintenanceStartTimeOutput as Schemas_PutMaintenanceStartTimeOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartVirtualMachinesMetadataSyncInput as Schemas_StartVirtualMachinesMetadataSyncInput,
  StartVirtualMachinesMetadataSyncOutput as Schemas_StartVirtualMachinesMetadataSyncOutput,
  TagResourceInput as Schemas_TagResourceInput,
  TagResourceOutput as Schemas_TagResourceOutput,
  TestHypervisorConfigurationInput as Schemas_TestHypervisorConfigurationInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UntagResourceOutput as Schemas_UntagResourceOutput,
  UpdateGatewayInformationInput as Schemas_UpdateGatewayInformationInput,
  UpdateGatewayInformationOutput as Schemas_UpdateGatewayInformationOutput,
  UpdateGatewaySoftwareNowInput as Schemas_UpdateGatewaySoftwareNowInput,
  UpdateGatewaySoftwareNowOutput as Schemas_UpdateGatewaySoftwareNowOutput,
  UpdateHypervisorInput as Schemas_UpdateHypervisorInput,
  UpdateHypervisorOutput as Schemas_UpdateHypervisorOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const backupGatewayService: AwsServiceDefinition = {
  service: "com.amazonaws.backupgateway#BackupOnPremises_v20210101",
  version: "2021-01-01",
  protocol: "awsJson1_0",
  signingName: "backup-gateway",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-gateway.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-gateway.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-gateway.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-gateway.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-gateway.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-gateway.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-gateway-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-gateway-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-gateway-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-gateway-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-gateway-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-gateway-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-gateway.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-gateway.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-gateway.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-gateway.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-gateway.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-gateway.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-gateway-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-gateway-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-gateway-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-gateway-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-gateway-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-gateway-fips.{region}.api.amazonwebservices.eu",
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

const backupGatewayErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const backupGatewayErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const backupGatewayErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const backupGatewayErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const backupGatewayErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const backupGatewayErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const associateGatewayToServerOperation = () =>
  ({
    name: "AssociateGatewayToServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.AssociateGatewayToServer",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateGatewayToServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateGatewayToServerInput,
    output: Schemas_AssociateGatewayToServerOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const createGatewayOperation = () =>
  ({
    name: "CreateGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.CreateGateway",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateGatewayInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateGatewayInput,
    output: Schemas_CreateGatewayOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const deleteGatewayOperation = () =>
  ({
    name: "DeleteGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.DeleteGateway",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteGatewayInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteGatewayInput,
    output: Schemas_DeleteGatewayOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const deleteHypervisorOperation = () =>
  ({
    name: "DeleteHypervisor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.DeleteHypervisor",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteHypervisorInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteHypervisorInput,
    output: Schemas_DeleteHypervisorOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorAccessDeniedException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const disassociateGatewayFromServerOperation = () =>
  ({
    name: "DisassociateGatewayFromServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.DisassociateGatewayFromServer",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateGatewayFromServerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateGatewayFromServerInput,
    output: Schemas_DisassociateGatewayFromServerOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const getBandwidthRateLimitScheduleOperation = () =>
  ({
    name: "GetBandwidthRateLimitSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.GetBandwidthRateLimitSchedule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBandwidthRateLimitScheduleInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBandwidthRateLimitScheduleInput,
    output: Schemas_GetBandwidthRateLimitScheduleOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const getGatewayOperation = () =>
  ({
    name: "GetGateway",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.GetGateway",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetGatewayInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetGatewayInput,
    output: Schemas_GetGatewayOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const getHypervisorOperation = () =>
  ({
    name: "GetHypervisor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.GetHypervisor",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetHypervisorInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetHypervisorInput,
    output: Schemas_GetHypervisorOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const getHypervisorPropertyMappingsOperation = () =>
  ({
    name: "GetHypervisorPropertyMappings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.GetHypervisorPropertyMappings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetHypervisorPropertyMappingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetHypervisorPropertyMappingsInput,
    output: Schemas_GetHypervisorPropertyMappingsOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const getVirtualMachineOperation = () =>
  ({
    name: "GetVirtualMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.GetVirtualMachine",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetVirtualMachineInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetVirtualMachineInput,
    output: Schemas_GetVirtualMachineOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const importHypervisorConfigurationOperation = () =>
  ({
    name: "ImportHypervisorConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.ImportHypervisorConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ImportHypervisorConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ImportHypervisorConfigurationInput,
    output: Schemas_ImportHypervisorConfigurationOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorAccessDeniedException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const listGatewaysOperation = () =>
  ({
    name: "ListGateways",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.ListGateways",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGatewaysInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListGatewaysInput,
    output: Schemas_ListGatewaysOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const listHypervisorsOperation = () =>
  ({
    name: "ListHypervisors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.ListHypervisors",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListHypervisorsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListHypervisorsInput,
    output: Schemas_ListHypervisorsOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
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
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const listVirtualMachinesOperation = () =>
  ({
    name: "ListVirtualMachines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.ListVirtualMachines",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListVirtualMachinesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVirtualMachinesInput,
    output: Schemas_ListVirtualMachinesOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const putBandwidthRateLimitScheduleOperation = () =>
  ({
    name: "PutBandwidthRateLimitSchedule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.PutBandwidthRateLimitSchedule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutBandwidthRateLimitScheduleInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutBandwidthRateLimitScheduleInput,
    output: Schemas_PutBandwidthRateLimitScheduleOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const putHypervisorPropertyMappingsOperation = () =>
  ({
    name: "PutHypervisorPropertyMappings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.PutHypervisorPropertyMappings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutHypervisorPropertyMappingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutHypervisorPropertyMappingsInput,
    output: Schemas_PutHypervisorPropertyMappingsOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorAccessDeniedException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const putMaintenanceStartTimeOperation = () =>
  ({
    name: "PutMaintenanceStartTime",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.PutMaintenanceStartTime",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutMaintenanceStartTimeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutMaintenanceStartTimeInput,
    output: Schemas_PutMaintenanceStartTimeOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const startVirtualMachinesMetadataSyncOperation = () =>
  ({
    name: "StartVirtualMachinesMetadataSync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "BackupOnPremises_v20210101.StartVirtualMachinesMetadataSync",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartVirtualMachinesMetadataSyncInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartVirtualMachinesMetadataSyncInput,
    output: Schemas_StartVirtualMachinesMetadataSyncOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorAccessDeniedException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.TagResource",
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
    output: Schemas_TagResourceOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const testHypervisorConfigurationOperation = () =>
  ({
    name: "TestHypervisorConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.TestHypervisorConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TestHypervisorConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TestHypervisorConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.UntagResource",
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
    output: Schemas_UntagResourceOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const updateGatewayInformationOperation = () =>
  ({
    name: "UpdateGatewayInformation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.UpdateGatewayInformation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateGatewayInformationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateGatewayInformationInput,
    output: Schemas_UpdateGatewayInformationOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const updateGatewaySoftwareNowOperation = () =>
  ({
    name: "UpdateGatewaySoftwareNow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.UpdateGatewaySoftwareNow",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateGatewaySoftwareNowInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateGatewaySoftwareNowInput,
    output: Schemas_UpdateGatewaySoftwareNowOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

const updateHypervisorOperation = () =>
  ({
    name: "UpdateHypervisor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BackupOnPremises_v20210101.UpdateHypervisor",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateHypervisorInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateHypervisorInput,
    output: Schemas_UpdateHypervisorOutput,
    errors: [
      backupGatewayErrorValidationException,
      backupGatewayErrorAccessDeniedException,
      backupGatewayErrorResourceNotFoundException,
      backupGatewayErrorConflictException,
      backupGatewayErrorThrottlingException,
      backupGatewayErrorInternalServerException,
    ],
  }) as const;

/** Associates a backup gateway with your server. After you complete the association process, you can back up and restore your VMs through the gateway. */
export const makeAssociateGatewayToServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      associateGatewayToServerOperation(),
    ),
  );

/** Creates a backup gateway. After you create a gateway, you can associate it with a server using the AssociateGatewayToServer operation. */
export const makeCreateGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(createGatewayOperation()),
  );

/** Deletes a backup gateway. */
export const makeDeleteGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(deleteGatewayOperation()),
  );

/** Deletes a hypervisor. */
export const makeDeleteHypervisor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(deleteHypervisorOperation()),
  );

/** Disassociates a backup gateway from the specified server. After the disassociation process finishes, the gateway can no longer access the virtual machines on the server. */
export const makeDisassociateGatewayFromServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      disassociateGatewayFromServerOperation(),
    ),
  );

/** Retrieves the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to get a gateway's bandwidth rate limit schedule. */
export const makeGetBandwidthRateLimitSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      getBandwidthRateLimitScheduleOperation(),
    ),
  );

/** By providing the ARN (Amazon Resource Name), this API returns the gateway. */
export const makeGetGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(getGatewayOperation()),
  );

/** This action requests information about the specified hypervisor to which the gateway will connect. A hypervisor is hardware, software, or firmware that creates and manages virtual machines, and allocates resources to them. */
export const makeGetHypervisor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(getHypervisorOperation()),
  );

/** This action retrieves the property mappings for the specified hypervisor. A hypervisor property mapping displays the relationship of entity properties available from the hypervisor to the properties available in Amazon Web Services. */
export const makeGetHypervisorPropertyMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      getHypervisorPropertyMappingsOperation(),
    ),
  );

/** By providing the ARN (Amazon Resource Name), this API returns the virtual machine. */
export const makeGetVirtualMachine = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(getVirtualMachineOperation()),
  );

/** Connect to a hypervisor by importing its configuration. */
export const makeImportHypervisorConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      importHypervisorConfigurationOperation(),
    ),
  );

/** Lists backup gateways owned by an Amazon Web Services account in an Amazon Web Services Region. The returned list is ordered by gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(listGatewaysOperation()),
  );

/** Lists your hypervisors. This call returns one page. Use listHypervisorsPages to read subsequent pages. */
export const makeListHypervisors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(listHypervisorsOperation()),
  );

/** Lists the tags applied to the resource identified by its Amazon Resource Name (ARN). */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(listTagsForResourceOperation()),
  );

/** Lists your virtual machines. This call returns one page. Use listVirtualMachinesPages to read subsequent pages. */
export const makeListVirtualMachines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(listVirtualMachinesOperation()),
  );

/** This action sets the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have a bandwidth rate limit schedule, which means no bandwidth rate limiting is in effect. Use this to initiate a gateway's bandwidth rate limit schedule. */
export const makePutBandwidthRateLimitSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      putBandwidthRateLimitScheduleOperation(),
    ),
  );

/** This action sets the property mappings for the specified hypervisor. A hypervisor property mapping displays the relationship of entity properties available from the hypervisor to the properties available in Amazon Web Services. */
export const makePutHypervisorPropertyMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      putHypervisorPropertyMappingsOperation(),
    ),
  );

/** Set the maintenance start time for a gateway. */
export const makePutMaintenanceStartTime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(putMaintenanceStartTimeOperation()),
  );

/** This action sends a request to sync metadata across the specified virtual machines. */
export const makeStartVirtualMachinesMetadataSync = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      startVirtualMachinesMetadataSyncOperation(),
    ),
  );

/** Tag the resource. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(tagResourceOperation()),
  );

/** Tests your hypervisor configuration to validate that backup gateway can connect with the hypervisor and its resources. Success means AWS accepted the request. */
export const makeTestHypervisorConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      testHypervisorConfigurationOperation(),
    ),
  );

/** Removes tags from the resource. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(untagResourceOperation()),
  );

/** Updates a gateway's name. Specify which gateway to update using the Amazon Resource Name (ARN) of the gateway in your request. */
export const makeUpdateGatewayInformation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      updateGatewayInformationOperation(),
    ),
  );

/** Updates the gateway virtual machine (VM) software. The request immediately triggers the software update. */
export const makeUpdateGatewaySoftwareNow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(
      updateGatewaySoftwareNowOperation(),
    ),
  );

/** Updates a hypervisor metadata, including its host, username, and password. Specify which hypervisor to update using the Amazon Resource Name (ARN) of the hypervisor in your request. */
export const makeUpdateHypervisor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupGatewayService)(updateHypervisorOperation()),
  );

/** The makeBackupGatewayClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBackupGatewayClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(backupGatewayService);
    const bindOperationPages = aws.bindOperationPages(backupGatewayService);
    const listGatewaysOperationDefinition = listGatewaysOperation();
    const listHypervisorsOperationDefinition = listHypervisorsOperation();
    const listVirtualMachinesOperationDefinition =
      listVirtualMachinesOperation();
    return {
      /** Associates a backup gateway with your server. After you complete the association process, you can back up and restore your VMs through the gateway. */
      associateGatewayToServer: bindOperation(
        associateGatewayToServerOperation(),
      ),
      /** Creates a backup gateway. After you create a gateway, you can associate it with a server using the AssociateGatewayToServer operation. */
      createGateway: bindOperation(createGatewayOperation()),
      /** Deletes a backup gateway. */
      deleteGateway: bindOperation(deleteGatewayOperation()),
      /** Deletes a hypervisor. */
      deleteHypervisor: bindOperation(deleteHypervisorOperation()),
      /** Disassociates a backup gateway from the specified server. After the disassociation process finishes, the gateway can no longer access the virtual machines on the server. */
      disassociateGatewayFromServer: bindOperation(
        disassociateGatewayFromServerOperation(),
      ),
      /** Retrieves the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to get a gateway's bandwidth rate limit schedule. */
      getBandwidthRateLimitSchedule: bindOperation(
        getBandwidthRateLimitScheduleOperation(),
      ),
      /** By providing the ARN (Amazon Resource Name), this API returns the gateway. */
      getGateway: bindOperation(getGatewayOperation()),
      /** This action requests information about the specified hypervisor to which the gateway will connect. A hypervisor is hardware, software, or firmware that creates and manages virtual machines, and allocates resources to them. */
      getHypervisor: bindOperation(getHypervisorOperation()),
      /** This action retrieves the property mappings for the specified hypervisor. A hypervisor property mapping displays the relationship of entity properties available from the hypervisor to the properties available in Amazon Web Services. */
      getHypervisorPropertyMappings: bindOperation(
        getHypervisorPropertyMappingsOperation(),
      ),
      /** By providing the ARN (Amazon Resource Name), this API returns the virtual machine. */
      getVirtualMachine: bindOperation(getVirtualMachineOperation()),
      /** Connect to a hypervisor by importing its configuration. */
      importHypervisorConfiguration: bindOperation(
        importHypervisorConfigurationOperation(),
      ),
      /** Lists backup gateways owned by an Amazon Web Services account in an Amazon Web Services Region. The returned list is ordered by gateway Amazon Resource Name (ARN). This call returns one page. Use listGatewaysPages to read subsequent pages. */
      listGateways: bindOperation(listGatewaysOperationDefinition),
      /** Lists your hypervisors. This call returns one page. Use listHypervisorsPages to read subsequent pages. */
      listHypervisors: bindOperation(listHypervisorsOperationDefinition),
      /** Lists the tags applied to the resource identified by its Amazon Resource Name (ARN). */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists your virtual machines. This call returns one page. Use listVirtualMachinesPages to read subsequent pages. */
      listVirtualMachines: bindOperation(
        listVirtualMachinesOperationDefinition,
      ),
      /** This action sets the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have a bandwidth rate limit schedule, which means no bandwidth rate limiting is in effect. Use this to initiate a gateway's bandwidth rate limit schedule. */
      putBandwidthRateLimitSchedule: bindOperation(
        putBandwidthRateLimitScheduleOperation(),
      ),
      /** This action sets the property mappings for the specified hypervisor. A hypervisor property mapping displays the relationship of entity properties available from the hypervisor to the properties available in Amazon Web Services. */
      putHypervisorPropertyMappings: bindOperation(
        putHypervisorPropertyMappingsOperation(),
      ),
      /** Set the maintenance start time for a gateway. */
      putMaintenanceStartTime: bindOperation(
        putMaintenanceStartTimeOperation(),
      ),
      /** This action sends a request to sync metadata across the specified virtual machines. */
      startVirtualMachinesMetadataSync: bindOperation(
        startVirtualMachinesMetadataSyncOperation(),
      ),
      /** Tag the resource. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests your hypervisor configuration to validate that backup gateway can connect with the hypervisor and its resources. Success means AWS accepted the request. */
      testHypervisorConfiguration: bindOperation(
        testHypervisorConfigurationOperation(),
      ),
      /** Removes tags from the resource. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a gateway's name. Specify which gateway to update using the Amazon Resource Name (ARN) of the gateway in your request. */
      updateGatewayInformation: bindOperation(
        updateGatewayInformationOperation(),
      ),
      /** Updates the gateway virtual machine (VM) software. The request immediately triggers the software update. */
      updateGatewaySoftwareNow: bindOperation(
        updateGatewaySoftwareNowOperation(),
      ),
      /** Updates a hypervisor metadata, including its host, username, and password. Specify which hypervisor to update using the Amazon Resource Name (ARN) of the hypervisor in your request. */
      updateHypervisor: bindOperation(updateHypervisorOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewaysPages: bindOperationPages(listGatewaysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHypervisorsPages: bindOperationPages(
        listHypervisorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVirtualMachinesPages: bindOperationPages(
        listVirtualMachinesOperationDefinition,
      ),
    };
  },
);
