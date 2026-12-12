// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^snap-[0-9a-f]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws[a-z\\-]*:kms:.*:[0-9]{12}:key\\/", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const GetSnapshotBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    BlockIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    BlockToken: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type GetSnapshotBlockRequest = typeof GetSnapshotBlockRequest.Type;

export const ListChangedBlocksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FirstSnapshotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    SecondSnapshotId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    StartingBlockIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }),
);

export type ListChangedBlocksRequest = typeof ListChangedBlocksRequest.Type;

export const ListSnapshotBlocksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    StartingBlockIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }),
);

export type ListSnapshotBlocksRequest = typeof ListSnapshotBlocksRequest.Type;

export const ConcurrentLimitExceededException = InternalServerException;

export type ConcurrentLimitExceededException =
  typeof ConcurrentLimitExceededException.Type;

export const ConflictException = InternalServerException;

export type ConflictException = typeof ConflictException.Type;

export const ChecksumAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "ChecksumAlgorithm" }),
  ),
);

export type ChecksumAlgorithm = typeof ChecksumAlgorithm.Type;

export const ChecksumAggregationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "ChecksumAggregationMethod" }),
  ),
);

export type ChecksumAggregationMethod = typeof ChecksumAggregationMethod.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32).annotate({ identifier: "Status" }),
  ),
);

export type Status = typeof Status.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const RequestThrottledExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RequestThrottledExceptionReason" }),
);

export type RequestThrottledExceptionReason =
  typeof RequestThrottledExceptionReason.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ResourceNotFoundExceptionReason" }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ServiceQuotaExceededExceptionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceQuotaExceededExceptionReason",
    }),
  );

export type ServiceQuotaExceededExceptionReason =
  typeof ServiceQuotaExceededExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ChangedBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    FirstBlockToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SecondBlockToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ChangedBlock", format: "password" }),
);

export type ChangedBlock = typeof ChangedBlock.Type;

export const Block = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    BlockToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Block" }),
);

export type Block = typeof Block.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(127),
          schemaPattern_3,
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SSEType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SSEType" }),
);

export type SSEType = typeof SSEType.Type;

export const GetSnapshotBlockResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataLength: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    BlockData: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    Checksum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ChecksumAlgorithm: Schema_optionalKey(
      optionalRestJsonMember(ChecksumAlgorithm),
    ),
  }),
);

export type GetSnapshotBlockResponse = typeof GetSnapshotBlockResponse.Type;

export const PutSnapshotBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    BlockIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    BlockData: AwsUploadBody,
    DataLength: Schema_Number.check(Schema_isFinite()),
    Progress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    Checksum: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ChecksumAlgorithm: ChecksumAlgorithm,
  }),
);

export type PutSnapshotBlockRequest = typeof PutSnapshotBlockRequest.Type;

export const CompleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    ChangedBlocksCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Checksum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ChecksumAlgorithm: Schema_optionalKey(
      optionalRestJsonMember(ChecksumAlgorithm),
    ),
    ChecksumAggregationMethod: Schema_optionalKey(
      optionalRestJsonMember(ChecksumAggregationMethod),
    ),
  }),
);

export type CompleteSnapshotRequest = typeof CompleteSnapshotRequest.Type;

export const CompleteSnapshotResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    }),
);

export type CompleteSnapshotResponseContent =
  typeof CompleteSnapshotResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Reason: AccessDeniedExceptionReason,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const RequestThrottledException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(RequestThrottledExceptionReason),
    ),
  }),
);

export type RequestThrottledException = typeof RequestThrottledException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ResourceNotFoundExceptionReason),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Reason: Schema_optionalKey(
        optionalRestJsonMember(ServiceQuotaExceededExceptionReason),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListChangedBlocksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChangedBlocks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChangedBlock)),
      ),
      ExpiryTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VolumeSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      BlockSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListChangedBlocksResponseContent =
  typeof ListChangedBlocksResponseContent.Type;

export const ListSnapshotBlocksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Blocks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Block).annotate({ format: "password" }),
        ),
      ),
      ExpiryTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VolumeSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      BlockSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListSnapshotBlocksResponseContent =
  typeof ListSnapshotBlocksResponseContent.Type;

export const StartSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeSize: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ParentSnapshotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    Encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(4320).annotate({
            expected: "a value less than or equal to 4320",
          }),
        ),
      ),
    ),
  }),
);

export type StartSnapshotRequest = typeof StartSnapshotRequest.Type;

export const StartSnapshotResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      SnapshotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      OwnerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(24),
            schemaPattern_6,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VolumeSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      BlockSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ParentSnapshotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      SseType: Schema_optionalKey(optionalRestJsonMember(SSEType)),
    }),
);

export type StartSnapshotResponseContent =
  typeof StartSnapshotResponseContent.Type;
