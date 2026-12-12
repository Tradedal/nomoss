import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchGetDiscoverableRegistryRecordRequest as Schemas_BatchGetDiscoverableRegistryRecordRequest,
  BatchGetDiscoverableRegistryRecordResponseContent as Schemas_BatchGetDiscoverableRegistryRecordResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDiscoverableRegistryRecordsRequest as Schemas_ListDiscoverableRegistryRecordsRequest,
  ListDiscoverableRegistryRecordsResponseContent as Schemas_ListDiscoverableRegistryRecordsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchDiscoverableRegistryRecordsRequest as Schemas_SearchDiscoverableRegistryRecordsRequest,
  SearchDiscoverableRegistryRecordsResponseContent as Schemas_SearchDiscoverableRegistryRecordsResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const agentRegistryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const agentRegistryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const agentRegistryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const agentRegistryErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const agentRegistryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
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
      payload: Schemas_BatchGetDiscoverableRegistryRecordRequest.mapFields(
        FxStruct_pick(["entries"]),
      ),
    },
    input: Schemas_BatchGetDiscoverableRegistryRecordRequest,
    output: Schemas_BatchGetDiscoverableRegistryRecordResponseContent,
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
      params: Schemas_ListDiscoverableRegistryRecordsRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      payload: Schemas_ListDiscoverableRegistryRecordsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListDiscoverableRegistryRecordsRequest,
    output: Schemas_ListDiscoverableRegistryRecordsResponseContent,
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
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchDiscoverableRegistryRecordsRequest.mapFields(
        FxStruct_pick(["maxResults", "searchQuery", "registryIds", "filters"]),
      ),
    },
    input: Schemas_SearchDiscoverableRegistryRecordsRequest,
    output: Schemas_SearchDiscoverableRegistryRecordsResponseContent,
    errors: [
      agentRegistryErrorAccessDeniedException,
      agentRegistryErrorInternalServerException,
      agentRegistryErrorResourceNotFoundException,
      agentRegistryErrorThrottlingException,
      agentRegistryErrorUnauthorizedException,
      agentRegistryErrorValidationException,
    ],
  }) as const;

/** Retrieves multiple discoverable registry records by ID from a single registry. Records that cannot be retrieved are reported individually in the errors list rather than failing the entire request. */
export const makeBatchGetDiscoverableRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryService)(
      batchGetDiscoverableRegistryRecordOperation(),
    ),
  );

/** Lists the discoverable registry records in a registry. You can optionally filter and paginate the results. This call returns one page. Use listDiscoverableRegistryRecordsPages to read subsequent pages. */
export const makeListDiscoverableRegistryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryService)(
      listDiscoverableRegistryRecordsOperation(),
    ),
  );

/** Searches the discoverable registry records in a registry using a natural language query. Returns metadata for the matching records ordered by relevance. */
export const makeSearchDiscoverableRegistryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryService)(
      searchDiscoverableRegistryRecordsOperation(),
    ),
  );

/** The makeAgentRegistryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAgentRegistryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(agentRegistryService);
    const bindOperationPages = aws.bindOperationPages(agentRegistryService);
    const listDiscoverableRegistryRecordsOperationDefinition =
      listDiscoverableRegistryRecordsOperation();
    return {
      /** Retrieves multiple discoverable registry records by ID from a single registry. Records that cannot be retrieved are reported individually in the errors list rather than failing the entire request. */
      batchGetDiscoverableRegistryRecord: bindOperation(
        batchGetDiscoverableRegistryRecordOperation(),
      ),
      /** Lists the discoverable registry records in a registry. You can optionally filter and paginate the results. This call returns one page. Use listDiscoverableRegistryRecordsPages to read subsequent pages. */
      listDiscoverableRegistryRecords: bindOperation(
        listDiscoverableRegistryRecordsOperationDefinition,
      ),
      /** Searches the discoverable registry records in a registry using a natural language query. Returns metadata for the matching records ordered by relevance. */
      searchDiscoverableRegistryRecords: bindOperation(
        searchDiscoverableRegistryRecordsOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDiscoverableRegistryRecordsPages: bindOperationPages(
        listDiscoverableRegistryRecordsOperationDefinition,
      ),
    };
  },
);
