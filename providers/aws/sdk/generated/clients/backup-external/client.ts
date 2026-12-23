import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateDiskInput,
  ConflictException,
  CreateApplianceInput,
  CreateApplianceResponseContent,
  CreateResourceProviderInput,
  CreateResourceProviderResponseContent,
  DeleteApplianceInput,
  DeleteApplianceResponseContent,
  DeleteNodeInput,
  DeleteNodeResponseContent,
  DeleteResourceProviderInput,
  DeleteResourceTargetInput,
  GetActivationCredentialsInput,
  GetActivationCredentialsResponseContent,
  GetAgentDownloadInput,
  GetAgentDownloadResponseContent,
  GetAgentUpgradeSettingsInput,
  GetAgentUpgradeSettingsResponseContent,
  GetApplianceInput,
  GetApplianceResponseContent,
  GetApplianceSizingRecommendationInput,
  GetApplianceSizingRecommendationResponseContent,
  GetNodeInput,
  GetNodeResponseContent,
  GetResourceProviderInput,
  GetResourceProviderResponseContent,
  GetResourceTargetInput,
  GetResourceTargetResponseContent,
  InternalServerException,
  ListAppliancesInput,
  ListAppliancesResponseContent,
  ListDisksInput,
  ListDisksResponseContent,
  ListNodesInput,
  ListNodesResponseContent,
  ListResourceProvidersInput,
  ListResourceProvidersResponseContent,
  ListResourceTargetsInput,
  ListResourceTargetsResponseContent,
  ListTagsInput,
  ListTagsResponseContent,
  PutAgentUpgradeSettingsInput,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartResourceProviderAgentUpgradeInput,
  StartResourceProviderAgentUpgradeResponseContent,
  StartResourceProviderMigrationInput,
  StartResourceProviderMigrationResponseContent,
  StartResourceProviderSyncInput,
  StartResourceProviderSyncResponseContent,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateApplianceInput,
  UpdateApplianceResponseContent,
  UpdateResourceProviderInput,
  UpdateResourceTargetInput,
  ValidationException,
  VerifyNodesInput,
  VerifyNodesResponseContent,
} from "./schemas.js";

export const backupExternalService: AwsServiceDefinition = {
  service: "com.amazonaws.backupexternal#BackupExternal",
  version: "2026-01-01",
  protocol: "restJson1",
  signingName: "backup-external",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-external.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-external.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-external.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-external.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-external.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-external.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://backup-external.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://backup-external-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-external-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-external-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-external-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-external-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-external-fips.{region}.api.amazonwebservices.eu",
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

const backupExternalErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const backupExternalErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const backupExternalErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const backupExternalErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const backupExternalErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const backupExternalErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const backupExternalErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const associateDiskOperation = () =>
  ({
    name: "AssociateDisk",
    method: "POST",
    path: "/appliances/appliance/:ApplianceArn/node/:NodeArn/associate-disk",
    rest: {
      status: 201,
    },
    requestFields: {
      params: AssociateDiskInput.mapFields(pick(["ApplianceArn", "NodeArn"])),
      payload: AssociateDiskInput.mapFields(
        pick(["DiskType", "DiskIdentifier"]),
      ),
    },
    input: AssociateDiskInput,
    output: Empty(201),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const createApplianceOperation = () =>
  ({
    name: "CreateAppliance",
    method: "POST",
    path: "/appliances/appliance",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateApplianceInput.mapFields(
        pick([
          "ApplianceName",
          "EnvironmentType",
          "ApplianceIamRoleArn",
          "NodeFaultTolerance",
          "NetworkConfiguration",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateApplianceInput,
    output: CreateApplianceResponseContent,
    errors: [
      backupExternalErrorServiceQuotaExceededException,
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const createResourceProviderOperation = () =>
  ({
    name: "CreateResourceProvider",
    method: "POST",
    path: "/resources/providers",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateResourceProviderInput.mapFields(
        pick([
          "TargetConfiguration",
          "ApplianceArn",
          "SecretConfigurationArn",
          "ProviderType",
          "AutoDeleteNotFoundTargetsAfterDays",
          "ClientToken",
          "TargetTagKeysToSync",
          "TargetTagsOnCreate",
          "Tags",
          "Name",
          "ProviderConfiguration",
        ]),
      ),
    },
    input: CreateResourceProviderInput,
    output: CreateResourceProviderResponseContent,
    errors: [
      backupExternalErrorServiceQuotaExceededException,
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const deleteApplianceOperation = () =>
  ({
    name: "DeleteAppliance",
    method: "DELETE",
    path: "/appliances/appliance/:ApplianceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteApplianceInput.mapFields(pick(["ApplianceArn"])),
      query: DeleteApplianceInput.mapFields(pick(["Force"])).pipe(
        encodeKeys({
          Force: "force",
        }),
      ),
    },
    input: DeleteApplianceInput,
    output: DeleteApplianceResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const deleteNodeOperation = () =>
  ({
    name: "DeleteNode",
    method: "DELETE",
    path: "/appliances/appliance/:ApplianceArn/node/:NodeArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNodeInput.mapFields(pick(["ApplianceArn", "NodeArn"])),
    },
    input: DeleteNodeInput,
    output: DeleteNodeResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const deleteResourceProviderOperation = () =>
  ({
    name: "DeleteResourceProvider",
    method: "DELETE",
    path: "/resources/providers/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteResourceProviderInput.mapFields(pick(["Arn"])),
    },
    input: DeleteResourceProviderInput,
    output: Empty(200),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const deleteResourceTargetOperation = () =>
  ({
    name: "DeleteResourceTarget",
    method: "DELETE",
    path: "/resources/targets/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteResourceTargetInput.mapFields(pick(["Arn"])),
    },
    input: DeleteResourceTargetInput,
    output: Empty(200),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getActivationCredentialsOperation = () =>
  ({
    name: "GetActivationCredentials",
    method: "GET",
    path: "/appliances/activation-credentials/:ApplianceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetActivationCredentialsInput.mapFields(pick(["ApplianceArn"])),
    },
    input: GetActivationCredentialsInput,
    output: GetActivationCredentialsResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getAgentDownloadOperation = () =>
  ({
    name: "GetAgentDownload",
    method: "GET",
    path: "/appliances/appliance/:ApplianceArn/agent",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentDownloadInput.mapFields(pick(["ApplianceArn"])),
      query: GetAgentDownloadInput.mapFields(pick(["Platform"])).pipe(
        encodeKeys({
          Platform: "platform",
        }),
      ),
    },
    input: GetAgentDownloadInput,
    output: GetAgentDownloadResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getAgentUpgradeSettingsOperation = () =>
  ({
    name: "GetAgentUpgradeSettings",
    method: "GET",
    path: "/appliances/appliance/:ApplianceArn/agent-upgrade-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentUpgradeSettingsInput.mapFields(pick(["ApplianceArn"])),
    },
    input: GetAgentUpgradeSettingsInput,
    output: GetAgentUpgradeSettingsResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getApplianceOperation = () =>
  ({
    name: "GetAppliance",
    method: "GET",
    path: "/appliances/appliance/:ApplianceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetApplianceInput.mapFields(pick(["ApplianceArn"])),
    },
    input: GetApplianceInput,
    output: GetApplianceResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getApplianceSizingRecommendationOperation = () =>
  ({
    name: "GetApplianceSizingRecommendation",
    method: "POST",
    path: "/appliances/sizing-recommendation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetApplianceSizingRecommendationInput.mapFields(
        pick([
          "NodeFaultTolerance",
          "ProjectionYears",
          "NodeType",
          "Workloads",
        ]),
      ),
    },
    input: GetApplianceSizingRecommendationInput,
    output: GetApplianceSizingRecommendationResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getNodeOperation = () =>
  ({
    name: "GetNode",
    method: "GET",
    path: "/appliances/appliance/:ApplianceArn/node/:NodeArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetNodeInput.mapFields(pick(["ApplianceArn", "NodeArn"])),
    },
    input: GetNodeInput,
    output: GetNodeResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getResourceProviderOperation = () =>
  ({
    name: "GetResourceProvider",
    method: "GET",
    path: "/resources/providers/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetResourceProviderInput.mapFields(pick(["Arn"])),
    },
    input: GetResourceProviderInput,
    output: GetResourceProviderResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const getResourceTargetOperation = () =>
  ({
    name: "GetResourceTarget",
    method: "GET",
    path: "/resources/targets/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetResourceTargetInput.mapFields(pick(["Arn"])),
    },
    input: GetResourceTargetInput,
    output: GetResourceTargetResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const listAppliancesOperation = () =>
  ({
    name: "ListAppliances",
    method: "GET",
    path: "/appliances/appliance",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAppliancesInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAppliancesInput,
    output: ListAppliancesResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const listDisksOperation = () =>
  ({
    name: "ListDisks",
    method: "GET",
    path: "/appliances/appliance/:ApplianceArn/node/:NodeArn/disks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDisksInput.mapFields(pick(["ApplianceArn", "NodeArn"])),
      query: ListDisksInput.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDisksInput,
    output: ListDisksResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const listNodesOperation = () =>
  ({
    name: "ListNodes",
    method: "GET",
    path: "/appliances/appliance/:ApplianceArn/nodes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNodesInput.mapFields(pick(["ApplianceArn"])),
      query: ListNodesInput.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNodesInput,
    output: ListNodesResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const listResourceProvidersOperation = () =>
  ({
    name: "ListResourceProviders",
    method: "GET",
    path: "/resources/providers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListResourceProvidersInput.mapFields(
        pick([
          "NextToken",
          "MaxResults",
          "ApplianceArn",
          "ResourceProviderType",
        ]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ApplianceArn: "applianceArn",
          ResourceProviderType: "resourceProviderType",
        }),
      ),
    },
    input: ListResourceProvidersInput,
    output: ListResourceProvidersResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const listResourceTargetsOperation = () =>
  ({
    name: "ListResourceTargets",
    method: "GET",
    path: "/resources/targets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListResourceTargetsInput.mapFields(
        pick([
          "NextToken",
          "ResourceTargetType",
          "MaxResults",
          "ResourceProviderArn",
        ]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          ResourceTargetType: "resourceTargetType",
          MaxResults: "maxResults",
          ResourceProviderArn: "resourceProviderArn",
        }),
      ),
    },
    input: ListResourceTargetsInput,
    output: ListResourceTargetsResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsInput.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsInput,
    output: ListTagsResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const putAgentUpgradeSettingsOperation = () =>
  ({
    name: "PutAgentUpgradeSettings",
    method: "PUT",
    path: "/appliances/appliance/:ApplianceArn/agent-upgrade-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutAgentUpgradeSettingsInput.mapFields(pick(["ApplianceArn"])),
      payload: PutAgentUpgradeSettingsInput.mapFields(
        pick(["StartHourUtc", "EndHourUtc", "EnableAutoUpgrade"]),
      ),
    },
    input: PutAgentUpgradeSettingsInput,
    output: Empty(200),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const startResourceProviderAgentUpgradeOperation = () =>
  ({
    name: "StartResourceProviderAgentUpgrade",
    method: "PUT",
    path: "/resources/providers/:Arn/agent-upgrade",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartResourceProviderAgentUpgradeInput.mapFields(pick(["Arn"])),
    },
    input: StartResourceProviderAgentUpgradeInput,
    output: StartResourceProviderAgentUpgradeResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const startResourceProviderMigrationOperation = () =>
  ({
    name: "StartResourceProviderMigration",
    method: "PUT",
    path: "/resources/providers/:Arn/migrate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartResourceProviderMigrationInput.mapFields(pick(["Arn"])),
      payload: StartResourceProviderMigrationInput.mapFields(
        pick(["DestinationApplianceArn"]),
      ),
    },
    input: StartResourceProviderMigrationInput,
    output: StartResourceProviderMigrationResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const startResourceProviderSyncOperation = () =>
  ({
    name: "StartResourceProviderSync",
    method: "PUT",
    path: "/resources/providers/:Arn/sync",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartResourceProviderSyncInput.mapFields(pick(["Arn"])),
    },
    input: StartResourceProviderSyncInput,
    output: StartResourceProviderSyncResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn/add",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["ResourceArn"])),
      payload: TagResourceInput.mapFields(pick(["Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      backupExternalErrorServiceQuotaExceededException,
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags/:ResourceArn/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["ResourceArn"])),
      payload: UntagResourceInput.mapFields(pick(["TagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const updateApplianceOperation = () =>
  ({
    name: "UpdateAppliance",
    method: "PATCH",
    path: "/appliances/appliance/:ApplianceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateApplianceInput.mapFields(pick(["ApplianceArn"])),
      payload: UpdateApplianceInput.mapFields(
        pick([
          "ApplianceName",
          "ApplianceIamRoleArn",
          "NodeFaultTolerance",
          "NetworkConfiguration",
          "ApplianceOperationMode",
        ]),
      ),
    },
    input: UpdateApplianceInput,
    output: UpdateApplianceResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const updateResourceProviderOperation = () =>
  ({
    name: "UpdateResourceProvider",
    method: "PATCH",
    path: "/resources/providers/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateResourceProviderInput.mapFields(pick(["Arn"])),
      payload: UpdateResourceProviderInput.mapFields(
        pick([
          "TargetConfiguration",
          "SecretConfigurationArn",
          "AutoDeleteNotFoundTargetsAfterDays",
          "TargetTagKeysToSync",
          "TargetTagsOnCreate",
          "Name",
          "ProviderConfiguration",
        ]),
      ),
    },
    input: UpdateResourceProviderInput,
    output: Empty(200),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const updateResourceTargetOperation = () =>
  ({
    name: "UpdateResourceTarget",
    method: "PATCH",
    path: "/resources/targets/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateResourceTargetInput.mapFields(pick(["Arn"])),
      payload: UpdateResourceTargetInput.mapFields(
        pick(["TargetConfiguration", "TargetConfigurationSource", "Name"]),
      ),
    },
    input: UpdateResourceTargetInput,
    output: Empty(200),
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

const verifyNodesOperation = () =>
  ({
    name: "VerifyNodes",
    method: "POST",
    path: "/appliances/node/verify-nodes",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: VerifyNodesInput.mapFields(pick(["ApplianceArn", "NodeArns"])),
    },
    input: VerifyNodesInput,
    output: VerifyNodesResponseContent,
    errors: [
      backupExternalErrorAccessDeniedException,
      backupExternalErrorConflictException,
      backupExternalErrorInternalServerException,
      backupExternalErrorResourceNotFoundException,
      backupExternalErrorThrottlingException,
      backupExternalErrorValidationException,
    ],
  }) as const;

/** Associates a disk with the specified appliance node for data or metadata storage. Success means AWS accepted the request. */
export const makeAssociateDisk = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(associateDiskOperation()),
  );

/** Creates an appliance with the specified network configuration and returns its activation information. */
export const makeCreateAppliance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(createApplianceOperation()),
  );

/** Creates a resource provider on the specified appliance with configuration for the provider and its resource targets. */
export const makeCreateResourceProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(createResourceProviderOperation()),
  );

/** Deletes the specified appliance. */
export const makeDeleteAppliance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(deleteApplianceOperation()),
  );

/** Deletes the specified node from an appliance. */
export const makeDeleteNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(deleteNodeOperation()),
  );

/** Deletes the specified resource provider. Success means AWS accepted the request. */
export const makeDeleteResourceProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(deleteResourceProviderOperation()),
  );

/** Deletes the specified resource target. Success means AWS accepted the request. */
export const makeDeleteResourceTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(deleteResourceTargetOperation()),
  );

/** Returns activation credentials and image information for the specified appliance. */
export const makeGetActivationCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      getActivationCredentialsOperation(),
    ),
  );

/** Returns the agent installer download URL and version for the specified appliance and platform. */
export const makeGetAgentDownload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(getAgentDownloadOperation()),
  );

/** Retrieves the current auto-upgrade settings for an appliance. */
export const makeGetAgentUpgradeSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      getAgentUpgradeSettingsOperation(),
    ),
  );

/** Returns the configuration and status of the specified appliance. To retrieve the nodes belonging to the appliance, use ListNodes. */
export const makeGetAppliance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(getApplianceOperation()),
  );

/** Returns appliance sizing recommendations for the specified workloads and projection period. */
export const makeGetApplianceSizingRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      getApplianceSizingRecommendationOperation(),
    ),
  );

/** Returns information about the specified appliance node. */
export const makeGetNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(getNodeOperation()),
  );

/** Returns configuration, metadata, and status information for the specified resource provider. */
export const makeGetResourceProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(getResourceProviderOperation()),
  );

/** Returns configuration, metadata, and status information for the specified resource target. */
export const makeGetResourceTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(getResourceTargetOperation()),
  );

/** Returns a list of appliances. Use the pagination token to retrieve additional results. This call returns one page. Use listAppliancesPages to read subsequent pages. */
export const makeListAppliances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(listAppliancesOperation()),
  );

/** Returns a list of disks attached to the specified appliance node. Use the pagination token to retrieve additional results. This call returns one page. Use listDisksPages to read subsequent pages. */
export const makeListDisks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(listDisksOperation()),
  );

/** Returns a list of nodes belonging to the specified appliance. Use the pagination token to retrieve additional results. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(listNodesOperation()),
  );

/** Returns a list of resource providers, optionally filtered by appliance or provider type. Use the pagination token to retrieve additional results. This call returns one page. Use listResourceProvidersPages to read subsequent pages. */
export const makeListResourceProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(listResourceProvidersOperation()),
  );

/** Returns a list of resource targets, optionally filtered by resource provider or target type. Use the pagination token to retrieve additional results. This call returns one page. Use listResourceTargetsPages to read subsequent pages. */
export const makeListResourceTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(listResourceTargetsOperation()),
  );

/** Returns the tags associated with the specified resource. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(listTagsOperation()),
  );

/** Configures per-appliance daily auto-upgrade settings. When `EnableAutoUpgrade` is true, `StartHourUtc` and `EndHourUtc` are required and define the daily UTC window during which the appliance may be upgraded automatically. The upgrade fires once daily at a random time within the configured window. Validation rules: - If EnableAutoUpgrade=true, StartHourUtc and EndHourUtc MUST both be provided. - If EnableAutoUpgrade=false, StartHourUtc and EndHourUtc are ignored. - Wrap-around is supported (e.g., StartHourUtc=22, EndHourUtc=4 means 10pm-4am UTC). - Window must be ≥1 hour (StartHourUtc != EndHourUtc). Success means AWS accepted the request. */
export const makePutAgentUpgradeSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      putAgentUpgradeSettingsOperation(),
    ),
  );

/** Starts an agent upgrade for the specified resource provider. Returns the date and time that the upgrade started. */
export const makeStartResourceProviderAgentUpgrade = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      startResourceProviderAgentUpgradeOperation(),
    ),
  );

/** Starts migration of the specified resource provider to another appliance. Returns the date and time that migration started. */
export const makeStartResourceProviderMigration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      startResourceProviderMigrationOperation(),
    ),
  );

/** Starts synchronization of the resource targets for the specified resource provider. Returns the date and time that synchronization started. */
export const makeStartResourceProviderSync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(
      startResourceProviderSyncOperation(),
    ),
  );

/** Adds or updates tags on the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(tagResourceOperation()),
  );

/** Removes the specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(untagResourceOperation()),
  );

/** Updates the name, configuration, or operation mode of the specified appliance. */
export const makeUpdateAppliance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(updateApplianceOperation()),
  );

/** Updates the configuration of the specified resource provider. Success means AWS accepted the request. */
export const makeUpdateResourceProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(updateResourceProviderOperation()),
  );

/** Updates the name or backup configuration of the specified resource target. Success means AWS accepted the request. */
export const makeUpdateResourceTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(updateResourceTargetOperation()),
  );

/** Verifies the specified nodes, which must have a status of `PENDING_VERIFICATION`, so that they can be added to the appliance. Returns the updated management status of each node. */
export const makeVerifyNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupExternalService)(verifyNodesOperation()),
  );

/** The makeBackupExternalClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBackupExternalClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(backupExternalService);
    const bindOperationPages = aws.bindOperationPages(backupExternalService);
    const listAppliancesOperationDefinition = listAppliancesOperation();
    const listDisksOperationDefinition = listDisksOperation();
    const listNodesOperationDefinition = listNodesOperation();
    const listResourceProvidersOperationDefinition =
      listResourceProvidersOperation();
    const listResourceTargetsOperationDefinition =
      listResourceTargetsOperation();
    return {
      /** Associates a disk with the specified appliance node for data or metadata storage. Success means AWS accepted the request. */
      associateDisk: bindOperation(associateDiskOperation()),
      /** Creates an appliance with the specified network configuration and returns its activation information. */
      createAppliance: bindOperation(createApplianceOperation()),
      /** Creates a resource provider on the specified appliance with configuration for the provider and its resource targets. */
      createResourceProvider: bindOperation(createResourceProviderOperation()),
      /** Deletes the specified appliance. */
      deleteAppliance: bindOperation(deleteApplianceOperation()),
      /** Deletes the specified node from an appliance. */
      deleteNode: bindOperation(deleteNodeOperation()),
      /** Deletes the specified resource provider. Success means AWS accepted the request. */
      deleteResourceProvider: bindOperation(deleteResourceProviderOperation()),
      /** Deletes the specified resource target. Success means AWS accepted the request. */
      deleteResourceTarget: bindOperation(deleteResourceTargetOperation()),
      /** Returns activation credentials and image information for the specified appliance. */
      getActivationCredentials: bindOperation(
        getActivationCredentialsOperation(),
      ),
      /** Returns the agent installer download URL and version for the specified appliance and platform. */
      getAgentDownload: bindOperation(getAgentDownloadOperation()),
      /** Retrieves the current auto-upgrade settings for an appliance. */
      getAgentUpgradeSettings: bindOperation(
        getAgentUpgradeSettingsOperation(),
      ),
      /** Returns the configuration and status of the specified appliance. To retrieve the nodes belonging to the appliance, use ListNodes. */
      getAppliance: bindOperation(getApplianceOperation()),
      /** Returns appliance sizing recommendations for the specified workloads and projection period. */
      getApplianceSizingRecommendation: bindOperation(
        getApplianceSizingRecommendationOperation(),
      ),
      /** Returns information about the specified appliance node. */
      getNode: bindOperation(getNodeOperation()),
      /** Returns configuration, metadata, and status information for the specified resource provider. */
      getResourceProvider: bindOperation(getResourceProviderOperation()),
      /** Returns configuration, metadata, and status information for the specified resource target. */
      getResourceTarget: bindOperation(getResourceTargetOperation()),
      /** Returns a list of appliances. Use the pagination token to retrieve additional results. This call returns one page. Use listAppliancesPages to read subsequent pages. */
      listAppliances: bindOperation(listAppliancesOperationDefinition),
      /** Returns a list of disks attached to the specified appliance node. Use the pagination token to retrieve additional results. This call returns one page. Use listDisksPages to read subsequent pages. */
      listDisks: bindOperation(listDisksOperationDefinition),
      /** Returns a list of nodes belonging to the specified appliance. Use the pagination token to retrieve additional results. This call returns one page. Use listNodesPages to read subsequent pages. */
      listNodes: bindOperation(listNodesOperationDefinition),
      /** Returns a list of resource providers, optionally filtered by appliance or provider type. Use the pagination token to retrieve additional results. This call returns one page. Use listResourceProvidersPages to read subsequent pages. */
      listResourceProviders: bindOperation(
        listResourceProvidersOperationDefinition,
      ),
      /** Returns a list of resource targets, optionally filtered by resource provider or target type. Use the pagination token to retrieve additional results. This call returns one page. Use listResourceTargetsPages to read subsequent pages. */
      listResourceTargets: bindOperation(
        listResourceTargetsOperationDefinition,
      ),
      /** Returns the tags associated with the specified resource. */
      listTags: bindOperation(listTagsOperation()),
      /** Configures per-appliance daily auto-upgrade settings. When `EnableAutoUpgrade` is true, `StartHourUtc` and `EndHourUtc` are required and define the daily UTC window during which the appliance may be upgraded automatically. The upgrade fires once daily at a random time within the configured window. Validation rules: - If EnableAutoUpgrade=true, StartHourUtc and EndHourUtc MUST both be provided. - If EnableAutoUpgrade=false, StartHourUtc and EndHourUtc are ignored. - Wrap-around is supported (e.g., StartHourUtc=22, EndHourUtc=4 means 10pm-4am UTC). - Window must be ≥1 hour (StartHourUtc != EndHourUtc). Success means AWS accepted the request. */
      putAgentUpgradeSettings: bindOperation(
        putAgentUpgradeSettingsOperation(),
      ),
      /** Starts an agent upgrade for the specified resource provider. Returns the date and time that the upgrade started. */
      startResourceProviderAgentUpgrade: bindOperation(
        startResourceProviderAgentUpgradeOperation(),
      ),
      /** Starts migration of the specified resource provider to another appliance. Returns the date and time that migration started. */
      startResourceProviderMigration: bindOperation(
        startResourceProviderMigrationOperation(),
      ),
      /** Starts synchronization of the resource targets for the specified resource provider. Returns the date and time that synchronization started. */
      startResourceProviderSync: bindOperation(
        startResourceProviderSyncOperation(),
      ),
      /** Adds or updates tags on the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the name, configuration, or operation mode of the specified appliance. */
      updateAppliance: bindOperation(updateApplianceOperation()),
      /** Updates the configuration of the specified resource provider. Success means AWS accepted the request. */
      updateResourceProvider: bindOperation(updateResourceProviderOperation()),
      /** Updates the name or backup configuration of the specified resource target. Success means AWS accepted the request. */
      updateResourceTarget: bindOperation(updateResourceTargetOperation()),
      /** Verifies the specified nodes, which must have a status of `PENDING_VERIFICATION`, so that they can be added to the appliance. Returns the updated management status of each node. */
      verifyNodes: bindOperation(verifyNodesOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppliancesPages: bindOperationPages(
        listAppliancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDisksPages: bindOperationPages(listDisksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNodesPages: bindOperationPages(listNodesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceProvidersPages: bindOperationPages(
        listResourceProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceTargetsPages: bindOperationPages(
        listResourceTargetsOperationDefinition,
      ),
    };
  },
);
