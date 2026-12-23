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
  BatchGetEventInput,
  BatchGetEventOutput,
  ConflictException,
  CreateEventInput,
  CreateEventOutput,
  CreateMemoryInput,
  CreateMemoryOutput,
  CreateSpaceRequest,
  CreateSpaceResponse,
  DeleteEventInput,
  DeleteEventOutput,
  DeleteMemoryInput,
  DeleteMemoryOutput,
  DeleteSpaceRequest,
  DeleteSpaceResponse,
  GetEventInput,
  GetEventOutput,
  GetMemoryInput,
  GetMemoryOutput,
  GetSpaceRequest,
  GetSpaceResponse,
  InternalServerException,
  ListEventsInput,
  ListEventsOutput,
  ListMemoriesInput,
  ListMemoriesOutput,
  ListSpacesRequest,
  ListSpacesResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ResourceNotFoundException,
  SearchEventsInput,
  SearchEventsOutput,
  SearchMemoriesInput,
  SearchMemoriesOutput,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateMemoryInput,
  UpdateMemoryOutput,
  UpdateSpaceRequest,
  UpdateSpaceResponse,
  ValidationException,
} from "./schemas.js";

export const openSearchMemoryService: AwsServiceDefinition = {
  service: "com.amazonaws.opensearchmemory#OpenSearchMemory",
  version: "2026-08-24",
  protocol: "awsJson1_0",
  signingName: "osm",
  routes: [
    {
      operations: [
        "BatchGetEvent",
        "CreateEvent",
        "CreateMemory",
        "DeleteEvent",
        "DeleteMemory",
        "GetEvent",
        "GetMemory",
        "ListEvents",
        "ListMemories",
        "SearchEvents",
        "SearchMemories",
        "UpdateMemory",
        "CreateSpace",
        "DeleteSpace",
        "GetSpace",
        "ListSpaces",
        "ListTagsForResource",
        "TagResource",
        "UntagResource",
        "UpdateSpace",
      ],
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
            url: "https://osm.{region}.api.aws",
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
    },
  ],
};

const openSearchMemoryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const openSearchMemoryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const openSearchMemoryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const openSearchMemoryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const openSearchMemoryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const openSearchMemoryErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const openSearchMemoryErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const batchGetEventOperation = () =>
  ({
    name: "BatchGetEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.BatchGetEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: BatchGetEventInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchGetEventInput,
    output: BatchGetEventOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const createEventOperation = () =>
  ({
    name: "CreateEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.CreateEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateEventInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEventInput,
    output: CreateEventOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorConflictException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const createMemoryOperation = () =>
  ({
    name: "CreateMemory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.CreateMemory",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateMemoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateMemoryInput,
    output: CreateMemoryOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorConflictException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const createSpaceOperation = () =>
  ({
    name: "CreateSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.CreateSpace",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateSpaceRequest,
    output: CreateSpaceResponse,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorServiceQuotaExceededException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorConflictException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const deleteEventOperation = () =>
  ({
    name: "DeleteEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.DeleteEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteEventInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteEventInput,
    output: DeleteEventOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const deleteMemoryOperation = () =>
  ({
    name: "DeleteMemory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.DeleteMemory",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteMemoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteMemoryInput,
    output: DeleteMemoryOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const deleteSpaceOperation = () =>
  ({
    name: "DeleteSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.DeleteSpace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteSpaceRequest,
    output: DeleteSpaceResponse,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorConflictException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const getEventOperation = () =>
  ({
    name: "GetEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.GetEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEventInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEventInput,
    output: GetEventOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const getMemoryOperation = () =>
  ({
    name: "GetMemory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.GetMemory",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetMemoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMemoryInput,
    output: GetMemoryOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const getSpaceOperation = () =>
  ({
    name: "GetSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.GetSpace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetSpaceRequest,
    output: GetSpaceResponse,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const listEventsOperation = () =>
  ({
    name: "ListEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.ListEvents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListEventsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEventsInput,
    output: ListEventsOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const listMemoriesOperation = () =>
  ({
    name: "ListMemories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.ListMemories",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListMemoriesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListMemoriesInput,
    output: ListMemoriesOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const listSpacesOperation = () =>
  ({
    name: "ListSpaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.ListSpaces",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListSpacesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListSpacesRequest,
    output: ListSpacesResponse,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.ListTagsForResource",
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
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const searchEventsOperation = () =>
  ({
    name: "SearchEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.SearchEvents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: SearchEventsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchEventsInput,
    output: SearchEventsOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const searchMemoriesOperation = () =>
  ({
    name: "SearchMemories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.SearchMemories",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: SearchMemoriesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchMemoriesInput,
    output: SearchMemoriesOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.TagResource",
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
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.UntagResource",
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
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const updateMemoryOperation = () =>
  ({
    name: "UpdateMemory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.UpdateMemory",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateMemoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateMemoryInput,
    output: UpdateMemoryOutput,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorConflictException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

const updateSpaceOperation = () =>
  ({
    name: "UpdateSpace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchMemory.UpdateSpace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateSpaceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateSpaceRequest,
    output: UpdateSpaceResponse,
    errors: [
      openSearchMemoryErrorValidationException,
      openSearchMemoryErrorServiceQuotaExceededException,
      openSearchMemoryErrorAccessDeniedException,
      openSearchMemoryErrorResourceNotFoundException,
      openSearchMemoryErrorConflictException,
      openSearchMemoryErrorThrottlingException,
      openSearchMemoryErrorInternalServerException,
    ],
  }) as const;

/** Gets up to 10 events by ID, each as GetEvent returns it, including its payload. */
export const makeBatchGetEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(batchGetEventOperation()),
  );

/** Submits an event (conversation turns, structured data, or a PDF document stored in Amazon S3) to a session in a space. */
export const makeCreateEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(createEventOperation()),
  );

/** Writes a memory that you have already formed, without extracting it from events. The service embeds the text as given and stores it as a memory of the named strategy. To have the service extract memories from conversation turns, use CreateEvent instead. */
export const makeCreateMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(createMemoryOperation()),
  );

/** Creates a space. A space is an AWS resource that stores the events you send and the memories extracted from them, and defines the memory strategies that extract those memories. */
export const makeCreateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(createSpaceOperation()),
  );

/** Deletes an event. Deletion can't be undone. The event stops appearing in SearchEvents results shortly after you delete it. Deleting an event that doesn't exist returns ResourceNotFoundException. */
export const makeDeleteEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(deleteEventOperation()),
  );

/** Deletes a memory, including its content and embedding. Deletion can't be undone. Searches stop returning the memory shortly after you delete it. */
export const makeDeleteMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(deleteMemoryOperation()),
  );

/** Deletes a space and its memories. Deletion can't be undone. After you delete the space, you can't retrieve its events, and the service removes them when they reach their expiry. */
export const makeDeleteSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(deleteSpaceOperation()),
  );

/** Gets an event by ID, including its payload. */
export const makeGetEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(getEventOperation()),
  );

/** Gets a memory by ID, as returned by SearchMemories or ListMemories. A memory that doesn't exist returns ResourceNotFoundException. Unlike SearchMemories, this operation also returns memories that consolidation has superseded. */
export const makeGetMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(getMemoryOperation()),
  );

/** Returns a space's configuration and status. */
export const makeGetSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(getSpaceOperation()),
  );

/** Lists the events in a session, sorted by time. Optionally limit the results to events whose eventTimestamp falls between eventTimestampAfter and eventTimestampBefore. Returns event metadata only. Call GetEvent for the payload. For full-text or relevance search, use SearchEvents. This call returns one page. Use listEventsPages to read subsequent pages. */
export const makeListEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(listEventsOperation()),
  );

/** Lists a space's memories without a query, for example the most recent memories or the memories of one strategy. Filter by strategy and optionally by owning actor or session, sort by creation or update time, and page through the results. Results have no relevance score. To query or filter by metadata, use SearchMemories. This call returns one page. Use listMemoriesPages to read subsequent pages. */
export const makeListMemories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(listMemoriesOperation()),
  );

/** Lists the spaces in your account in the current Region. This call returns one page. Use listSpacesPages to read subsequent pages. */
export const makeListSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(listSpacesOperation()),
  );

/** Lists the tags for the specified space. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(listTagsForResourceOperation()),
  );

/** Searches a space's events by relevance. It works like SearchMemories without the memory type and strategy selector. The query is a subset of the OpenSearch Query DSL. The service validates it, limits the search to the actor in actorId and the sessions in sessionIds, and returns ranked results. Each result is the matching chunk of an event, not the whole event. You can page through only a limited number of results. A request past that limit fails with ValidationException (reason invalidNextToken), and the message gives the limit. This call returns one page. Use searchEventsPages to read subsequent pages. */
export const makeSearchEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(searchEventsOperation()),
  );

/** Searches a space's memories by relevance. The query is a subset of the OpenSearch Query DSL. The service validates it, limits the search to the requested strategies and to the actor in actorId, and returns one ranked list of memories. You can page through only a limited number of results. A request past that limit fails with ValidationException (reason invalidNextToken), and the message gives the limit. This call returns one page. Use searchMemoriesPages to read subsequent pages. */
export const makeSearchMemories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(searchMemoriesOperation()),
  );

/** Adds the specified tags to the specified space. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified space. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(untagResourceOperation()),
  );

/** Updates a memory in place. Supply only the fields to change. Omitted fields keep their stored values. A request must supply content or metadata, or it fails with ValidationException. Supplying content re-embeds the memory. A change to metadata alone doesn't. */
export const makeUpdateMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(updateMemoryOperation()),
  );

/** Updates a space's memory strategies, retention settings, or extraction model. Supply only the fields to change. Omitted fields keep their current values. */
export const makeUpdateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchMemoryService)(updateSpaceOperation()),
  );

/** The makeOpenSearchMemoryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOpenSearchMemoryClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(openSearchMemoryService);
    const bindOperationPages = aws.bindOperationPages(openSearchMemoryService);
    const listEventsOperationDefinition = listEventsOperation();
    const listMemoriesOperationDefinition = listMemoriesOperation();
    const listSpacesOperationDefinition = listSpacesOperation();
    const searchEventsOperationDefinition = searchEventsOperation();
    const searchMemoriesOperationDefinition = searchMemoriesOperation();
    return {
      /** Gets up to 10 events by ID, each as GetEvent returns it, including its payload. */
      batchGetEvent: bindOperation(batchGetEventOperation()),
      /** Submits an event (conversation turns, structured data, or a PDF document stored in Amazon S3) to a session in a space. */
      createEvent: bindOperation(createEventOperation()),
      /** Writes a memory that you have already formed, without extracting it from events. The service embeds the text as given and stores it as a memory of the named strategy. To have the service extract memories from conversation turns, use CreateEvent instead. */
      createMemory: bindOperation(createMemoryOperation()),
      /** Creates a space. A space is an AWS resource that stores the events you send and the memories extracted from them, and defines the memory strategies that extract those memories. */
      createSpace: bindOperation(createSpaceOperation()),
      /** Deletes an event. Deletion can't be undone. The event stops appearing in SearchEvents results shortly after you delete it. Deleting an event that doesn't exist returns ResourceNotFoundException. */
      deleteEvent: bindOperation(deleteEventOperation()),
      /** Deletes a memory, including its content and embedding. Deletion can't be undone. Searches stop returning the memory shortly after you delete it. */
      deleteMemory: bindOperation(deleteMemoryOperation()),
      /** Deletes a space and its memories. Deletion can't be undone. After you delete the space, you can't retrieve its events, and the service removes them when they reach their expiry. */
      deleteSpace: bindOperation(deleteSpaceOperation()),
      /** Gets an event by ID, including its payload. */
      getEvent: bindOperation(getEventOperation()),
      /** Gets a memory by ID, as returned by SearchMemories or ListMemories. A memory that doesn't exist returns ResourceNotFoundException. Unlike SearchMemories, this operation also returns memories that consolidation has superseded. */
      getMemory: bindOperation(getMemoryOperation()),
      /** Returns a space's configuration and status. */
      getSpace: bindOperation(getSpaceOperation()),
      /** Lists the events in a session, sorted by time. Optionally limit the results to events whose eventTimestamp falls between eventTimestampAfter and eventTimestampBefore. Returns event metadata only. Call GetEvent for the payload. For full-text or relevance search, use SearchEvents. This call returns one page. Use listEventsPages to read subsequent pages. */
      listEvents: bindOperation(listEventsOperationDefinition),
      /** Lists a space's memories without a query, for example the most recent memories or the memories of one strategy. Filter by strategy and optionally by owning actor or session, sort by creation or update time, and page through the results. Results have no relevance score. To query or filter by metadata, use SearchMemories. This call returns one page. Use listMemoriesPages to read subsequent pages. */
      listMemories: bindOperation(listMemoriesOperationDefinition),
      /** Lists the spaces in your account in the current Region. This call returns one page. Use listSpacesPages to read subsequent pages. */
      listSpaces: bindOperation(listSpacesOperationDefinition),
      /** Lists the tags for the specified space. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Searches a space's events by relevance. It works like SearchMemories without the memory type and strategy selector. The query is a subset of the OpenSearch Query DSL. The service validates it, limits the search to the actor in actorId and the sessions in sessionIds, and returns ranked results. Each result is the matching chunk of an event, not the whole event. You can page through only a limited number of results. A request past that limit fails with ValidationException (reason invalidNextToken), and the message gives the limit. This call returns one page. Use searchEventsPages to read subsequent pages. */
      searchEvents: bindOperation(searchEventsOperationDefinition),
      /** Searches a space's memories by relevance. The query is a subset of the OpenSearch Query DSL. The service validates it, limits the search to the requested strategies and to the actor in actorId, and returns one ranked list of memories. You can page through only a limited number of results. A request past that limit fails with ValidationException (reason invalidNextToken), and the message gives the limit. This call returns one page. Use searchMemoriesPages to read subsequent pages. */
      searchMemories: bindOperation(searchMemoriesOperationDefinition),
      /** Adds the specified tags to the specified space. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified space. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a memory in place. Supply only the fields to change. Omitted fields keep their stored values. A request must supply content or metadata, or it fails with ValidationException. Supplying content re-embeds the memory. A change to metadata alone doesn't. */
      updateMemory: bindOperation(updateMemoryOperation()),
      /** Updates a space's memory strategies, retention settings, or extraction model. Supply only the fields to change. Omitted fields keep their current values. */
      updateSpace: bindOperation(updateSpaceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventsPages: bindOperationPages(listEventsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMemoriesPages: bindOperationPages(listMemoriesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpacesPages: bindOperationPages(listSpacesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchEventsPages: bindOperationPages(searchEventsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchMemoriesPages: bindOperationPages(
        searchMemoriesOperationDefinition,
      ),
    };
  },
);
