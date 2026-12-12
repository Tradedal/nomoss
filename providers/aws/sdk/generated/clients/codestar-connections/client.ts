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
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConditionalCheckFailedException as Schemas_ConditionalCheckFailedException,
  ConflictException as Schemas_ConflictException,
  CreateConnectionInput as Schemas_CreateConnectionInput,
  CreateConnectionOutput as Schemas_CreateConnectionOutput,
  CreateHostInput as Schemas_CreateHostInput,
  CreateHostOutput as Schemas_CreateHostOutput,
  CreateRepositoryLinkInput as Schemas_CreateRepositoryLinkInput,
  CreateRepositoryLinkOutput as Schemas_CreateRepositoryLinkOutput,
  CreateSyncConfigurationInput as Schemas_CreateSyncConfigurationInput,
  CreateSyncConfigurationOutput as Schemas_CreateSyncConfigurationOutput,
  DeleteConnectionInput as Schemas_DeleteConnectionInput,
  DeleteHostInput as Schemas_DeleteHostInput,
  DeleteRepositoryLinkInput as Schemas_DeleteRepositoryLinkInput,
  DeleteSyncConfigurationInput as Schemas_DeleteSyncConfigurationInput,
  GetConnectionInput as Schemas_GetConnectionInput,
  GetConnectionOutput as Schemas_GetConnectionOutput,
  GetHostInput as Schemas_GetHostInput,
  GetHostOutput as Schemas_GetHostOutput,
  GetRepositoryLinkInput as Schemas_GetRepositoryLinkInput,
  GetRepositoryLinkOutput as Schemas_GetRepositoryLinkOutput,
  GetRepositorySyncStatusInput as Schemas_GetRepositorySyncStatusInput,
  GetRepositorySyncStatusOutput as Schemas_GetRepositorySyncStatusOutput,
  GetResourceSyncStatusInput as Schemas_GetResourceSyncStatusInput,
  GetResourceSyncStatusOutput as Schemas_GetResourceSyncStatusOutput,
  GetSyncBlockerSummaryInput as Schemas_GetSyncBlockerSummaryInput,
  GetSyncBlockerSummaryOutput as Schemas_GetSyncBlockerSummaryOutput,
  GetSyncConfigurationInput as Schemas_GetSyncConfigurationInput,
  GetSyncConfigurationOutput as Schemas_GetSyncConfigurationOutput,
  InternalServerException as Schemas_InternalServerException,
  InvalidInputException as Schemas_InvalidInputException,
  LimitExceededException as Schemas_LimitExceededException,
  ListConnectionsInput as Schemas_ListConnectionsInput,
  ListConnectionsOutput as Schemas_ListConnectionsOutput,
  ListHostsInput as Schemas_ListHostsInput,
  ListHostsOutput as Schemas_ListHostsOutput,
  ListRepositoryLinksInput as Schemas_ListRepositoryLinksInput,
  ListRepositoryLinksOutput as Schemas_ListRepositoryLinksOutput,
  ListRepositorySyncDefinitionsInput as Schemas_ListRepositorySyncDefinitionsInput,
  ListRepositorySyncDefinitionsOutput as Schemas_ListRepositorySyncDefinitionsOutput,
  ListSyncConfigurationsInput as Schemas_ListSyncConfigurationsInput,
  ListSyncConfigurationsOutput as Schemas_ListSyncConfigurationsOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceUnavailableException as Schemas_ResourceUnavailableException,
  RetryLatestCommitFailedException as Schemas_RetryLatestCommitFailedException,
  SyncBlockerDoesNotExistException as Schemas_SyncBlockerDoesNotExistException,
  SyncConfigurationStillExistsException as Schemas_SyncConfigurationStillExistsException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UnsupportedProviderTypeException as Schemas_UnsupportedProviderTypeException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateHostInput as Schemas_UpdateHostInput,
  UpdateOutOfSyncException as Schemas_UpdateOutOfSyncException,
  UpdateRepositoryLinkInput as Schemas_UpdateRepositoryLinkInput,
  UpdateRepositoryLinkOutput as Schemas_UpdateRepositoryLinkOutput,
  UpdateSyncBlockerInput as Schemas_UpdateSyncBlockerInput,
  UpdateSyncBlockerOutput as Schemas_UpdateSyncBlockerOutput,
  UpdateSyncConfigurationInput as Schemas_UpdateSyncConfigurationInput,
  UpdateSyncConfigurationOutput as Schemas_UpdateSyncConfigurationOutput,
} from "./schemas.js";

export const codeStarConnectionsService: AwsServiceDefinition = {
  service: "com.amazonaws.codestarconnections#CodeStar_connections_20191201",
  version: "2019-12-01",
  protocol: "awsJson1_0",
  signingName: "codestar-connections",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-connections.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-connections.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-connections.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-connections.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-connections.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-connections.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-connections-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-connections-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-connections-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-connections-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-connections-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-connections-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-connections.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-connections.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-connections.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-connections.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-connections.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-connections.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codestar-connections-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codestar-connections-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codestar-connections-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codestar-connections-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codestar-connections-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codestar-connections-fips.{region}.api.amazonwebservices.eu",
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

const codeStarConnectionsErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas_ResourceUnavailableException,
};

const codeStarConnectionsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const codeStarConnectionsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const codeStarConnectionsErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const codeStarConnectionsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const codeStarConnectionsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const codeStarConnectionsErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const codeStarConnectionsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const codeStarConnectionsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const codeStarConnectionsErrorUnsupportedProviderTypeException = {
  name: "UnsupportedProviderTypeException",
  retryable: null,
  schema: Schemas_UnsupportedProviderTypeException,
};

const codeStarConnectionsErrorSyncConfigurationStillExistsException = {
  name: "SyncConfigurationStillExistsException",
  retryable: null,
  schema: Schemas_SyncConfigurationStillExistsException,
};

const codeStarConnectionsErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const codeStarConnectionsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const codeStarConnectionsErrorConditionalCheckFailedException = {
  name: "ConditionalCheckFailedException",
  retryable: null,
  schema: Schemas_ConditionalCheckFailedException,
};

const codeStarConnectionsErrorUpdateOutOfSyncException = {
  name: "UpdateOutOfSyncException",
  retryable: null,
  schema: Schemas_UpdateOutOfSyncException,
};

const codeStarConnectionsErrorSyncBlockerDoesNotExistException = {
  name: "SyncBlockerDoesNotExistException",
  retryable: null,
  schema: Schemas_SyncBlockerDoesNotExistException,
};

const codeStarConnectionsErrorRetryLatestCommitFailedException = {
  name: "RetryLatestCommitFailedException",
  retryable: null,
  schema: Schemas_RetryLatestCommitFailedException,
};

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.CreateConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateConnectionInput,
    output: Schemas_CreateConnectionOutput,
    errors: [
      codeStarConnectionsErrorResourceUnavailableException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorLimitExceededException,
    ],
  }) as const;

const createHostOperation = () =>
  ({
    name: "CreateHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.CreateHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateHostInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateHostInput,
    output: Schemas_CreateHostOutput,
    errors: [codeStarConnectionsErrorLimitExceededException],
  }) as const;

const createRepositoryLinkOperation = () =>
  ({
    name: "CreateRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.CreateRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateRepositoryLinkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRepositoryLinkInput,
    output: Schemas_CreateRepositoryLinkOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorResourceAlreadyExistsException,
      codeStarConnectionsErrorLimitExceededException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const createSyncConfigurationOperation = () =>
  ({
    name: "CreateSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.CreateSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateSyncConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateSyncConfigurationInput,
    output: Schemas_CreateSyncConfigurationOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorResourceAlreadyExistsException,
      codeStarConnectionsErrorLimitExceededException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.DeleteConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteConnectionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [codeStarConnectionsErrorResourceNotFoundException],
  }) as const;

const deleteHostOperation = () =>
  ({
    name: "DeleteHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.DeleteHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteHostInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteHostInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeStarConnectionsErrorResourceUnavailableException,
      codeStarConnectionsErrorResourceNotFoundException,
    ],
  }) as const;

const deleteRepositoryLinkOperation = () =>
  ({
    name: "DeleteRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.DeleteRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRepositoryLinkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryLinkInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorUnsupportedProviderTypeException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorSyncConfigurationStillExistsException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const deleteSyncConfigurationOperation = () =>
  ({
    name: "DeleteSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.DeleteSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteSyncConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteSyncConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorLimitExceededException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetConnectionInput,
    output: Schemas_GetConnectionOutput,
    errors: [
      codeStarConnectionsErrorResourceUnavailableException,
      codeStarConnectionsErrorResourceNotFoundException,
    ],
  }) as const;

const getHostOperation = () =>
  ({
    name: "GetHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetHostInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetHostInput,
    output: Schemas_GetHostOutput,
    errors: [
      codeStarConnectionsErrorResourceUnavailableException,
      codeStarConnectionsErrorResourceNotFoundException,
    ],
  }) as const;

const getRepositoryLinkOperation = () =>
  ({
    name: "GetRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRepositoryLinkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRepositoryLinkInput,
    output: Schemas_GetRepositoryLinkOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const getRepositorySyncStatusOperation = () =>
  ({
    name: "GetRepositorySyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetRepositorySyncStatus",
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
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const getResourceSyncStatusOperation = () =>
  ({
    name: "GetResourceSyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetResourceSyncStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetResourceSyncStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourceSyncStatusInput,
    output: Schemas_GetResourceSyncStatusOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const getSyncBlockerSummaryOperation = () =>
  ({
    name: "GetSyncBlockerSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetSyncBlockerSummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetSyncBlockerSummaryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSyncBlockerSummaryInput,
    output: Schemas_GetSyncBlockerSummaryOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const getSyncConfigurationOperation = () =>
  ({
    name: "GetSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.GetSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetSyncConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSyncConfigurationInput,
    output: Schemas_GetSyncConfigurationOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.ListConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListConnectionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListConnectionsInput,
    output: Schemas_ListConnectionsOutput,
    errors: [codeStarConnectionsErrorResourceNotFoundException],
  }) as const;

const listHostsOperation = () =>
  ({
    name: "ListHosts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.ListHosts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListHostsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListHostsInput,
    output: Schemas_ListHostsOutput,
    errors: [],
  }) as const;

const listRepositoryLinksOperation = () =>
  ({
    name: "ListRepositoryLinks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.ListRepositoryLinks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRepositoryLinksInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRepositoryLinksInput,
    output: Schemas_ListRepositoryLinksOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const listRepositorySyncDefinitionsOperation = () =>
  ({
    name: "ListRepositorySyncDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeStar_connections_20191201.ListRepositorySyncDefinitions",
      "content-type": "application/x-amz-json-1.0",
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
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const listSyncConfigurationsOperation = () =>
  ({
    name: "ListSyncConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.ListSyncConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSyncConfigurationsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSyncConfigurationsInput,
    output: Schemas_ListSyncConfigurationsOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.ListTagsForResource",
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
    errors: [codeStarConnectionsErrorResourceNotFoundException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.TagResource",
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
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorLimitExceededException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.UntagResource",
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
    errors: [codeStarConnectionsErrorResourceNotFoundException],
  }) as const;

const updateHostOperation = () =>
  ({
    name: "UpdateHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.UpdateHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateHostInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateHostInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeStarConnectionsErrorResourceUnavailableException,
      codeStarConnectionsErrorUnsupportedOperationException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorConflictException,
    ],
  }) as const;

const updateRepositoryLinkOperation = () =>
  ({
    name: "UpdateRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.UpdateRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRepositoryLinkInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRepositoryLinkInput,
    output: Schemas_UpdateRepositoryLinkOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorConditionalCheckFailedException,
      codeStarConnectionsErrorUpdateOutOfSyncException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

const updateSyncBlockerOperation = () =>
  ({
    name: "UpdateSyncBlocker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.UpdateSyncBlocker",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateSyncBlockerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSyncBlockerInput,
    output: Schemas_UpdateSyncBlockerOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorSyncBlockerDoesNotExistException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
      codeStarConnectionsErrorRetryLatestCommitFailedException,
    ],
  }) as const;

const updateSyncConfigurationOperation = () =>
  ({
    name: "UpdateSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeStar_connections_20191201.UpdateSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateSyncConfigurationInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSyncConfigurationInput,
    output: Schemas_UpdateSyncConfigurationOutput,
    errors: [
      codeStarConnectionsErrorInvalidInputException,
      codeStarConnectionsErrorAccessDeniedException,
      codeStarConnectionsErrorResourceNotFoundException,
      codeStarConnectionsErrorConcurrentModificationException,
      codeStarConnectionsErrorUpdateOutOfSyncException,
      codeStarConnectionsErrorThrottlingException,
      codeStarConnectionsErrorInternalServerException,
    ],
  }) as const;

/** Creates a connection that can then be given to other Amazon Web Services services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console. */
export const makeCreateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(createConnectionOperation()),
  );

/** Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider. */
export const makeCreateHost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(createHostOperation()),
  );

/** Creates a link to a specified external Git repository. A repository link allows Git sync to monitor and sync changes to files in a specified Git repository. */
export const makeCreateRepositoryLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      createRepositoryLinkOperation(),
    ),
  );

/** Creates a sync configuration which allows Amazon Web Services to sync content from a Git repository to update a specified Amazon Web Services resource. Parameters for the sync configuration are determined by the sync type. */
export const makeCreateSyncConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      createSyncConfigurationOperation(),
    ),
  );

/** The connection to be deleted. Success means AWS accepted the request. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(deleteConnectionOperation()),
  );

/** The host to be deleted. Before you delete a host, all connections associated to the host must be deleted. Success means AWS accepted the request. */
export const makeDeleteHost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(deleteHostOperation()),
  );

/** Deletes the association between your connection and a specified external Git repository. Success means AWS accepted the request. */
export const makeDeleteRepositoryLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      deleteRepositoryLinkOperation(),
    ),
  );

/** Deletes the sync configuration for a specified repository and connection. Success means AWS accepted the request. */
export const makeDeleteSyncConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      deleteSyncConfigurationOperation(),
    ),
  );

/** Returns the connection ARN and details such as status, owner, and provider type. */
export const makeGetConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(getConnectionOperation()),
  );

/** Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration. */
export const makeGetHost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(getHostOperation()),
  );

/** Returns details about a repository link. A repository link allows Git sync to monitor and sync changes from files in a specified Git repository. */
export const makeGetRepositoryLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(getRepositoryLinkOperation()),
  );

/** Returns details about the sync status for a repository. A repository sync uses Git sync to push and pull changes from your remote repository. */
export const makeGetRepositorySyncStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      getRepositorySyncStatusOperation(),
    ),
  );

/** Returns the status of the sync with the Git repository for a specific Amazon Web Services resource. */
export const makeGetResourceSyncStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      getResourceSyncStatusOperation(),
    ),
  );

/** Returns a list of the most recent sync blockers. */
export const makeGetSyncBlockerSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      getSyncBlockerSummaryOperation(),
    ),
  );

/** Returns details about a sync configuration, including the sync type and resource name. A sync configuration allows the configuration to sync (push and pull) changes from the remote repository for a specified branch in a Git repository. */
export const makeGetSyncConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      getSyncConfigurationOperation(),
    ),
  );

/** Lists the connections associated with your account. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(listConnectionsOperation()),
  );

/** Lists the hosts associated with your account. This call returns one page. Use listHostsPages to read subsequent pages. */
export const makeListHosts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(listHostsOperation()),
  );

/** Lists the repository links created for connections in your account. This call returns one page. Use listRepositoryLinksPages to read subsequent pages. */
export const makeListRepositoryLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      listRepositoryLinksOperation(),
    ),
  );

/** Lists the repository sync definitions for repository links in your account. */
export const makeListRepositorySyncDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      listRepositorySyncDefinitionsOperation(),
    ),
  );

/** Returns a list of sync configurations for a specified repository. This call returns one page. Use listSyncConfigurationsPages to read subsequent pages. */
export const makeListSyncConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      listSyncConfigurationsOperation(),
    ),
  );

/** Gets the set of key-value pairs (metadata) that are used to manage the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(untagResourceOperation()),
  );

/** Updates a specified host with the provided configurations. Success means AWS accepted the request. */
export const makeUpdateHost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(updateHostOperation()),
  );

/** Updates the association between your connection and a specified external Git repository. A repository link allows Git sync to monitor and sync changes to files in a specified Git repository. */
export const makeUpdateRepositoryLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      updateRepositoryLinkOperation(),
    ),
  );

/** Allows you to update the status of a sync blocker, resolving the blocker and allowing syncing to continue. */
export const makeUpdateSyncBlocker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(updateSyncBlockerOperation()),
  );

/** Updates the sync configuration for your connection and a specified external Git repository. */
export const makeUpdateSyncConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeStarConnectionsService)(
      updateSyncConfigurationOperation(),
    ),
  );

/** The makeCodeStarConnectionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeStarConnectionsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeStarConnectionsService);
    const bindOperationPages = aws.bindOperationPages(
      codeStarConnectionsService,
    );
    const listConnectionsOperationDefinition = listConnectionsOperation();
    const listHostsOperationDefinition = listHostsOperation();
    const listRepositoryLinksOperationDefinition =
      listRepositoryLinksOperation();
    const listSyncConfigurationsOperationDefinition =
      listSyncConfigurationsOperation();
    return {
      /** Creates a connection that can then be given to other Amazon Web Services services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider. */
      createHost: bindOperation(createHostOperation()),
      /** Creates a link to a specified external Git repository. A repository link allows Git sync to monitor and sync changes to files in a specified Git repository. */
      createRepositoryLink: bindOperation(createRepositoryLinkOperation()),
      /** Creates a sync configuration which allows Amazon Web Services to sync content from a Git repository to update a specified Amazon Web Services resource. Parameters for the sync configuration are determined by the sync type. */
      createSyncConfiguration: bindOperation(
        createSyncConfigurationOperation(),
      ),
      /** The connection to be deleted. Success means AWS accepted the request. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** The host to be deleted. Before you delete a host, all connections associated to the host must be deleted. Success means AWS accepted the request. */
      deleteHost: bindOperation(deleteHostOperation()),
      /** Deletes the association between your connection and a specified external Git repository. Success means AWS accepted the request. */
      deleteRepositoryLink: bindOperation(deleteRepositoryLinkOperation()),
      /** Deletes the sync configuration for a specified repository and connection. Success means AWS accepted the request. */
      deleteSyncConfiguration: bindOperation(
        deleteSyncConfigurationOperation(),
      ),
      /** Returns the connection ARN and details such as status, owner, and provider type. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration. */
      getHost: bindOperation(getHostOperation()),
      /** Returns details about a repository link. A repository link allows Git sync to monitor and sync changes from files in a specified Git repository. */
      getRepositoryLink: bindOperation(getRepositoryLinkOperation()),
      /** Returns details about the sync status for a repository. A repository sync uses Git sync to push and pull changes from your remote repository. */
      getRepositorySyncStatus: bindOperation(
        getRepositorySyncStatusOperation(),
      ),
      /** Returns the status of the sync with the Git repository for a specific Amazon Web Services resource. */
      getResourceSyncStatus: bindOperation(getResourceSyncStatusOperation()),
      /** Returns a list of the most recent sync blockers. */
      getSyncBlockerSummary: bindOperation(getSyncBlockerSummaryOperation()),
      /** Returns details about a sync configuration, including the sync type and resource name. A sync configuration allows the configuration to sync (push and pull) changes from the remote repository for a specified branch in a Git repository. */
      getSyncConfiguration: bindOperation(getSyncConfigurationOperation()),
      /** Lists the connections associated with your account. This call returns one page. Use listConnectionsPages to read subsequent pages. */
      listConnections: bindOperation(listConnectionsOperationDefinition),
      /** Lists the hosts associated with your account. This call returns one page. Use listHostsPages to read subsequent pages. */
      listHosts: bindOperation(listHostsOperationDefinition),
      /** Lists the repository links created for connections in your account. This call returns one page. Use listRepositoryLinksPages to read subsequent pages. */
      listRepositoryLinks: bindOperation(
        listRepositoryLinksOperationDefinition,
      ),
      /** Lists the repository sync definitions for repository links in your account. */
      listRepositorySyncDefinitions: bindOperation(
        listRepositorySyncDefinitionsOperation(),
      ),
      /** Returns a list of sync configurations for a specified repository. This call returns one page. Use listSyncConfigurationsPages to read subsequent pages. */
      listSyncConfigurations: bindOperation(
        listSyncConfigurationsOperationDefinition,
      ),
      /** Gets the set of key-value pairs (metadata) that are used to manage the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a specified host with the provided configurations. Success means AWS accepted the request. */
      updateHost: bindOperation(updateHostOperation()),
      /** Updates the association between your connection and a specified external Git repository. A repository link allows Git sync to monitor and sync changes to files in a specified Git repository. */
      updateRepositoryLink: bindOperation(updateRepositoryLinkOperation()),
      /** Allows you to update the status of a sync blocker, resolving the blocker and allowing syncing to continue. */
      updateSyncBlocker: bindOperation(updateSyncBlockerOperation()),
      /** Updates the sync configuration for your connection and a specified external Git repository. */
      updateSyncConfiguration: bindOperation(
        updateSyncConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionsPages: bindOperationPages(
        listConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHostsPages: bindOperationPages(listHostsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoryLinksPages: bindOperationPages(
        listRepositoryLinksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSyncConfigurationsPages: bindOperationPages(
        listSyncConfigurationsOperationDefinition,
      ),
    };
  },
);
