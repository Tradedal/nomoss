import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  ConcurrentModificationException,
  ConditionalCheckFailedException,
  ConflictException,
  CreateConnectionInput,
  CreateConnectionOutput,
  CreateHostInput,
  CreateHostOutput,
  CreateRepositoryLinkInput,
  CreateRepositoryLinkOutput,
  CreateSyncConfigurationInput,
  CreateSyncConfigurationOutput,
  DeleteConnectionInput,
  DeleteHostInput,
  DeleteRepositoryLinkInput,
  DeleteSyncConfigurationInput,
  GetConnectionInput,
  GetConnectionOutput,
  GetHostInput,
  GetHostOutput,
  GetRepositoryLinkInput,
  GetRepositoryLinkOutput,
  GetRepositorySyncStatusInput,
  GetRepositorySyncStatusOutput,
  GetResourceSyncStatusInput,
  GetResourceSyncStatusOutput,
  GetSyncBlockerSummaryInput,
  GetSyncBlockerSummaryOutput,
  GetSyncConfigurationInput,
  GetSyncConfigurationOutput,
  InternalServerException,
  InvalidInputException,
  LimitExceededException,
  ListConnectionsInput,
  ListConnectionsOutput,
  ListHostsInput,
  ListHostsOutput,
  ListRepositoryLinksInput,
  ListRepositoryLinksOutput,
  ListRepositorySyncDefinitionsInput,
  ListRepositorySyncDefinitionsOutput,
  ListSyncConfigurationsInput,
  ListSyncConfigurationsOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  ResourceUnavailableException,
  RetryLatestCommitFailedException,
  SyncBlockerDoesNotExistException,
  SyncConfigurationStillExistsException,
  TagResourceInput,
  ThrottlingException,
  UnsupportedOperationException,
  UnsupportedProviderTypeException,
  UntagResourceInput,
  UpdateHostInput,
  UpdateOutOfSyncException,
  UpdateRepositoryLinkInput,
  UpdateRepositoryLinkOutput,
  UpdateSyncBlockerInput,
  UpdateSyncBlockerOutput,
  UpdateSyncConfigurationInput,
  UpdateSyncConfigurationOutput,
} from "./schemas.js";

export const codeConnectionsService: AwsServiceDefinition = {
  service: "com.amazonaws.codeconnections#CodeConnections_20231201",
  version: "2023-12-01",
  protocol: "awsJson1_0",
  signingName: "codeconnections",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeconnections.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeconnections.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeconnections.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeconnections.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeconnections.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeconnections.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeconnections-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeconnections-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeconnections-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeconnections-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeconnections-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeconnections-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeconnections.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeconnections.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeconnections.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeconnections.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeconnections.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeconnections.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeconnections-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeconnections-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeconnections-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeconnections-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeconnections-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeconnections-fips.{region}.api.amazonwebservices.eu",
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

const codeConnectionsErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const codeConnectionsErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: ResourceUnavailableException,
};

const codeConnectionsErrorUnsupportedProviderTypeException = {
  name: "UnsupportedProviderTypeException",
  retryable: null,
  schema: UnsupportedProviderTypeException,
};

const codeConnectionsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const codeConnectionsErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const codeConnectionsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const codeConnectionsErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const codeConnectionsErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const codeConnectionsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const codeConnectionsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const codeConnectionsErrorSyncConfigurationStillExistsException = {
  name: "SyncConfigurationStillExistsException",
  retryable: null,
  schema: SyncConfigurationStillExistsException,
};

const codeConnectionsErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: UnsupportedOperationException,
};

const codeConnectionsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const codeConnectionsErrorConditionalCheckFailedException = {
  name: "ConditionalCheckFailedException",
  retryable: null,
  schema: ConditionalCheckFailedException,
};

const codeConnectionsErrorUpdateOutOfSyncException = {
  name: "UpdateOutOfSyncException",
  retryable: null,
  schema: UpdateOutOfSyncException,
};

const codeConnectionsErrorSyncBlockerDoesNotExistException = {
  name: "SyncBlockerDoesNotExistException",
  retryable: null,
  schema: SyncBlockerDoesNotExistException,
};

const codeConnectionsErrorRetryLatestCommitFailedException = {
  name: "RetryLatestCommitFailedException",
  retryable: null,
  schema: RetryLatestCommitFailedException,
};

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.CreateConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateConnectionInput,
    output: CreateConnectionOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorResourceUnavailableException,
      codeConnectionsErrorUnsupportedProviderTypeException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorLimitExceededException,
    ],
  }) as const;

const createHostOperation = () =>
  ({
    name: "CreateHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.CreateHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateHostInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateHostInput,
    output: CreateHostOutput,
    errors: [codeConnectionsErrorLimitExceededException],
  }) as const;

const createRepositoryLinkOperation = () =>
  ({
    name: "CreateRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.CreateRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateRepositoryLinkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRepositoryLinkInput,
    output: CreateRepositoryLinkOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorResourceAlreadyExistsException,
      codeConnectionsErrorLimitExceededException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const createSyncConfigurationOperation = () =>
  ({
    name: "CreateSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.CreateSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateSyncConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateSyncConfigurationInput,
    output: CreateSyncConfigurationOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorResourceAlreadyExistsException,
      codeConnectionsErrorLimitExceededException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.DeleteConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteConnectionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [codeConnectionsErrorResourceNotFoundException],
  }) as const;

const deleteHostOperation = () =>
  ({
    name: "DeleteHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.DeleteHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteHostInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteHostInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeConnectionsErrorResourceUnavailableException,
      codeConnectionsErrorResourceNotFoundException,
    ],
  }) as const;

const deleteRepositoryLinkOperation = () =>
  ({
    name: "DeleteRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.DeleteRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteRepositoryLinkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRepositoryLinkInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorUnsupportedProviderTypeException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorSyncConfigurationStillExistsException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const deleteSyncConfigurationOperation = () =>
  ({
    name: "DeleteSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.DeleteSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteSyncConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteSyncConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorLimitExceededException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetConnectionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetConnectionInput,
    output: GetConnectionOutput,
    errors: [
      codeConnectionsErrorResourceUnavailableException,
      codeConnectionsErrorResourceNotFoundException,
    ],
  }) as const;

const getHostOperation = () =>
  ({
    name: "GetHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetHostInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetHostInput,
    output: GetHostOutput,
    errors: [
      codeConnectionsErrorResourceUnavailableException,
      codeConnectionsErrorResourceNotFoundException,
    ],
  }) as const;

const getRepositoryLinkOperation = () =>
  ({
    name: "GetRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetRepositoryLinkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRepositoryLinkInput,
    output: GetRepositoryLinkOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const getRepositorySyncStatusOperation = () =>
  ({
    name: "GetRepositorySyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetRepositorySyncStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetRepositorySyncStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetRepositorySyncStatusInput,
    output: GetRepositorySyncStatusOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const getResourceSyncStatusOperation = () =>
  ({
    name: "GetResourceSyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetResourceSyncStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetResourceSyncStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourceSyncStatusInput,
    output: GetResourceSyncStatusOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const getSyncBlockerSummaryOperation = () =>
  ({
    name: "GetSyncBlockerSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetSyncBlockerSummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetSyncBlockerSummaryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetSyncBlockerSummaryInput,
    output: GetSyncBlockerSummaryOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const getSyncConfigurationOperation = () =>
  ({
    name: "GetSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.GetSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetSyncConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetSyncConfigurationInput,
    output: GetSyncConfigurationOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.ListConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConnectionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListConnectionsInput,
    output: ListConnectionsOutput,
    errors: [codeConnectionsErrorResourceNotFoundException],
  }) as const;

const listHostsOperation = () =>
  ({
    name: "ListHosts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.ListHosts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListHostsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListHostsInput,
    output: ListHostsOutput,
    errors: [],
  }) as const;

const listRepositoryLinksOperation = () =>
  ({
    name: "ListRepositoryLinks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.ListRepositoryLinks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListRepositoryLinksInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRepositoryLinksInput,
    output: ListRepositoryLinksOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const listRepositorySyncDefinitionsOperation = () =>
  ({
    name: "ListRepositorySyncDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.ListRepositorySyncDefinitions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListRepositorySyncDefinitionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRepositorySyncDefinitionsInput,
    output: ListRepositorySyncDefinitionsOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const listSyncConfigurationsOperation = () =>
  ({
    name: "ListSyncConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.ListSyncConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSyncConfigurationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListSyncConfigurationsInput,
    output: ListSyncConfigurationsOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
    errors: [codeConnectionsErrorResourceNotFoundException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorLimitExceededException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [codeConnectionsErrorResourceNotFoundException],
  }) as const;

const updateHostOperation = () =>
  ({
    name: "UpdateHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.UpdateHost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateHostInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateHostInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      codeConnectionsErrorResourceUnavailableException,
      codeConnectionsErrorUnsupportedOperationException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConflictException,
    ],
  }) as const;

const updateRepositoryLinkOperation = () =>
  ({
    name: "UpdateRepositoryLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.UpdateRepositoryLink",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateRepositoryLinkInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateRepositoryLinkInput,
    output: UpdateRepositoryLinkOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConditionalCheckFailedException,
      codeConnectionsErrorUpdateOutOfSyncException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

const updateSyncBlockerOperation = () =>
  ({
    name: "UpdateSyncBlocker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.UpdateSyncBlocker",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateSyncBlockerInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateSyncBlockerInput,
    output: UpdateSyncBlockerOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorSyncBlockerDoesNotExistException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
      codeConnectionsErrorRetryLatestCommitFailedException,
    ],
  }) as const;

const updateSyncConfigurationOperation = () =>
  ({
    name: "UpdateSyncConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeConnections_20231201.UpdateSyncConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateSyncConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateSyncConfigurationInput,
    output: UpdateSyncConfigurationOutput,
    errors: [
      codeConnectionsErrorInvalidInputException,
      codeConnectionsErrorAccessDeniedException,
      codeConnectionsErrorResourceNotFoundException,
      codeConnectionsErrorConcurrentModificationException,
      codeConnectionsErrorUpdateOutOfSyncException,
      codeConnectionsErrorThrottlingException,
      codeConnectionsErrorInternalServerException,
    ],
  }) as const;

/** Creates a connection that can then be given to other Amazon Web Services services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console. */
export const makeCreateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(createConnectionOperation()),
  );

/** Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider. */
export const makeCreateHost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(createHostOperation()),
  );

/** Creates a link to a specified external Git repository. A repository link allows Git sync to monitor and sync changes to files in a specified Git repository. */
export const makeCreateRepositoryLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(createRepositoryLinkOperation()),
  );

/** Creates a sync configuration which allows Amazon Web Services to sync content from a Git repository to update a specified Amazon Web Services resource. Parameters for the sync configuration are determined by the sync type. */
export const makeCreateSyncConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(
      createSyncConfigurationOperation(),
    ),
  );

/** The connection to be deleted. Success means AWS accepted the request. */
export const makeDeleteConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(deleteConnectionOperation()),
  );

/** The host to be deleted. Before you delete a host, all connections associated to the host must be deleted. Success means AWS accepted the request. */
export const makeDeleteHost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(deleteHostOperation()),
  );

/** Deletes the association between your connection and a specified external Git repository. Success means AWS accepted the request. */
export const makeDeleteRepositoryLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(deleteRepositoryLinkOperation()),
  );

/** Deletes the sync configuration for a specified repository and connection. Success means AWS accepted the request. */
export const makeDeleteSyncConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(
      deleteSyncConfigurationOperation(),
    ),
  );

/** Returns the connection ARN and details such as status, owner, and provider type. */
export const makeGetConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(getConnectionOperation()),
  );

/** Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration. */
export const makeGetHost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(getHostOperation()),
  );

/** Returns details about a repository link. A repository link allows Git sync to monitor and sync changes from files in a specified Git repository. */
export const makeGetRepositoryLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(getRepositoryLinkOperation()),
  );

/** Returns details about the sync status for a repository. A repository sync uses Git sync to push and pull changes from your remote repository. */
export const makeGetRepositorySyncStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(
      getRepositorySyncStatusOperation(),
    ),
  );

/** Returns the status of the sync with the Git repository for a specific Amazon Web Services resource. */
export const makeGetResourceSyncStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(getResourceSyncStatusOperation()),
  );

/** Returns a list of the most recent sync blockers. */
export const makeGetSyncBlockerSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(getSyncBlockerSummaryOperation()),
  );

/** Returns details about a sync configuration, including the sync type and resource name. A sync configuration allows the configuration to sync (push and pull) changes from the remote repository for a specified branch in a Git repository. */
export const makeGetSyncConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(getSyncConfigurationOperation()),
  );

/** Lists the connections associated with your account. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(listConnectionsOperation()),
  );

/** Lists the hosts associated with your account. This call returns one page. Use listHostsPages to read subsequent pages. */
export const makeListHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(listHostsOperation()),
  );

/** Lists the repository links created for connections in your account. This call returns one page. Use listRepositoryLinksPages to read subsequent pages. */
export const makeListRepositoryLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(listRepositoryLinksOperation()),
  );

/** Lists the repository sync definitions for repository links in your account. */
export const makeListRepositorySyncDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(
      listRepositorySyncDefinitionsOperation(),
    ),
  );

/** Returns a list of sync configurations for a specified repository. This call returns one page. Use listSyncConfigurationsPages to read subsequent pages. */
export const makeListSyncConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(
      listSyncConfigurationsOperation(),
    ),
  );

/** Gets the set of key-value pairs (metadata) that are used to manage the resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(listTagsForResourceOperation()),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(untagResourceOperation()),
  );

/** Updates a specified host with the provided configurations. Success means AWS accepted the request. */
export const makeUpdateHost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(updateHostOperation()),
  );

/** Updates the association between your connection and a specified external Git repository. A repository link allows Git sync to monitor and sync changes to files in a specified Git repository. */
export const makeUpdateRepositoryLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(updateRepositoryLinkOperation()),
  );

/** Allows you to update the status of a sync blocker, resolving the blocker and allowing syncing to continue. */
export const makeUpdateSyncBlocker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(updateSyncBlockerOperation()),
  );

/** Updates the sync configuration for your connection and a specified external Git repository. */
export const makeUpdateSyncConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeConnectionsService)(
      updateSyncConfigurationOperation(),
    ),
  );

/** The makeCodeConnectionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeConnectionsClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeConnectionsService);
    const bindOperationPages = aws.bindOperationPages(codeConnectionsService);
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
