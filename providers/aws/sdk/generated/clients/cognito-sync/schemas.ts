// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:sns:[-0-9a-z]+:\\d+:app\\/[A-Z_]+\\/[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:iam::\\d+:role\\/", "u")),
);

export const BulkPublishRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
  }),
);

export type BulkPublishRequest = typeof BulkPublishRequest.Type;

export const BulkPublishResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type BulkPublishResponseContent = typeof BulkPublishResponseContent.Type;

export const AlreadyStreamedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AlreadyStreamedException = typeof AlreadyStreamedException.Type;

export const DuplicateRequestException = AlreadyStreamedException;

export type DuplicateRequestException = typeof DuplicateRequestException.Type;

export const InternalErrorException = AlreadyStreamedException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const InvalidParameterException = AlreadyStreamedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const NotAuthorizedException = AlreadyStreamedException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const ResourceNotFoundException = AlreadyStreamedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    IdentityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    DatasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDatasetRequest = typeof DeleteDatasetRequest.Type;

export const ResourceConflictException = AlreadyStreamedException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const TooManyRequestsException = AlreadyStreamedException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const DescribeDatasetRequest = DeleteDatasetRequest;

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const DescribeIdentityPoolUsageRequest = BulkPublishRequest;

export type DescribeIdentityPoolUsageRequest =
  typeof DescribeIdentityPoolUsageRequest.Type;

export const DescribeIdentityUsageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentityPoolId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(55),
        schemaPattern,
      ),
      IdentityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(55),
        schemaPattern,
      ),
    }),
);

export type DescribeIdentityUsageRequest =
  typeof DescribeIdentityUsageRequest.Type;

export const GetBulkPublishDetailsRequest = BulkPublishRequest;

export type GetBulkPublishDetailsRequest =
  typeof GetBulkPublishDetailsRequest.Type;

export const GetCognitoEventsRequest = BulkPublishRequest;

export type GetCognitoEventsRequest = typeof GetCognitoEventsRequest.Type;

export const GetIdentityPoolConfigurationRequest = BulkPublishRequest;

export type GetIdentityPoolConfigurationRequest =
  typeof GetIdentityPoolConfigurationRequest.Type;

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    IdentityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const ListIdentityPoolUsageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListIdentityPoolUsageRequest =
  typeof ListIdentityPoolUsageRequest.Type;

export const ListRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    IdentityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    DatasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    LastSyncCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SyncSessionToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRecordsRequest = typeof ListRecordsRequest.Type;

export const RegisterDeviceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
);

export type RegisterDeviceResponseContent =
  typeof RegisterDeviceResponseContent.Type;

export const InvalidConfigurationException = AlreadyStreamedException;

export type InvalidConfigurationException =
  typeof InvalidConfigurationException.Type;

export const ConcurrentModificationException = AlreadyStreamedException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const SubscribeToDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    IdentityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    DatasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type SubscribeToDatasetRequest = typeof SubscribeToDatasetRequest.Type;

export const UnsubscribeFromDatasetRequest = SubscribeToDatasetRequest;

export type UnsubscribeFromDatasetRequest =
  typeof UnsubscribeFromDatasetRequest.Type;

export const InvalidLambdaFunctionOutputException = AlreadyStreamedException;

export type InvalidLambdaFunctionOutputException =
  typeof InvalidLambdaFunctionOutputException.Type;

export const LambdaThrottledException = AlreadyStreamedException;

export type LambdaThrottledException = typeof LambdaThrottledException.Type;

export const LimitExceededException = AlreadyStreamedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const Dataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern,
        ),
      ),
    ),
    DatasetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DataStorage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NumRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Dataset" }),
);

export type Dataset = typeof Dataset.Type;

export const IdentityPoolUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern,
        ),
      ),
    ),
    SyncSessionsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DataStorage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IdentityPoolUsage" }),
);

export type IdentityPoolUsage = typeof IdentityPoolUsage.Type;

export const IdentityUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern,
        ),
      ),
    ),
    IdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(55),
          schemaPattern,
        ),
      ),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DatasetCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    DataStorage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IdentityUsage" }),
);

export type IdentityUsage = typeof IdentityUsage.Type;

export const BulkPublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BulkPublishStatus" }),
);

export type BulkPublishStatus = typeof BulkPublishStatus.Type;

export const Events = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Events",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Events = typeof Events.Type;

export const PushSync = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "PushSync" }),
);

export type PushSync = typeof PushSync.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1048575),
        ),
      ),
    ),
    SyncCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DeviceLastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Platform" }),
);

export type Platform = typeof Platform.Type;

export const StreamingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamingStatus" }),
);

export type StreamingStatus = typeof StreamingStatus.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const DeleteDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Dataset: Schema_optionalKey(optionalRestJsonMember(Dataset)),
    }),
);

export type DeleteDatasetResponseContent =
  typeof DeleteDatasetResponseContent.Type;

export const DescribeDatasetResponseContent = DeleteDatasetResponseContent;

export type DescribeDatasetResponseContent =
  typeof DescribeDatasetResponseContent.Type;

export const ListDatasetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Datasets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Dataset)),
      ),
      Count: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDatasetsResponseContent =
  typeof ListDatasetsResponseContent.Type;

export const DescribeIdentityPoolUsageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityPoolUsage: Schema_optionalKey(
        optionalRestJsonMember(IdentityPoolUsage),
      ),
    }),
  );

export type DescribeIdentityPoolUsageResponseContent =
  typeof DescribeIdentityPoolUsageResponseContent.Type;

export const ListIdentityPoolUsageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityPoolUsages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityPoolUsage)),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Count: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityPoolUsageResponseContent =
  typeof ListIdentityPoolUsageResponseContent.Type;

export const DescribeIdentityUsageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityUsage: Schema_optionalKey(optionalRestJsonMember(IdentityUsage)),
    }),
  );

export type DescribeIdentityUsageResponseContent =
  typeof DescribeIdentityUsageResponseContent.Type;

export const GetBulkPublishDetailsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityPoolId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(55),
            schemaPattern,
          ),
        ),
      ),
      BulkPublishStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BulkPublishCompleteTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      BulkPublishStatus: Schema_optionalKey(
        optionalRestJsonMember(BulkPublishStatus),
      ),
      FailureMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBulkPublishDetailsResponseContent =
  typeof GetBulkPublishDetailsResponseContent.Type;

export const GetCognitoEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Events: Schema_optionalKey(optionalRestJsonMember(Events)),
    }),
);

export type GetCognitoEventsResponseContent =
  typeof GetCognitoEventsResponseContent.Type;

export const SetCognitoEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    Events: Events,
  }),
);

export type SetCognitoEventsRequest = typeof SetCognitoEventsRequest.Type;

export const ListRecordsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Records: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Record1))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    DatasetSyncCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastModifiedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MergedDatasetNames: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    DatasetExists: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DatasetDeletedAfterRequestedSyncCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SyncSessionToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRecordsResponseContent = typeof ListRecordsResponseContent.Type;

export const UpdateRecordsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Records: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Record1)),
      ),
    }),
);

export type UpdateRecordsResponseContent =
  typeof UpdateRecordsResponseContent.Type;

export const RegisterDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    IdentityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    Platform: Platform,
    Token: Schema_String,
  }),
);

export type RegisterDeviceRequest = typeof RegisterDeviceRequest.Type;

export const CognitoStreams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    StreamingStatus: Schema_optionalKey(
      optionalRestJsonMember(StreamingStatus),
    ),
  }).annotate({ identifier: "CognitoStreams" }),
);

export type CognitoStreams = typeof CognitoStreams.Type;

export const RecordPatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Op: Operation,
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1048575),
        ),
      ),
    ),
    SyncCount: Schema_Number.check(Schema_isFinite()),
    DeviceLastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RecordPatch" }),
);

export type RecordPatch = typeof RecordPatch.Type;

export const GetIdentityPoolConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityPoolId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(55),
            schemaPattern,
          ),
        ),
      ),
      PushSync: Schema_optionalKey(optionalRestJsonMember(PushSync)),
      CognitoStreams: Schema_optionalKey(
        optionalRestJsonMember(CognitoStreams),
      ),
    }),
  );

export type GetIdentityPoolConfigurationResponseContent =
  typeof GetIdentityPoolConfigurationResponseContent.Type;

export const SetIdentityPoolConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityPoolId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(55),
        schemaPattern,
      ),
      PushSync: Schema_optionalKey(optionalRestJsonMember(PushSync)),
      CognitoStreams: Schema_optionalKey(
        optionalRestJsonMember(CognitoStreams),
      ),
    }),
  );

export type SetIdentityPoolConfigurationRequest =
  typeof SetIdentityPoolConfigurationRequest.Type;

export const SetIdentityPoolConfigurationResponseContent =
  GetIdentityPoolConfigurationResponseContent;

export type SetIdentityPoolConfigurationResponseContent =
  typeof SetIdentityPoolConfigurationResponseContent.Type;

export const UpdateRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityPoolId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    IdentityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(55),
      schemaPattern,
    ),
    DatasetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    RecordPatches: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecordPatch)),
    ),
    SyncSessionToken: Schema_String,
    ClientContext: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateRecordsRequest = typeof UpdateRecordsRequest.Type;
