// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9_\\.\\-~]+\\/){0,10}[A-Za-z0-9_\\.\\-~]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ \\w:\\.\\?-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^bytes=(?:\\d+-\\d*|\\d*-\\d+)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^bytes=\\d+-\\d+\\/\\d+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-\\/\\.\\+]{1,255}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Fa-f]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\/?(?:[A-Za-z0-9_\\.\\-~]+\\/){0,10}(?:[A-Za-z0-9_\\.\\-~]+)?\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Fa-f]{64}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\.\\-~]+$", "u")),
);

export const DeleteObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(900),
      schemaPattern,
    ),
  }),
);

export type DeleteObjectRequest = typeof DeleteObjectRequest.Type;

export const ContainerNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ContainerNotFoundException = typeof ContainerNotFoundException.Type;

export const InternalServerError = ContainerNotFoundException;

export type InternalServerError = typeof InternalServerError.Type;

export const ObjectNotFoundException = ContainerNotFoundException;

export type ObjectNotFoundException = typeof ObjectNotFoundException.Type;

export const DescribeObjectRequest = DeleteObjectRequest;

export type DescribeObjectRequest = typeof DescribeObjectRequest.Type;

export const GetObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(900),
      schemaPattern,
    ),
    Range: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetObjectRequest = typeof GetObjectRequest.Type;

export const GetObjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    CacheControl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ContentRange: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    ContentLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusCode: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
  }),
);

export type GetObjectResponse = typeof GetObjectResponse.Type;

export const RequestedRangeNotSatisfiableException = ContainerNotFoundException;

export type RequestedRangeNotSatisfiableException =
  typeof RequestedRangeNotSatisfiableException.Type;

export const ListItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(900),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListItemsRequest = typeof ListItemsRequest.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16).annotate({ identifier: "StorageClass" }),
  ),
);

export type StorageClass = typeof StorageClass.Type;

export const UploadAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16).annotate({ identifier: "UploadAvailability" }),
  ),
);

export type UploadAvailability = typeof UploadAvailability.Type;

export const ItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ItemType" }),
);

export type ItemType = typeof ItemType.Type;

export const PutObjectResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentSHA256: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    StorageClass: Schema_optionalKey(optionalRestJsonMember(StorageClass)),
  }),
);

export type PutObjectResponseContent = typeof PutObjectResponseContent.Type;

export const PutObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: AwsUploadBody,
    Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(900),
      schemaPattern,
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    CacheControl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StorageClass: Schema_optionalKey(optionalRestJsonMember(StorageClass)),
    UploadAvailability: Schema_optionalKey(
      optionalRestJsonMember(UploadAvailability),
    ),
  }),
);

export type PutObjectRequest = typeof PutObjectRequest.Type;

export const Item = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ItemType)),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    ContentLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Item" }),
);

export type Item = typeof Item.Type;

export const ListItemsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Item))),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListItemsResponseContent = typeof ListItemsResponseContent.Type;
