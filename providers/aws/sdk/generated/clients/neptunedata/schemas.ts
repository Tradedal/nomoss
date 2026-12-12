// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CancelGremlinQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryId: Schema_String,
  }),
);

export type CancelGremlinQueryInput = {
  readonly queryId: typeof Schema_String.Type;
};

export const CancelGremlinQueryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CancelGremlinQueryResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detailedMessage: Schema_String,
    requestId: Schema_String,
    code: Schema_String,
  }),
);

export type BadRequestException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ClientTimeoutException = BadRequestException;

export type ClientTimeoutException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ConcurrentModificationException = BadRequestException;

export type ConcurrentModificationException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ConstraintViolationException = BadRequestException;

export type ConstraintViolationException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const FailureByQueryException = BadRequestException;

export type FailureByQueryException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const IllegalArgumentException = BadRequestException;

export type IllegalArgumentException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const InvalidArgumentException = BadRequestException;

export type InvalidArgumentException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const InvalidParameterException = BadRequestException;

export type InvalidParameterException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const MissingParameterException = BadRequestException;

export type MissingParameterException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ParsingException = BadRequestException;

export type ParsingException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const PreconditionsFailedException = BadRequestException;

export type PreconditionsFailedException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const TimeLimitExceededException = BadRequestException;

export type TimeLimitExceededException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const UnsupportedOperationException = BadRequestException;

export type UnsupportedOperationException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CancelIndexRebuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rebuildId: Schema_String,
  }),
);

export type CancelIndexRebuildInput = {
  readonly rebuildId: typeof Schema_String.Type;
};

export const AccessDeniedException = BadRequestException;

export type AccessDeniedException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CancelledByMaintenanceException = BadRequestException;

export type CancelledByMaintenanceException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CancelledByUserException = BadRequestException;

export type CancelledByUserException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const InternalFailureException = BadRequestException;

export type InternalFailureException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const MethodNotAllowedException = BadRequestException;

export type MethodNotAllowedException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ReadOnlyViolationException = BadRequestException;

export type ReadOnlyViolationException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ServerShutdownException = BadRequestException;

export type ServerShutdownException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ValidationException = BadRequestException;

export type ValidationException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CancelLoaderJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadId: Schema_String,
  }),
);

export type CancelLoaderJobInput = {
  readonly loadId: typeof Schema_String.Type;
};

export const CancelLoaderJobResponseContent = CancelGremlinQueryResponseContent;

export type CancelLoaderJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const BulkLoadIdNotFoundException = BadRequestException;

export type BulkLoadIdNotFoundException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const LoadUrlAccessDeniedException = BadRequestException;

export type LoadUrlAccessDeniedException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CancelMLDataProcessingJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String,
      neptuneIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      clean: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type CancelMLDataProcessingJobInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly clean?: typeof Schema_Boolean.Type;
};

export const CancelMLDataProcessingJobResponseContent =
  CancelGremlinQueryResponseContent;

export type CancelMLDataProcessingJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const MLResourceNotFoundException = BadRequestException;

export type MLResourceNotFoundException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CancelMLModelTrainingJobInput = CancelMLDataProcessingJobInput;

export type CancelMLModelTrainingJobInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly clean?: typeof Schema_Boolean.Type;
};

export const CancelMLModelTrainingJobResponseContent =
  CancelGremlinQueryResponseContent;

export type CancelMLModelTrainingJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const CancelMLModelTransformJobInput = CancelMLDataProcessingJobInput;

export type CancelMLModelTransformJobInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly clean?: typeof Schema_Boolean.Type;
};

export const CancelMLModelTransformJobResponseContent =
  CancelGremlinQueryResponseContent;

export type CancelMLModelTransformJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const CancelOpenCypherQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryId: Schema_String,
    silent: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type CancelOpenCypherQueryInput = {
  readonly queryId: typeof Schema_String.Type;
  readonly silent?: typeof Schema_Boolean.Type;
};

export const CancelOpenCypherQueryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      payload: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type CancelOpenCypherQueryResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly payload?: typeof Schema_Boolean.Type;
};

export const InvalidNumericDataException = BadRequestException;

export type InvalidNumericDataException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const CreateMLEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mlModelTrainingJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    mlModelTransformJobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    update: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    neptuneIamRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    modelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    volumeEncryptionKMSKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type CreateMLEndpointInput = {
  readonly id?: typeof Schema_String.Type;
  readonly mlModelTrainingJobId?: typeof Schema_String.Type;
  readonly mlModelTransformJobId?: typeof Schema_String.Type;
  readonly update?: typeof Schema_Boolean.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly modelName?: typeof Schema_String.Type;
  readonly instanceType?: typeof Schema_String.Type;
  readonly instanceCount?: typeof Schema_Number.Type;
  readonly volumeEncryptionKMSKey?: typeof Schema_String.Type;
};

export const CreateMLEndpointResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTimeInMillis: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type CreateMLEndpointResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly creationTimeInMillis?: typeof Schema_Number.Type;
};

export const DeleteMLEndpointInput = CancelMLDataProcessingJobInput;

export type DeleteMLEndpointInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly clean?: typeof Schema_Boolean.Type;
};

export const DeleteMLEndpointResponseContent =
  CancelGremlinQueryResponseContent;

export type DeleteMLEndpointResponseContent = {
  readonly status?: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const StatisticsNotAvailableException = BadRequestException;

export type StatisticsNotAvailableException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ExecuteGremlinExplainQueryInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gremlin: Schema_String,
    }),
);

export type ExecuteGremlinExplainQueryInput = {
  readonly gremlin: typeof Schema_String.Type;
};

export const ExecuteGremlinExplainQueryOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      output: Schema_optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }),
  );

export type ExecuteGremlinExplainQueryOutput = {
  readonly output?: typeof Schema_Uint8Array.Type;
};

export const MalformedQueryException = BadRequestException;

export type MalformedQueryException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const MemoryLimitExceededException = BadRequestException;

export type MemoryLimitExceededException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const QueryLimitExceededException = BadRequestException;

export type QueryLimitExceededException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const QueryLimitException = BadRequestException;

export type QueryLimitException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const QueryTooLargeException = BadRequestException;

export type QueryTooLargeException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ExecuteGremlinProfileQueryInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gremlin: Schema_String,
      "profile.results": Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      "profile.chop": Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      "profile.serializer": Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      "profile.indexOps": Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type ExecuteGremlinProfileQueryInput = {
  readonly gremlin: typeof Schema_String.Type;
  readonly "profile.results"?: typeof Schema_Boolean.Type;
  readonly "profile.chop"?: typeof Schema_Number.Type;
  readonly "profile.serializer"?: typeof Schema_String.Type;
  readonly "profile.indexOps"?: typeof Schema_Boolean.Type;
};

export const ExecuteGremlinProfileQueryOutput =
  ExecuteGremlinExplainQueryOutput;

export type ExecuteGremlinProfileQueryOutput = {
  readonly output?: typeof Schema_Uint8Array.Type;
};

export const ExecuteGremlinQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gremlin: Schema_String,
    serializer: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ExecuteGremlinQueryInput = {
  readonly gremlin: typeof Schema_String.Type;
  readonly serializer?: typeof Schema_String.Type;
};

export const ExecuteOpenCypherExplainQueryOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    }),
  );

export type ExecuteOpenCypherExplainQueryOutput = {
  readonly results: typeof Schema_Uint8Array.Type;
};

export const ExecuteOpenCypherQueryInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      query: Schema_String,
      parameters: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ExecuteOpenCypherQueryInput = {
  readonly query: typeof Schema_String.Type;
  readonly parameters?: typeof Schema_String.Type;
};

export const ExecuteOpenCypherQueryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      results: Schema_Json.annotate({ expected: "JSON value" }),
    }),
  );

export type ExecuteOpenCypherQueryResponseContent = {
  readonly results: typeof Schema_Json.Type;
};

export const GetGremlinQueryStatusInput = CancelGremlinQueryInput;

export type GetGremlinQueryStatusInput = {
  readonly queryId: typeof Schema_String.Type;
};

export const GetIndexRebuildStatusInput = CancelIndexRebuildInput;

export type GetIndexRebuildStatusInput = {
  readonly rebuildId: typeof Schema_String.Type;
};

export const GetLoaderJobStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadId: Schema_String,
    details: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    errors: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    page: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    errorsPerPage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type GetLoaderJobStatusInput = {
  readonly loadId: typeof Schema_String.Type;
  readonly details?: typeof Schema_Boolean.Type;
  readonly errors?: typeof Schema_Boolean.Type;
  readonly page?: typeof Schema_Number.Type;
  readonly errorsPerPage?: typeof Schema_Number.Type;
};

export const GetLoaderJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_String,
      payload: Schema_Json.annotate({ expected: "JSON value" }),
    }),
  );

export type GetLoaderJobStatusResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload: typeof Schema_Json.Type;
};

export const GetMLDataProcessingJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String,
      neptuneIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type GetMLDataProcessingJobInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const GetMLEndpointInput = GetMLDataProcessingJobInput;

export type GetMLEndpointInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const GetMLModelTrainingJobInput = GetMLDataProcessingJobInput;

export type GetMLModelTrainingJobInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const GetMLModelTransformJobInput = GetMLDataProcessingJobInput;

export type GetMLModelTransformJobInput = {
  readonly id: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const GetOpenCypherQueryStatusInput = CancelGremlinQueryInput;

export type GetOpenCypherQueryStatusInput = {
  readonly queryId: typeof Schema_String.Type;
};

export const ExpiredStreamException = BadRequestException;

export type ExpiredStreamException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const StreamRecordsNotFoundException = BadRequestException;

export type StreamRecordsNotFoundException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const ThrottlingException = BadRequestException;

export type ThrottlingException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const GetPropertygraphSummaryInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<GraphSummaryType> => GraphSummaryType,
          ).annotate({ default: "basic" }),
        ),
      ),
    }),
);

export type GetPropertygraphSummaryInput = {
  readonly mode?: GraphSummaryType;
};

export const GetRDFGraphSummaryInput = GetPropertygraphSummaryInput;

export type GetRDFGraphSummaryInput = {
  readonly mode?: GraphSummaryType;
};

export const ListGremlinQueriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includeWaiting: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type ListGremlinQueriesInput = {
  readonly includeWaiting?: typeof Schema_Boolean.Type;
};

export const ListIndexRebuildsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rebuildIds: Schema_Array(Schema_String),
    }),
  );

export type ListIndexRebuildsResponseContent = {
  readonly rebuildIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListLoaderJobsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    includeQueuedLoads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListLoaderJobsInput = {
  readonly limit?: typeof Schema_Number.Type;
  readonly includeQueuedLoads?: typeof Schema_Boolean.Type;
};

export const ListMLDataProcessingJobsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxItems: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1024).annotate({
              expected: "a value less than or equal to 1024",
            }),
          ),
        ),
      ),
      neptuneIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type ListMLDataProcessingJobsInput = {
  readonly maxItems?: typeof Schema_Number.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const ListMLDataProcessingJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ids: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type ListMLDataProcessingJobsResponseContent = {
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListMLEndpointsInput = ListMLDataProcessingJobsInput;

export type ListMLEndpointsInput = {
  readonly maxItems?: typeof Schema_Number.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const ListMLEndpointsResponseContent =
  ListMLDataProcessingJobsResponseContent;

export type ListMLEndpointsResponseContent = {
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListMLModelTrainingJobsInput = ListMLDataProcessingJobsInput;

export type ListMLModelTrainingJobsInput = {
  readonly maxItems?: typeof Schema_Number.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const ListMLModelTrainingJobsResponseContent =
  ListMLDataProcessingJobsResponseContent;

export type ListMLModelTrainingJobsResponseContent = {
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListMLModelTransformJobsInput = ListMLDataProcessingJobsInput;

export type ListMLModelTransformJobsInput = {
  readonly maxItems?: typeof Schema_Number.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
};

export const ListMLModelTransformJobsResponseContent =
  ListMLDataProcessingJobsResponseContent;

export type ListMLModelTransformJobsResponseContent = {
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListOpenCypherQueriesInput = ListGremlinQueriesInput;

export type ListOpenCypherQueriesInput = {
  readonly includeWaiting?: typeof Schema_Boolean.Type;
};

export const ResourceNotFoundException = BadRequestException;

export type ResourceNotFoundException = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const S3Exception = BadRequestException;

export type S3Exception = {
  readonly detailedMessage: typeof Schema_String.Type;
  readonly requestId: typeof Schema_String.Type;
  readonly code: typeof Schema_String.Type;
};

export const StartMLDataProcessingJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      previousDataProcessingJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      inputDataS3Location: Schema_String,
      processedDataS3Location: Schema_String,
      sagemakerIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      neptuneIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      processingInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      processingInstanceVolumeSizeInGB: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      processingTimeOutInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      modelType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      configFileName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      subnets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      volumeEncryptionKMSKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      s3OutputEncryptionKMSKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type StartMLDataProcessingJobInput = {
  readonly id?: typeof Schema_String.Type;
  readonly previousDataProcessingJobId?: typeof Schema_String.Type;
  readonly inputDataS3Location: typeof Schema_String.Type;
  readonly processedDataS3Location: typeof Schema_String.Type;
  readonly sagemakerIamRoleArn?: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly processingInstanceType?: typeof Schema_String.Type;
  readonly processingInstanceVolumeSizeInGB?: typeof Schema_Number.Type;
  readonly processingTimeOutInSeconds?: typeof Schema_Number.Type;
  readonly modelType?: typeof Schema_String.Type;
  readonly configFileName?: typeof Schema_String.Type;
  readonly subnets?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly volumeEncryptionKMSKey?: typeof Schema_String.Type;
  readonly s3OutputEncryptionKMSKey?: typeof Schema_String.Type;
};

export const StartMLDataProcessingJobResponseContent =
  CreateMLEndpointResponseContent;

export type StartMLDataProcessingJobResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly creationTimeInMillis?: typeof Schema_Number.Type;
};

export const StartMLModelTrainingJobResponseContent =
  CreateMLEndpointResponseContent;

export type StartMLModelTrainingJobResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly creationTimeInMillis?: typeof Schema_Number.Type;
};

export const StartMLModelTransformJobResponseContent =
  CreateMLEndpointResponseContent;

export type StartMLModelTransformJobResponseContent = {
  readonly id?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly creationTimeInMillis?: typeof Schema_Number.Type;
};

export const RebuildStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RebuildStatus" }),
);

export type RebuildStatus = typeof Schema_String.Type;

export const WriteBufferSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WriteBufferSize" }),
);

export type WriteBufferSize = typeof Schema_String.Type;

export const DeleteStatisticsValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    statisticsId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeleteStatisticsValueMap" }),
);

export type DeleteStatisticsValueMap = {
  readonly active?: typeof Schema_Boolean.Type;
  readonly statisticsId?: typeof Schema_String.Type;
};

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Action" }),
);

export type Action = typeof Schema_String.Type;

export const FastResetToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FastResetToken" }),
);

export type FastResetToken = {
  readonly token?: typeof Schema_String.Type;
};

export const GremlinQueryStatusAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      code: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }).annotate({ identifier: "GremlinQueryStatusAttributes" }),
);

export type GremlinQueryStatusAttributes = {
  readonly message?: typeof Schema_String.Type;
  readonly code?: typeof Schema_Number.Type;
  readonly attributes?: typeof Schema_Json.Type;
};

export const OpenCypherExplainMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OpenCypherExplainMode" }),
);

export type OpenCypherExplainMode = typeof Schema_String.Type;

export const QueryLanguageVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String,
  }).annotate({ identifier: "QueryLanguageVersion" }),
);

export type QueryLanguageVersion = {
  readonly version: typeof Schema_String.Type;
};

export const StringValuedMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DocumentValuedMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DocumentValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DocumentValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const QueryEvalStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waited: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    elapsed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cancelled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    subqueries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "QueryEvalStats" }),
);

export type QueryEvalStats = {
  readonly waited?: typeof Schema_Number.Type;
  readonly elapsed?: typeof Schema_Number.Type;
  readonly cancelled?: typeof Schema_Boolean.Type;
  readonly subqueries?: typeof Schema_Json.Type;
};

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Scope" }),
);

export type Scope = typeof Schema_String.Type;

export const MlResourceDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outputLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cloudwatchLogUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MlResourceDefinition" }),
);

export type MlResourceDefinition = {
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly outputLocation?: typeof Schema_String.Type;
  readonly failureReason?: typeof Schema_String.Type;
  readonly cloudwatchLogUrl?: typeof Schema_String.Type;
};

export const MlConfigDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MlConfigDefinition" }),
);

export type MlConfigDefinition = {
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const IteratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IteratorType" }),
);

export type IteratorType = typeof Schema_String.Type;

export const Encoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Encoding" }),
);

export type Encoding = typeof Schema_String.Type;

export const GraphSummaryType: Schema_Codec<GraphSummaryType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GraphSummaryType" }),
  );

export type GraphSummaryType = typeof Schema_String.Type;

export const UndoLogsMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sizeInBytes: Schema_Number.check(Schema_isFinite()),
    listSize: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "UndoLogsMetrics" }),
);

export type UndoLogsMetrics = {
  readonly sizeInBytes: typeof Schema_Number.Type;
  readonly listSize: typeof Schema_Number.Type;
};

export const StorageMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sizeInBytes: Schema_Number.check(Schema_isFinite()),
    count: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "StorageMetrics" }),
);

export type StorageMetrics = {
  readonly sizeInBytes: typeof Schema_Number.Type;
  readonly count: typeof Schema_Number.Type;
};

export const LoaderIdResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loadIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "LoaderIdResult" }),
);

export type LoaderIdResult = {
  readonly loadIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const StatisticsAutoGenerationMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "StatisticsAutoGenerationMode" }),
);

export type StatisticsAutoGenerationMode = typeof Schema_String.Type;

export const RefreshStatisticsIdMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statisticsId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RefreshStatisticsIdMap" }),
);

export type RefreshStatisticsIdMap = {
  readonly statisticsId?: typeof Schema_String.Type;
};

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Schema_String.Type;

export const S3BucketRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3BucketRegion" }),
);

export type S3BucketRegion = typeof Schema_String.Type;

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mode" }),
);

export type Mode = typeof Schema_String.Type;

export const Parallelism = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Parallelism" }),
);

export type Parallelism = typeof Schema_String.Type;

export const CustomModelTrainingParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceS3DirectoryPath: Schema_String,
      trainingEntryPointScript: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      transformEntryPointScript: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "CustomModelTrainingParameters" }),
);

export type CustomModelTrainingParameters = {
  readonly sourceS3DirectoryPath: typeof Schema_String.Type;
  readonly trainingEntryPointScript?: typeof Schema_String.Type;
  readonly transformEntryPointScript?: typeof Schema_String.Type;
};

export const CustomModelTransformParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceS3DirectoryPath: Schema_String,
      transformEntryPointScript: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "CustomModelTransformParameters" }),
);

export type CustomModelTransformParameters = {
  readonly sourceS3DirectoryPath: typeof Schema_String.Type;
  readonly transformEntryPointScript?: typeof Schema_String.Type;
};

export const StatisticsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signatureCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    instanceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    predicateCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "StatisticsSummary" }),
);

export type StatisticsSummary = {
  readonly signatureCount?: typeof Schema_Number.Type;
  readonly instanceCount?: typeof Schema_Number.Type;
  readonly predicateCount?: typeof Schema_Number.Type;
};

export const PropertygraphData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    type: Schema_String,
    key: Schema_String,
    value: Schema_Json.annotate({ expected: "JSON value" }),
    from: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    to: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PropertygraphData" }),
);

export type PropertygraphData = {
  readonly id: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_Json.Type;
  readonly from?: typeof Schema_String.Type;
  readonly to?: typeof Schema_String.Type;
};

export const SparqlData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stmt: Schema_String,
  }).annotate({ identifier: "SparqlData" }),
);

export type SparqlData = {
  readonly stmt: typeof Schema_String.Type;
};

export const LongValuedMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LongValuedMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LongValuedMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const NodeStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    distinctOutgoingEdgeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "NodeStructure" }),
);

export type NodeStructure = {
  readonly count?: typeof Schema_Number.Type;
  readonly nodeProperties?: ReadonlyArray<typeof Schema_String.Type>;
  readonly distinctOutgoingEdgeLabels?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const EdgeStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    edgeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "EdgeStructure" }),
);

export type EdgeStructure = {
  readonly count?: typeof Schema_Number.Type;
  readonly edgeProperties?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SubjectStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    predicates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SubjectStructure" }),
);

export type SubjectStructure = {
  readonly count?: typeof Schema_Number.Type;
  readonly predicates?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CancelIndexRebuildResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: RebuildStatus,
      concurrency: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      writeBufferSize: WriteBufferSize,
    }),
  );

export type CancelIndexRebuildResponseContent = {
  readonly status: RebuildStatus;
  readonly concurrency: typeof Schema_Number.Type;
  readonly writeBufferSize: WriteBufferSize;
};

export const DeletePropertygraphStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      payload: Schema_optionalKey(
        optionalRestJsonMember(DeleteStatisticsValueMap),
      ),
    }),
  );

export type DeletePropertygraphStatisticsResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly payload?: DeleteStatisticsValueMap;
};

export const DeleteSparqlStatisticsResponseContent =
  DeletePropertygraphStatisticsResponseContent;

export type DeleteSparqlStatisticsResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly payload?: DeleteStatisticsValueMap;
};

export const ExecuteFastResetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Action,
    token: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ExecuteFastResetInput = {
  readonly action: Action;
  readonly token?: typeof Schema_String.Type;
};

export const ExecuteFastResetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_String,
      payload: Schema_optionalKey(optionalRestJsonMember(FastResetToken)),
    }),
);

export type ExecuteFastResetResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload?: FastResetToken;
};

export const ExecuteGremlinQueryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(GremlinQueryStatusAttributes),
      ),
      result: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      meta: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }),
  );

export type ExecuteGremlinQueryResponseContent = {
  readonly requestId?: typeof Schema_String.Type;
  readonly status?: GremlinQueryStatusAttributes;
  readonly result?: typeof Schema_Json.Type;
  readonly meta?: typeof Schema_Json.Type;
};

export const ExecuteOpenCypherExplainQueryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      query: Schema_String,
      parameters: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      explain: OpenCypherExplainMode,
    }),
  );

export type ExecuteOpenCypherExplainQueryInput = {
  readonly query: typeof Schema_String.Type;
  readonly parameters?: typeof Schema_String.Type;
  readonly explain: OpenCypherExplainMode;
};

export const StartLoaderJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_String,
      payload: StringValuedMap,
    }),
);

export type StartLoaderJobResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload: StringValuedMap;
};

export const GetEngineStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dbEngineVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      role: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dfeQueryEngine: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      gremlin: Schema_optionalKey(optionalRestJsonMember(QueryLanguageVersion)),
      sparql: Schema_optionalKey(optionalRestJsonMember(QueryLanguageVersion)),
      opencypher: Schema_optionalKey(
        optionalRestJsonMember(QueryLanguageVersion),
      ),
      labMode: Schema_optionalKey(optionalRestJsonMember(StringValuedMap)),
      rollingBackTrxCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      rollingBackTrxEarliestStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      features: Schema_optionalKey(optionalRestJsonMember(DocumentValuedMap)),
      settings: Schema_optionalKey(optionalRestJsonMember(StringValuedMap)),
    }),
);

export type GetEngineStatusResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_String.Type;
  readonly dbEngineVersion?: typeof Schema_String.Type;
  readonly role?: typeof Schema_String.Type;
  readonly dfeQueryEngine?: typeof Schema_String.Type;
  readonly gremlin?: QueryLanguageVersion;
  readonly sparql?: QueryLanguageVersion;
  readonly opencypher?: QueryLanguageVersion;
  readonly labMode?: StringValuedMap;
  readonly rollingBackTrxCount?: typeof Schema_Number.Type;
  readonly rollingBackTrxEarliestStartTime?: typeof Schema_String.Type;
  readonly features?: DocumentValuedMap;
  readonly settings?: StringValuedMap;
};

export const GetGremlinQueryStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queryId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      queryString: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      queryEvalStats: Schema_optionalKey(
        optionalRestJsonMember(QueryEvalStats),
      ),
    }),
  );

export type GetGremlinQueryStatusResponseContent = {
  readonly queryId?: typeof Schema_String.Type;
  readonly queryString?: typeof Schema_String.Type;
  readonly queryEvalStats?: QueryEvalStats;
};

export const GetOpenCypherQueryStatusResponseContent =
  GetGremlinQueryStatusResponseContent;

export type GetOpenCypherQueryStatusResponseContent = {
  readonly queryId?: typeof Schema_String.Type;
  readonly queryString?: typeof Schema_String.Type;
  readonly queryEvalStats?: QueryEvalStats;
};

export const GremlinQueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queryString: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queryEvalStats: Schema_optionalKey(optionalRestJsonMember(QueryEvalStats)),
  }).annotate({ identifier: "GremlinQueryStatus" }),
);

export type GremlinQueryStatus = {
  readonly queryId?: typeof Schema_String.Type;
  readonly queryString?: typeof Schema_String.Type;
  readonly queryEvalStats?: QueryEvalStats;
};

export const GetIndexRebuildStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: RebuildStatus,
      scope: Scope,
      concurrency: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      writeBufferSize: WriteBufferSize,
      startTime: Schema_String.annotate({ format: "date-time" }),
      progressPercentage: Schema_Number.check(Schema_isFinite()),
      estimatedEndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetIndexRebuildStatusResponseContent = {
  readonly status: RebuildStatus;
  readonly scope: Scope;
  readonly concurrency: typeof Schema_Number.Type;
  readonly writeBufferSize: WriteBufferSize;
  readonly startTime: typeof Schema_String.Type;
  readonly progressPercentage: typeof Schema_Number.Type;
  readonly estimatedEndTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const StartIndexRebuildInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scope: Schema_optionalKey(optionalRestJsonMember(Scope)),
    concurrency: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    writeBufferSize: Schema_optionalKey(
      optionalRestJsonMember(WriteBufferSize),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type StartIndexRebuildInput = {
  readonly scope?: Scope;
  readonly concurrency?: typeof Schema_Number.Type;
  readonly writeBufferSize?: WriteBufferSize;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StartIndexRebuildResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: RebuildStatus,
      rebuildId: Schema_String,
      scope: Scope,
      concurrency: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      writeBufferSize: WriteBufferSize,
    }),
  );

export type StartIndexRebuildResponseContent = {
  readonly status: RebuildStatus;
  readonly rebuildId: typeof Schema_String.Type;
  readonly scope: Scope;
  readonly concurrency: typeof Schema_Number.Type;
  readonly writeBufferSize: WriteBufferSize;
};

export const GetMLDataProcessingJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      processingJob: Schema_optionalKey(
        optionalRestJsonMember(MlResourceDefinition),
      ),
    }),
  );

export type GetMLDataProcessingJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly processingJob?: MlResourceDefinition;
};

export const GetMLEndpointResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      endpoint: Schema_optionalKey(
        optionalRestJsonMember(MlResourceDefinition),
      ),
      endpointConfig: Schema_optionalKey(
        optionalRestJsonMember(MlConfigDefinition),
      ),
    }),
);

export type GetMLEndpointResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly endpoint?: MlResourceDefinition;
  readonly endpointConfig?: MlConfigDefinition;
};

export const GetMLModelTrainingJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      processingJob: Schema_optionalKey(
        optionalRestJsonMember(MlResourceDefinition),
      ),
      hpoJob: Schema_optionalKey(optionalRestJsonMember(MlResourceDefinition)),
      modelTransformJob: Schema_optionalKey(
        optionalRestJsonMember(MlResourceDefinition),
      ),
      mlModels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MlConfigDefinition)),
      ),
    }),
  );

export type GetMLModelTrainingJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly processingJob?: MlResourceDefinition;
  readonly hpoJob?: MlResourceDefinition;
  readonly modelTransformJob?: MlResourceDefinition;
  readonly mlModels?: ReadonlyArray<MlConfigDefinition>;
};

export const GetMLModelTransformJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      baseProcessingJob: Schema_optionalKey(
        optionalRestJsonMember(MlResourceDefinition),
      ),
      remoteModelTransformJob: Schema_optionalKey(
        optionalRestJsonMember(MlResourceDefinition),
      ),
      models: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MlConfigDefinition)),
      ),
    }),
  );

export type GetMLModelTransformJobResponseContent = {
  readonly status?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly baseProcessingJob?: MlResourceDefinition;
  readonly remoteModelTransformJob?: MlResourceDefinition;
  readonly models?: ReadonlyArray<MlConfigDefinition>;
};

export const GetPropertygraphStreamInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
      iteratorType: Schema_optionalKey(optionalRestJsonMember(IteratorType)),
      commitNum: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      opNum: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      encoding: Schema_optionalKey(optionalRestJsonMember(Encoding)),
    }),
);

export type GetPropertygraphStreamInput = {
  readonly limit?: typeof Schema_Number.Type;
  readonly iteratorType?: IteratorType;
  readonly commitNum?: typeof Schema_Number.Type;
  readonly opNum?: typeof Schema_Number.Type;
  readonly encoding?: Encoding;
};

export const GetSparqlStreamInput = GetPropertygraphStreamInput;

export type GetSparqlStreamInput = {
  readonly limit?: typeof Schema_Number.Type;
  readonly iteratorType?: IteratorType;
  readonly commitNum?: typeof Schema_Number.Type;
  readonly opNum?: typeof Schema_Number.Type;
  readonly encoding?: Encoding;
};

export const DictionariesInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
    blobs: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
  }).annotate({ identifier: "DictionariesInfo" }),
);

export type DictionariesInfo = {
  readonly total?: StorageMetrics;
  readonly blobs?: StorageMetrics;
};

export const QuadsInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SPOG: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
    POGS: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
    GPSO: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
    OSGP: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
    PZSOG: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
  }).annotate({ identifier: "QuadsInfo" }),
);

export type QuadsInfo = {
  readonly SPOG?: StorageMetrics;
  readonly POGS?: StorageMetrics;
  readonly GPSO?: StorageMetrics;
  readonly OSGP?: StorageMetrics;
  readonly PZSOG?: StorageMetrics;
};

export const ListLoaderJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_String,
      payload: LoaderIdResult,
    }),
);

export type ListLoaderJobsResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload: LoaderIdResult;
};

export const ManagePropertygraphStatisticsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mode: Schema_optionalKey(
        optionalRestJsonMember(StatisticsAutoGenerationMode),
      ),
    }),
  );

export type ManagePropertygraphStatisticsInput = {
  readonly mode?: StatisticsAutoGenerationMode;
};

export const ManageSparqlStatisticsInput = ManagePropertygraphStatisticsInput;

export type ManageSparqlStatisticsInput = {
  readonly mode?: StatisticsAutoGenerationMode;
};

export const ManagePropertygraphStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_String,
      payload: Schema_optionalKey(
        optionalRestJsonMember(RefreshStatisticsIdMap),
      ),
    }),
  );

export type ManagePropertygraphStatisticsResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload?: RefreshStatisticsIdMap;
};

export const ManageSparqlStatisticsResponseContent =
  ManagePropertygraphStatisticsResponseContent;

export type ManageSparqlStatisticsResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload?: RefreshStatisticsIdMap;
};

export const StartLoaderJobInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_String,
    format: Format,
    region: S3BucketRegion,
    iamRoleArn: Schema_String,
    mode: Schema_optionalKey(optionalRestJsonMember(Mode)),
    failOnError: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parallelism: Schema_optionalKey(optionalRestJsonMember(Parallelism)),
    parserConfiguration: Schema_optionalKey(
      optionalRestJsonMember(StringValuedMap),
    ),
    updateSingleCardinalityProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    queueRequest: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dependencies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    userProvidedEdgeIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    edgeOnlyLoad: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type StartLoaderJobInput = {
  readonly source: typeof Schema_String.Type;
  readonly format: Format;
  readonly region: S3BucketRegion;
  readonly iamRoleArn: typeof Schema_String.Type;
  readonly mode?: Mode;
  readonly failOnError?: typeof Schema_Boolean.Type;
  readonly parallelism?: Parallelism;
  readonly parserConfiguration?: StringValuedMap;
  readonly updateSingleCardinalityProperties?: typeof Schema_Boolean.Type;
  readonly queueRequest?: typeof Schema_Boolean.Type;
  readonly dependencies?: ReadonlyArray<typeof Schema_String.Type>;
  readonly userProvidedEdgeIds?: typeof Schema_Boolean.Type;
  readonly edgeOnlyLoad?: typeof Schema_Boolean.Type;
};

export const StartMLModelTrainingJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      previousModelTrainingJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      dataProcessingJobId: Schema_String,
      trainModelS3Location: Schema_String,
      sagemakerIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      neptuneIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      baseProcessingInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      trainingInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      trainingInstanceVolumeSizeInGB: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      trainingTimeOutInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      maxHPONumberOfTrainingJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      maxHPOParallelTrainingJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      subnets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      volumeEncryptionKMSKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      s3OutputEncryptionKMSKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      enableManagedSpotTraining: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      customModelTrainingParameters: Schema_optionalKey(
        optionalRestJsonMember(CustomModelTrainingParameters),
      ),
    }),
);

export type StartMLModelTrainingJobInput = {
  readonly id?: typeof Schema_String.Type;
  readonly previousModelTrainingJobId?: typeof Schema_String.Type;
  readonly dataProcessingJobId: typeof Schema_String.Type;
  readonly trainModelS3Location: typeof Schema_String.Type;
  readonly sagemakerIamRoleArn?: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly baseProcessingInstanceType?: typeof Schema_String.Type;
  readonly trainingInstanceType?: typeof Schema_String.Type;
  readonly trainingInstanceVolumeSizeInGB?: typeof Schema_Number.Type;
  readonly trainingTimeOutInSeconds?: typeof Schema_Number.Type;
  readonly maxHPONumberOfTrainingJobs?: typeof Schema_Number.Type;
  readonly maxHPOParallelTrainingJobs?: typeof Schema_Number.Type;
  readonly subnets?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly volumeEncryptionKMSKey?: typeof Schema_String.Type;
  readonly s3OutputEncryptionKMSKey?: typeof Schema_String.Type;
  readonly enableManagedSpotTraining?: typeof Schema_Boolean.Type;
  readonly customModelTrainingParameters?: CustomModelTrainingParameters;
};

export const StartMLModelTransformJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dataProcessingJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      mlModelTrainingJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      trainingJobName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      modelTransformOutputS3Location: Schema_String,
      sagemakerIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      neptuneIamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      customModelTransformParameters: Schema_optionalKey(
        optionalRestJsonMember(CustomModelTransformParameters),
      ),
      baseProcessingInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      baseProcessingInstanceVolumeSizeInGB: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      subnets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      volumeEncryptionKMSKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      s3OutputEncryptionKMSKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type StartMLModelTransformJobInput = {
  readonly id?: typeof Schema_String.Type;
  readonly dataProcessingJobId?: typeof Schema_String.Type;
  readonly mlModelTrainingJobId?: typeof Schema_String.Type;
  readonly trainingJobName?: typeof Schema_String.Type;
  readonly modelTransformOutputS3Location: typeof Schema_String.Type;
  readonly sagemakerIamRoleArn?: typeof Schema_String.Type;
  readonly neptuneIamRoleArn?: typeof Schema_String.Type;
  readonly customModelTransformParameters?: CustomModelTransformParameters;
  readonly baseProcessingInstanceType?: typeof Schema_String.Type;
  readonly baseProcessingInstanceVolumeSizeInGB?: typeof Schema_Number.Type;
  readonly subnets?: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly volumeEncryptionKMSKey?: typeof Schema_String.Type;
  readonly s3OutputEncryptionKMSKey?: typeof Schema_String.Type;
};

export const Statistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoCompute: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    statisticsId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    date: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    note: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    signatureInfo: Schema_optionalKey(
      optionalRestJsonMember(StatisticsSummary),
    ),
  }).annotate({ identifier: "Statistics" }),
);

export type Statistics = {
  readonly autoCompute?: typeof Schema_Boolean.Type;
  readonly active?: typeof Schema_Boolean.Type;
  readonly statisticsId?: typeof Schema_String.Type;
  readonly date?: typeof Schema_String.Type;
  readonly note?: typeof Schema_String.Type;
  readonly signatureInfo?: StatisticsSummary;
};

export const PropertygraphRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitTimestamp: Schema_Number.check(Schema_isFinite()),
    eventId: StringValuedMap,
    data: PropertygraphData,
    op: Schema_String,
    isLastOp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PropertygraphRecord" }),
);

export type PropertygraphRecord = {
  readonly commitTimestamp: typeof Schema_Number.Type;
  readonly eventId: StringValuedMap;
  readonly data: PropertygraphData;
  readonly op: typeof Schema_String.Type;
  readonly isLastOp?: typeof Schema_Boolean.Type;
};

export const SparqlRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commitTimestamp: Schema_Number.check(Schema_isFinite()),
    eventId: StringValuedMap,
    data: SparqlData,
    op: Schema_String,
    isLastOp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SparqlRecord" }),
);

export type SparqlRecord = {
  readonly commitTimestamp: typeof Schema_Number.Type;
  readonly eventId: StringValuedMap;
  readonly data: SparqlData;
  readonly op: typeof Schema_String.Type;
  readonly isLastOp?: typeof Schema_Boolean.Type;
};

export const PropertygraphSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numNodeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    edgeLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    numNodeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numEdgeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    edgeProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    totalNodePropertyValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalEdgePropertyValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nodeStructures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeStructure)),
    ),
    edgeStructures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EdgeStructure)),
    ),
  }).annotate({ identifier: "PropertygraphSummary" }),
);

export type PropertygraphSummary = {
  readonly numNodes?: typeof Schema_Number.Type;
  readonly numEdges?: typeof Schema_Number.Type;
  readonly numNodeLabels?: typeof Schema_Number.Type;
  readonly numEdgeLabels?: typeof Schema_Number.Type;
  readonly nodeLabels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly edgeLabels?: ReadonlyArray<typeof Schema_String.Type>;
  readonly numNodeProperties?: typeof Schema_Number.Type;
  readonly numEdgeProperties?: typeof Schema_Number.Type;
  readonly nodeProperties?: ReadonlyArray<LongValuedMap>;
  readonly edgeProperties?: ReadonlyArray<LongValuedMap>;
  readonly totalNodePropertyValues?: typeof Schema_Number.Type;
  readonly totalEdgePropertyValues?: typeof Schema_Number.Type;
  readonly nodeStructures?: ReadonlyArray<NodeStructure>;
  readonly edgeStructures?: ReadonlyArray<EdgeStructure>;
};

export const RDFGraphSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numDistinctSubjects: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numDistinctPredicates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numQuads: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numClasses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    classes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    predicates: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LongValuedMap)),
    ),
    subjectStructures: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SubjectStructure)),
    ),
  }).annotate({ identifier: "RDFGraphSummary" }),
);

export type RDFGraphSummary = {
  readonly numDistinctSubjects?: typeof Schema_Number.Type;
  readonly numDistinctPredicates?: typeof Schema_Number.Type;
  readonly numQuads?: typeof Schema_Number.Type;
  readonly numClasses?: typeof Schema_Number.Type;
  readonly classes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly predicates?: ReadonlyArray<LongValuedMap>;
  readonly subjectStructures?: ReadonlyArray<SubjectStructure>;
};

export const ListGremlinQueriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      acceptedQueryCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      runningQueryCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      queries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GremlinQueryStatus)),
      ),
    }),
  );

export type ListGremlinQueriesResponseContent = {
  readonly acceptedQueryCount?: typeof Schema_Number.Type;
  readonly runningQueryCount?: typeof Schema_Number.Type;
  readonly queries?: ReadonlyArray<GremlinQueryStatus>;
};

export const ListOpenCypherQueriesResponseContent =
  ListGremlinQueriesResponseContent;

export type ListOpenCypherQueriesResponseContent = {
  readonly acceptedQueryCount?: typeof Schema_Number.Type;
  readonly runningQueryCount?: typeof Schema_Number.Type;
  readonly queries?: ReadonlyArray<GremlinQueryStatus>;
};

export const QuadsIndexesInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RDF: Schema_optionalKey(optionalRestJsonMember(QuadsInfo)),
    PG: Schema_optionalKey(optionalRestJsonMember(QuadsInfo)),
  }).annotate({ identifier: "QuadsIndexesInfo" }),
);

export type QuadsIndexesInfo = {
  readonly RDF?: QuadsInfo;
  readonly PG?: QuadsInfo;
};

export const GetPropertygraphStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_String,
      payload: Statistics,
    }),
  );

export type GetPropertygraphStatisticsResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload: Statistics;
};

export const GetSparqlStatisticsResponseContent =
  GetPropertygraphStatisticsResponseContent;

export type GetSparqlStatisticsResponseContent = {
  readonly status: typeof Schema_String.Type;
  readonly payload: Statistics;
};

export const GetPropertygraphStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lastEventId: StringValuedMap,
      lastTrxTimestamp: Schema_Number.check(Schema_isFinite()),
      format: Schema_String,
      records: Schema_Array(PropertygraphRecord),
      totalRecords: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetPropertygraphStreamResponseContent = {
  readonly lastEventId: StringValuedMap;
  readonly lastTrxTimestamp: typeof Schema_Number.Type;
  readonly format: typeof Schema_String.Type;
  readonly records: ReadonlyArray<PropertygraphRecord>;
  readonly totalRecords: typeof Schema_Number.Type;
};

export const GetSparqlStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lastEventId: StringValuedMap,
      lastTrxTimestamp: Schema_Number.check(Schema_isFinite()),
      format: Schema_String,
      records: Schema_Array(SparqlRecord),
      totalRecords: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetSparqlStreamResponseContent = {
  readonly lastEventId: StringValuedMap;
  readonly lastTrxTimestamp: typeof Schema_Number.Type;
  readonly format: typeof Schema_String.Type;
  readonly records: ReadonlyArray<SparqlRecord>;
  readonly totalRecords: typeof Schema_Number.Type;
};

export const PropertygraphSummaryValueMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      lastStatisticsComputationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      graphSummary: Schema_optionalKey(
        optionalRestJsonMember(PropertygraphSummary),
      ),
    }).annotate({ identifier: "PropertygraphSummaryValueMap" }),
);

export type PropertygraphSummaryValueMap = {
  readonly version?: typeof Schema_String.Type;
  readonly lastStatisticsComputationTime?: typeof Schema_String.Type;
  readonly graphSummary?: PropertygraphSummary;
};

export const RDFGraphSummaryValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastStatisticsComputationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    graphSummary: Schema_optionalKey(optionalRestJsonMember(RDFGraphSummary)),
  }).annotate({ identifier: "RDFGraphSummaryValueMap" }),
);

export type RDFGraphSummaryValueMap = {
  readonly version?: typeof Schema_String.Type;
  readonly lastStatisticsComputationTime?: typeof Schema_String.Type;
  readonly graphSummary?: RDFGraphSummary;
};

export const GetStorageInfoResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalStorageBytesUsed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      quads: Schema_optionalKey(optionalRestJsonMember(QuadsIndexesInfo)),
      dictionaries: Schema_optionalKey(
        optionalRestJsonMember(DictionariesInfo),
      ),
      undoLogs: Schema_optionalKey(optionalRestJsonMember(UndoLogsMetrics)),
      streams: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
      dfeStatistics: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
      schema: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
      internals: Schema_optionalKey(optionalRestJsonMember(StorageMetrics)),
    }),
);

export type GetStorageInfoResponseContent = {
  readonly totalStorageBytesUsed?: typeof Schema_Number.Type;
  readonly quads?: QuadsIndexesInfo;
  readonly dictionaries?: DictionariesInfo;
  readonly undoLogs?: UndoLogsMetrics;
  readonly streams?: StorageMetrics;
  readonly dfeStatistics?: StorageMetrics;
  readonly schema?: StorageMetrics;
  readonly internals?: StorageMetrics;
};

export const GetPropertygraphSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      payload: Schema_optionalKey(
        optionalRestJsonMember(PropertygraphSummaryValueMap),
      ),
    }),
  );

export type GetPropertygraphSummaryResponseContent = {
  readonly payload?: PropertygraphSummaryValueMap;
};

export const GetRDFGraphSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      payload: Schema_optionalKey(
        optionalRestJsonMember(RDFGraphSummaryValueMap),
      ),
    }),
  );

export type GetRDFGraphSummaryResponseContent = {
  readonly payload?: RDFGraphSummaryValueMap;
};
