import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  GetSearchJobInput as Schemas_GetSearchJobInput,
  GetSearchJobResponseContent as Schemas_GetSearchJobResponseContent,
  GetSearchResultExportJobInput as Schemas_GetSearchResultExportJobInput,
  GetSearchResultExportJobResponseContent as Schemas_GetSearchResultExportJobResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListSearchJobBackupsInput as Schemas_ListSearchJobBackupsInput,
  ListSearchJobBackupsResponseContent as Schemas_ListSearchJobBackupsResponseContent,
  ListSearchJobResultsInput as Schemas_ListSearchJobResultsInput,
  ListSearchJobResultsResponseContent as Schemas_ListSearchJobResultsResponseContent,
  ListSearchJobsInput as Schemas_ListSearchJobsInput,
  ListSearchJobsResponseContent as Schemas_ListSearchJobsResponseContent,
  ListSearchResultExportJobsInput as Schemas_ListSearchResultExportJobsInput,
  ListSearchResultExportJobsResponseContent as Schemas_ListSearchResultExportJobsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartSearchJobInput as Schemas_StartSearchJobInput,
  StartSearchJobResponseContent as Schemas_StartSearchJobResponseContent,
  StartSearchResultExportJobInput as Schemas_StartSearchResultExportJobInput,
  StartSearchResultExportJobResponseContent as Schemas_StartSearchResultExportJobResponseContent,
  StopSearchJobInput as Schemas_StopSearchJobInput,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const backupSearchService: AwsServiceDefinition = {
  service: "com.amazonaws.backupsearch#CryoBackupSearchService",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "backup-search",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-search.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-search.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-search.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-search.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-search.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-search.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://backup-search-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://backup-search-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://backup-search-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://backup-search-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://backup-search-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://backup-search-fips.{region}.api.amazonwebservices.eu",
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

const backupSearchErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const backupSearchErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const backupSearchErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const backupSearchErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const backupSearchErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const backupSearchErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const backupSearchErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const getSearchJobOperation = () =>
  ({
    name: "GetSearchJob",
    method: "GET",
    path: "/search-jobs/:SearchJobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSearchJobInput.mapFields(
        FxStruct_pick(["SearchJobIdentifier"]),
      ),
    },
    input: Schemas_GetSearchJobInput,
    output: Schemas_GetSearchJobResponseContent,
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const getSearchResultExportJobOperation = () =>
  ({
    name: "GetSearchResultExportJob",
    method: "GET",
    path: "/export-search-jobs/:ExportJobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSearchResultExportJobInput.mapFields(
        FxStruct_pick(["ExportJobIdentifier"]),
      ),
    },
    input: Schemas_GetSearchResultExportJobInput,
    output: Schemas_GetSearchResultExportJobResponseContent,
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const listSearchJobBackupsOperation = () =>
  ({
    name: "ListSearchJobBackups",
    method: "GET",
    path: "/search-jobs/:SearchJobIdentifier/backups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSearchJobBackupsInput.mapFields(
        FxStruct_pick(["SearchJobIdentifier"]),
      ),
      query: Schemas_ListSearchJobBackupsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListSearchJobBackupsInput,
    output: Schemas_ListSearchJobBackupsResponseContent,
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const listSearchJobResultsOperation = () =>
  ({
    name: "ListSearchJobResults",
    method: "GET",
    path: "/search-jobs/:SearchJobIdentifier/search-results",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSearchJobResultsInput.mapFields(
        FxStruct_pick(["SearchJobIdentifier"]),
      ),
      query: Schemas_ListSearchJobResultsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListSearchJobResultsInput,
    output: Schemas_ListSearchJobResultsResponseContent,
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const listSearchJobsOperation = () =>
  ({
    name: "ListSearchJobs",
    method: "GET",
    path: "/search-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSearchJobsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ByStatus"]),
      ).pipe(
        FxSchema_encodeKeys({
          ByStatus: "Status",
        }),
      ),
    },
    input: Schemas_ListSearchJobsInput,
    output: Schemas_ListSearchJobsResponseContent,
    errors: [
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const listSearchResultExportJobsOperation = () =>
  ({
    name: "ListSearchResultExportJobs",
    method: "GET",
    path: "/export-search-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSearchResultExportJobsInput.mapFields(
        FxStruct_pick([
          "Status",
          "SearchJobIdentifier",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListSearchResultExportJobsInput,
    output: Schemas_ListSearchResultExportJobsResponseContent,
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorServiceQuotaExceededException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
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
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const startSearchJobOperation = () =>
  ({
    name: "StartSearchJob",
    method: "PUT",
    path: "/search-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartSearchJobInput.mapFields(
        FxStruct_pick([
          "EncryptionKeyArn",
          "SearchScope",
          "ClientToken",
          "Tags",
          "Name",
          "ItemFilters",
        ]),
      ),
    },
    input: Schemas_StartSearchJobInput,
    output: Schemas_StartSearchJobResponseContent,
    errors: [
      backupSearchErrorConflictException,
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorServiceQuotaExceededException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const startSearchResultExportJobOperation = () =>
  ({
    name: "StartSearchResultExportJob",
    method: "PUT",
    path: "/export-search-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartSearchResultExportJobInput.mapFields(
        FxStruct_pick([
          "SearchJobIdentifier",
          "ExportSpecification",
          "ClientToken",
          "Tags",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_StartSearchResultExportJobInput,
    output: Schemas_StartSearchResultExportJobResponseContent,
    errors: [
      backupSearchErrorConflictException,
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorServiceQuotaExceededException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const stopSearchJobOperation = () =>
  ({
    name: "StopSearchJob",
    method: "PUT",
    path: "/search-jobs/:SearchJobIdentifier/actions/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopSearchJobInput.mapFields(
        FxStruct_pick(["SearchJobIdentifier"]),
      ),
    },
    input: Schemas_StopSearchJobInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      backupSearchErrorConflictException,
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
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
    output: HttpApiSchema_Empty(200),
    errors: [
      backupSearchErrorResourceNotFoundException,
      backupSearchErrorAccessDeniedException,
      backupSearchErrorInternalServerException,
      backupSearchErrorThrottlingException,
      backupSearchErrorValidationException,
    ],
  }) as const;

/** This operation retrieves metadata of a search job, including its progress. */
export const makeGetSearchJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(getSearchJobOperation()),
  );

/** This operation retrieves the metadata of an export job. */
export const makeGetSearchResultExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(getSearchResultExportJobOperation()),
  );

/** This operation returns a list of all backups (recovery points) in a paginated format that were included in the search job. This call returns one page. Use listSearchJobBackupsPages to read subsequent pages. */
export const makeListSearchJobBackups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(listSearchJobBackupsOperation()),
  );

/** This operation returns a list of a specified search job. This call returns one page. Use listSearchJobResultsPages to read subsequent pages. */
export const makeListSearchJobResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(listSearchJobResultsOperation()),
  );

/** This operation returns a list of search jobs belonging to an account. This call returns one page. Use listSearchJobsPages to read subsequent pages. */
export const makeListSearchJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(listSearchJobsOperation()),
  );

/** This operation exports search results of a search job to a specified destination S3 bucket. This call returns one page. Use listSearchResultExportJobsPages to read subsequent pages. */
export const makeListSearchResultExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(
      listSearchResultExportJobsOperation(),
    ),
  );

/** This operation returns the tags for a resource type. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(listTagsForResourceOperation()),
  );

/** This operation creates a search job which returns recovery points filtered by SearchScope and items filtered by ItemFilters. */
export const makeStartSearchJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(startSearchJobOperation()),
  );

/** This operations starts a job to export the results of search job to a designated S3 bucket. */
export const makeStartSearchResultExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(
      startSearchResultExportJobOperation(),
    ),
  );

/** This operations ends a search job. Success means AWS accepted the request. */
export const makeStopSearchJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(stopSearchJobOperation()),
  );

/** This operation puts tags on the resource you indicate. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(tagResourceOperation()),
  );

/** This operation removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(backupSearchService)(untagResourceOperation()),
  );

/** The makeBackupSearchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBackupSearchClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(backupSearchService);
    const bindOperationPages = aws.bindOperationPages(backupSearchService);
    const listSearchJobBackupsOperationDefinition =
      listSearchJobBackupsOperation();
    const listSearchJobResultsOperationDefinition =
      listSearchJobResultsOperation();
    const listSearchJobsOperationDefinition = listSearchJobsOperation();
    const listSearchResultExportJobsOperationDefinition =
      listSearchResultExportJobsOperation();
    return {
      /** This operation retrieves metadata of a search job, including its progress. */
      getSearchJob: bindOperation(getSearchJobOperation()),
      /** This operation retrieves the metadata of an export job. */
      getSearchResultExportJob: bindOperation(
        getSearchResultExportJobOperation(),
      ),
      /** This operation returns a list of all backups (recovery points) in a paginated format that were included in the search job. This call returns one page. Use listSearchJobBackupsPages to read subsequent pages. */
      listSearchJobBackups: bindOperation(
        listSearchJobBackupsOperationDefinition,
      ),
      /** This operation returns a list of a specified search job. This call returns one page. Use listSearchJobResultsPages to read subsequent pages. */
      listSearchJobResults: bindOperation(
        listSearchJobResultsOperationDefinition,
      ),
      /** This operation returns a list of search jobs belonging to an account. This call returns one page. Use listSearchJobsPages to read subsequent pages. */
      listSearchJobs: bindOperation(listSearchJobsOperationDefinition),
      /** This operation exports search results of a search job to a specified destination S3 bucket. This call returns one page. Use listSearchResultExportJobsPages to read subsequent pages. */
      listSearchResultExportJobs: bindOperation(
        listSearchResultExportJobsOperationDefinition,
      ),
      /** This operation returns the tags for a resource type. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** This operation creates a search job which returns recovery points filtered by SearchScope and items filtered by ItemFilters. */
      startSearchJob: bindOperation(startSearchJobOperation()),
      /** This operations starts a job to export the results of search job to a designated S3 bucket. */
      startSearchResultExportJob: bindOperation(
        startSearchResultExportJobOperation(),
      ),
      /** This operations ends a search job. Success means AWS accepted the request. */
      stopSearchJob: bindOperation(stopSearchJobOperation()),
      /** This operation puts tags on the resource you indicate. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** This operation removes tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSearchJobBackupsPages: bindOperationPages(
        listSearchJobBackupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSearchJobResultsPages: bindOperationPages(
        listSearchJobResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSearchJobsPages: bindOperationPages(
        listSearchJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSearchResultExportJobsPages: bindOperationPages(
        listSearchResultExportJobsOperationDefinition,
      ),
    };
  },
);
