import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchGetDiscoverableRegistryRecordRequest,
  BatchGetDiscoverableRegistryRecordResponseContent,
  InternalServerException,
  ListDiscoverableRegistryRecordsRequest,
  ListDiscoverableRegistryRecordsResponseContent,
  ResourceNotFoundException,
  SearchDiscoverableRegistryRecordsRequest,
  SearchDiscoverableRegistryRecordsResponseContent,
  ThrottlingException,
  UnauthorizedException,
  ValidationException,
} from "./schemas.js";

export const agentRegistryService: AwsServiceDefinition = {
  service: "com.amazonaws.agentregistry#AgentRegistry",
  version: "2025-12-01",
  protocol: "restJson1",
  signingName: "agent-registry",
  routes: {
    standard: [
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
        url: "https://agent-registry.{region}.api.aws",
      },
    ],
    fips: [],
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

const agentRegistryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const agentRegistryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const agentRegistryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const agentRegistryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const agentRegistryErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const agentRegistryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const batchGetDiscoverableRegistryRecordOperation = () =>
  ({
    name: "BatchGetDiscoverableRegistryRecord",
    method: "POST",
    path: "/discoverable-records-batch",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetDiscoverableRegistryRecordRequest.mapFields(
        pick(["entries"]),
      ),
    },
    input: BatchGetDiscoverableRegistryRecordRequest,
    output: BatchGetDiscoverableRegistryRecordResponseContent,
    errors: [
      agentRegistryErrorAccessDeniedException,
      agentRegistryErrorInternalServerException,
      agentRegistryErrorResourceNotFoundException,
      agentRegistryErrorThrottlingException,
      agentRegistryErrorUnauthorizedException,
      agentRegistryErrorValidationException,
    ],
  }) as const;

const listDiscoverableRegistryRecordsOperation = () =>
  ({
    name: "ListDiscoverableRegistryRecords",
    method: "POST",
    path: "/registries/:registryId/discoverable-records-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDiscoverableRegistryRecordsRequest.mapFields(
        pick(["registryId"]),
      ),
      payload: ListDiscoverableRegistryRecordsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListDiscoverableRegistryRecordsRequest,
    output: ListDiscoverableRegistryRecordsResponseContent,
    errors: [
      agentRegistryErrorAccessDeniedException,
      agentRegistryErrorInternalServerException,
      agentRegistryErrorResourceNotFoundException,
      agentRegistryErrorThrottlingException,
      agentRegistryErrorUnauthorizedException,
      agentRegistryErrorValidationException,
    ],
  }) as const;

const searchDiscoverableRegistryRecordsOperation = () =>
  ({
    name: "SearchDiscoverableRegistryRecords",
    method: "POST",
    path: "/discoverable-records-search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchDiscoverableRegistryRecordsRequest.mapFields(
        pick([
          "searchType",
          "maxResults",
          "nextToken",
          "searchQuery",
          "registryIds",
          "filters",
        ]),
      ),
    },
    input: SearchDiscoverableRegistryRecordsRequest,
    output: SearchDiscoverableRegistryRecordsResponseContent,
    errors: [
      agentRegistryErrorAccessDeniedException,
      agentRegistryErrorInternalServerException,
      agentRegistryErrorResourceNotFoundException,
      agentRegistryErrorThrottlingException,
      agentRegistryErrorUnauthorizedException,
      agentRegistryErrorValidationException,
    ],
  }) as const;

/** Retrieves multiple discoverable registry records by ID from a single registry. Records that cannot be retrieved are reported individually in the errors list rather than failing the entire request. For each skill record that has a skill package, the operation also returns artifact. It contains a short-lived download URL and a SHA-256 checksum for the package of the record's latest approved revision. If the registry can't create a download URL for a package, the whole request fails. */
export const makeBatchGetDiscoverableRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryService)(
      batchGetDiscoverableRegistryRecordOperation(),
    ),
  );

/** Lists the discoverable registry records in a registry. You can optionally filter and paginate the results. This call returns one page. Use listDiscoverableRegistryRecordsPages to read subsequent pages. */
export const makeListDiscoverableRegistryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryService)(
      listDiscoverableRegistryRecordsOperation(),
    ),
  );

/** Searches the discoverable registry records in a registry using a natural language query. Returns metadata for the matching records ordered by relevance. This call returns one page. Use searchDiscoverableRegistryRecordsPages to read subsequent pages. */
export const makeSearchDiscoverableRegistryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryService)(
      searchDiscoverableRegistryRecordsOperation(),
    ),
  );

/** The makeAgentRegistryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAgentRegistryClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(agentRegistryService);
  const bindOperationPages = aws.bindOperationPages(agentRegistryService);
  const listDiscoverableRegistryRecordsOperationDefinition =
    listDiscoverableRegistryRecordsOperation();
  const searchDiscoverableRegistryRecordsOperationDefinition =
    searchDiscoverableRegistryRecordsOperation();
  return {
    /** Retrieves multiple discoverable registry records by ID from a single registry. Records that cannot be retrieved are reported individually in the errors list rather than failing the entire request. For each skill record that has a skill package, the operation also returns artifact. It contains a short-lived download URL and a SHA-256 checksum for the package of the record's latest approved revision. If the registry can't create a download URL for a package, the whole request fails. */
    batchGetDiscoverableRegistryRecord: bindOperation(
      batchGetDiscoverableRegistryRecordOperation(),
    ),
    /** Lists the discoverable registry records in a registry. You can optionally filter and paginate the results. This call returns one page. Use listDiscoverableRegistryRecordsPages to read subsequent pages. */
    listDiscoverableRegistryRecords: bindOperation(
      listDiscoverableRegistryRecordsOperationDefinition,
    ),
    /** Searches the discoverable registry records in a registry using a natural language query. Returns metadata for the matching records ordered by relevance. This call returns one page. Use searchDiscoverableRegistryRecordsPages to read subsequent pages. */
    searchDiscoverableRegistryRecords: bindOperation(
      searchDiscoverableRegistryRecordsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDiscoverableRegistryRecordsPages: bindOperationPages(
      listDiscoverableRegistryRecordsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDiscoverableRegistryRecordsPages: bindOperationPages(
      searchDiscoverableRegistryRecordsOperationDefinition,
    ),
  };
});
