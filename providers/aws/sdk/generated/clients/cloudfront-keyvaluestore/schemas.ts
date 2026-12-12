// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const DeleteKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KvsARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    IfMatch: Schema_String,
  }),
);

export type DeleteKeyRequest = typeof DeleteKeyRequest.Type;

export const DeleteKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ItemCount: Schema_Number.check(Schema_isFinite()),
    TotalSizeInBytes: Schema_Number.check(Schema_isFinite()),
  }),
);

export type DeleteKeyResponseContent = typeof DeleteKeyResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DescribeKeyValueStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KvsARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
);

export type DescribeKeyValueStoreRequest =
  typeof DescribeKeyValueStoreRequest.Type;

export const DescribeKeyValueStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ItemCount: Schema_Number.check(Schema_isFinite()),
      TotalSizeInBytes: Schema_Number.check(Schema_isFinite()),
      KvsARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      Created: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastModified: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeKeyValueStoreResponseContent =
  typeof DescribeKeyValueStoreResponseContent.Type;

export const GetKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KvsARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }),
);

export type GetKeyRequest = typeof GetKeyRequest.Type;

export const GetKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Value: Schema_String.annotate({ format: "password" }),
    ItemCount: Schema_Number.check(Schema_isFinite()),
    TotalSizeInBytes: Schema_Number.check(Schema_isFinite()),
  }),
);

export type GetKeyResponseContent = typeof GetKeyResponseContent.Type;

export const ListKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KvsARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListKeysRequest = typeof ListKeysRequest.Type;

export const PutKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Value: Schema_String.annotate({ format: "password" }),
    KvsARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    IfMatch: Schema_String,
  }),
);

export type PutKeyRequest = typeof PutKeyRequest.Type;

export const PutKeyResponseContent = DeleteKeyResponseContent;

export type PutKeyResponseContent = typeof PutKeyResponseContent.Type;

export const UpdateKeysResponseContent = DeleteKeyResponseContent;

export type UpdateKeysResponseContent = typeof UpdateKeysResponseContent.Type;

export const ListKeysResponseListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Value: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "ListKeysResponseListItem" }),
);

export type ListKeysResponseListItem = typeof ListKeysResponseListItem.Type;

export const PutKeyRequestListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Value: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "PutKeyRequestListItem" }),
);

export type PutKeyRequestListItem = typeof PutKeyRequestListItem.Type;

export const DeleteKeyRequestListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "DeleteKeyRequestListItem" }),
);

export type DeleteKeyRequestListItem = typeof DeleteKeyRequestListItem.Type;

export const ListKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListKeysResponseListItem)),
    ),
  }),
);

export type ListKeysResponseContent = typeof ListKeysResponseContent.Type;

export const UpdateKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KvsARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    IfMatch: Schema_String,
    Puts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PutKeyRequestListItem).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    Deletes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeleteKeyRequestListItem).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateKeysRequest = typeof UpdateKeysRequest.Type;
