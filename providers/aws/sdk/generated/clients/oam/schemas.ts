// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_:\\.\\-\\/]{0,2047}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]{1,255}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:(\\w|-)+:oam:.+:.+:.+", "u")),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    amznErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServiceFault = ConflictException;

export type InternalServiceFault = typeof InternalServiceFault.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    amznErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const MissingRequiredParameterException = InvalidParameterException;

export type MissingRequiredParameterException =
  typeof MissingRequiredParameterException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(schemaPattern),
  }),
);

export type DeleteLinkInput = typeof DeleteLinkInput.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteSinkInput = DeleteLinkInput;

export type DeleteSinkInput = typeof DeleteSinkInput.Type;

export const GetLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(schemaPattern),
    IncludeTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetLinkInput = typeof GetLinkInput.Type;

export const GetSinkInput = GetLinkInput;

export type GetSinkInput = typeof GetSinkInput.Type;

export const GetSinkPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SinkIdentifier: Schema_String.check(schemaPattern),
  }),
);

export type GetSinkPolicyInput = typeof GetSinkPolicyInput.Type;

export const GetSinkPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SinkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SinkId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetSinkPolicyResponseContent =
  typeof GetSinkPolicyResponseContent.Type;

export const ListAttachedLinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    SinkIdentifier: Schema_String.check(schemaPattern),
  }),
);

export type ListAttachedLinksInput = typeof ListAttachedLinksInput.Type;

export const ListLinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLinksInput = typeof ListLinksInput.Type;

export const ListSinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSinksInput = typeof ListSinksInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_3),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const PutSinkPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SinkIdentifier: Schema_String.check(schemaPattern),
    Policy: Schema_String,
  }),
);

export type PutSinkPolicyInput = typeof PutSinkPolicyInput.Type;

export const PutSinkPolicyResponseContent = GetSinkPolicyResponseContent;

export type PutSinkPolicyResponseContent =
  typeof PutSinkPolicyResponseContent.Type;

export const TooManyTagsException = ValidationException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_3),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const TagMapInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMapInput",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMapInput = typeof TagMapInput.Type;

export const TagMapOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMapOutput",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMapOutput = typeof TagMapOutput.Type;

export const ListAttachedLinksItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LinkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ListAttachedLinksItem" }),
);

export type ListAttachedLinksItem = typeof ListAttachedLinksItem.Type;

export const ListLinksItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SinkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListLinksItem" }),
);

export type ListLinksItem = typeof ListLinksItem.Type;

export const ListSinksItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListSinksItem" }),
);

export type ListSinksItem = typeof ListSinksItem.Type;

export const LogGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
  }).annotate({ identifier: "LogGroupConfiguration" }),
);

export type LogGroupConfiguration = typeof LogGroupConfiguration.Type;

export const MetricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
  }).annotate({ identifier: "MetricConfiguration" }),
);

export type MetricConfiguration = typeof MetricConfiguration.Type;

export const CreateSinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_2),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
  }),
);

export type CreateSinkInput = typeof CreateSinkInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_3),
    Tags: TagMapInput,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateSinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
  }),
);

export type CreateSinkResponseContent = typeof CreateSinkResponseContent.Type;

export const GetSinkResponseContent = CreateSinkResponseContent;

export type GetSinkResponseContent = typeof GetSinkResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const ListAttachedLinksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_Array(ListAttachedLinksItem),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAttachedLinksResponseContent =
  typeof ListAttachedLinksResponseContent.Type;

export const ListLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_Array(ListLinksItem),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLinksResponseContent = typeof ListLinksResponseContent.Type;

export const ListSinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Items: Schema_Array(ListSinksItem),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSinksResponseContent = typeof ListSinksResponseContent.Type;

export const LinkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogGroupConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogGroupConfiguration),
    ),
    MetricConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MetricConfiguration),
    ),
  }).annotate({ identifier: "LinkConfiguration" }),
);

export type LinkConfiguration = typeof LinkConfiguration.Type;

export const CreateLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelTemplate: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    ResourceTypes: Schema_Array(ResourceType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    SinkIdentifier: Schema_String.check(schemaPattern),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapInput)),
    LinkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LinkConfiguration),
    ),
  }),
);

export type CreateLinkInput = typeof CreateLinkInput.Type;

export const CreateLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LabelTemplate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SinkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
    LinkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LinkConfiguration),
    ),
  }),
);

export type CreateLinkResponseContent = typeof CreateLinkResponseContent.Type;

export const GetLinkResponseContent = CreateLinkResponseContent;

export type GetLinkResponseContent = typeof GetLinkResponseContent.Type;

export const UpdateLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(schemaPattern),
    ResourceTypes: Schema_Array(ResourceType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    LinkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LinkConfiguration),
    ),
    IncludeTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateLinkInput = typeof UpdateLinkInput.Type;

export const UpdateLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LabelTemplate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SinkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMapOutput)),
    LinkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LinkConfiguration),
    ),
  }),
);

export type UpdateLinkResponseContent = typeof UpdateLinkResponseContent.Type;
