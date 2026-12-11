// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r \u00A0\u3000]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^aws:identitystore:[a-z]{1,20}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
      "u",
    ),
  ),
);

export const IdentityStoreId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(93).annotate({
      expected: "a string with at most 93 code points",
    }),
    schemaPattern.annotate({ identifier: "IdentityStoreId" }),
  ),
);

export type IdentityStoreId = typeof IdentityStoreId.Type;

export const GroupDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_2.annotate({ identifier: "GroupDisplayName" }),
  ),
);

export type GroupDisplayName = typeof GroupDisplayName.Type;

export const SensitiveStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_2.annotate({ identifier: "SensitiveStringType" }),
  ),
);

export type SensitiveStringType = typeof SensitiveStringType.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ResourceRevision" }),
  ),
);

export type ResourceRevision = typeof ResourceRevision.Type;

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_6.annotate({ identifier: "RequestId" }),
  ),
);

export type RequestId = typeof RequestId.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("KMS_INVALID_ARN"),
    Schema.Literal("KMS_INVALID_KEY_USAGE"),
    Schema.Literal("KMS_INVALID_STATE"),
    Schema.Literal("KMS_DISABLED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("KMS_ACCESS_DENIED").annotate({
      identifier: "AccessDeniedExceptionReason",
    }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GROUP"),
    Schema.Literal("USER"),
    Schema.Literal("IDENTITY_STORE"),
    Schema.Literal("GROUP_MEMBERSHIP"),
    Schema.Literal("RESOURCE_POLICY"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("KMS_KEY_NOT_FOUND").annotate({
      identifier: "ResourceNotFoundExceptionReason",
    }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNIQUENESS_CONSTRAINT_VIOLATION"),
    Schema.Literal("CONCURRENT_MODIFICATION"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ThrottlingExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("KMS_THROTTLING").annotate({
    identifier: "ThrottlingExceptionReason",
  }),
);

export type ThrottlingExceptionReason = typeof ThrottlingExceptionReason.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_7.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const Extensions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "Extensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Extensions = typeof Extensions.Type;

export const IdentityStoreArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(62).annotate({
      expected: "a string with at least 62 code points",
    }),
    Schema.isMaxCodePoints(93).annotate({
      expected: "a string with at most 93 code points",
    }),
    schemaPattern_9.annotate({ identifier: "IdentityStoreArn" }),
  ),
);

export type IdentityStoreArn = typeof IdentityStoreArn.Type;

export const ExtensionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_8.annotate({ identifier: "ExtensionName" }),
  ),
);

export type ExtensionName = typeof ExtensionName.Type;

export const UserStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "UserStatus" }),
);

export type UserStatus = typeof UserStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(65535).annotate({
      expected: "a string with at most 65535 code points",
    }),
    schemaPattern_10.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ExternalIdIssuer = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_7.annotate({ identifier: "ExternalIdIssuer" }),
  ),
);

export type ExternalIdIssuer = typeof ExternalIdIssuer.Type;

export const ExternalIdIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_7.annotate({ identifier: "ExternalIdIdentifier" }),
  ),
);

export type ExternalIdIdentifier = typeof ExternalIdIdentifier.Type;

export const VpcIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(21).annotate({
      expected: "a string with at most 21 code points",
    }),
    schemaPattern_11.annotate({ identifier: "VpcIdType" }),
  ),
);

export type VpcIdType = typeof VpcIdType.Type;

export const IpCidrType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(43).annotate({
      expected: "a string with at most 43 code points",
    }),
    schemaPattern_12.annotate({ identifier: "IpCidrType" }),
  ),
);

export type IpCidrType = typeof IpCidrType.Type;

export const AttributePath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_13.annotate({ identifier: "AttributePath" }),
  ),
);

export type AttributePath = typeof AttributePath.Type;

export const DescribeIdentityStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
    }),
);

export type DescribeIdentityStoreRequest =
  typeof DescribeIdentityStoreRequest.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    DisplayName: Schema.optionalKey(GroupDisplayName),
    Description: Schema.optionalKey(SensitiveStringType),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Formatted: Schema.optionalKey(SensitiveStringType),
    FamilyName: Schema.optionalKey(SensitiveStringType),
    GivenName: Schema.optionalKey(SensitiveStringType),
    MiddleName: Schema.optionalKey(SensitiveStringType),
    HonorificPrefix: Schema.optionalKey(SensitiveStringType),
    HonorificSuffix: Schema.optionalKey(SensitiveStringType),
  }).annotate({ identifier: "Name" }),
);

export type Name = typeof Name.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(SensitiveStringType),
    Type: Schema.optionalKey(SensitiveStringType),
    Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Email" }),
);

export type Email = typeof Email.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreetAddress: Schema.optionalKey(SensitiveStringType),
    Locality: Schema.optionalKey(SensitiveStringType),
    Region: Schema.optionalKey(SensitiveStringType),
    PostalCode: Schema.optionalKey(SensitiveStringType),
    Country: Schema.optionalKey(SensitiveStringType),
    Formatted: Schema.optionalKey(SensitiveStringType),
    Type: Schema.optionalKey(SensitiveStringType),
    Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(SensitiveStringType),
    Type: Schema.optionalKey(SensitiveStringType),
    Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PhoneNumber" }),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const Photo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: SensitiveStringType,
    Type: Schema.optionalKey(SensitiveStringType),
    Display: Schema.optionalKey(SensitiveStringType),
    Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Photo" }),
);

export type Photo = typeof Photo.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(SensitiveStringType),
    Type: Schema.optionalKey(SensitiveStringType),
    Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const DeleteGroupMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      MembershipId: ResourceId,
    }),
);

export type DeleteGroupMembershipRequest =
  typeof DeleteGroupMembershipRequest.Type;

export const DescribeGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
  }),
);

export type DescribeGroupRequest = typeof DescribeGroupRequest.Type;

export const DescribeGroupMembershipRequest = DeleteGroupMembershipRequest;

export type DescribeGroupMembershipRequest =
  typeof DescribeGroupMembershipRequest.Type;

export const MemberId = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        UserId: ResourceId,
      }).annotate({ title: "UserId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemberId" }),
);

export type MemberId = typeof MemberId.Type;

export const CreateGroupMembershipResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      MembershipId: ResourceId,
      MembershipArn: ResourceArn,
    }),
);

export type CreateGroupMembershipResponse =
  typeof CreateGroupMembershipResponse.Type;

export const GetGroupIdResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
  }),
);

export type GetGroupIdResponse = typeof GetGroupIdResponse.Type;

export const GetGroupMembershipIdResponse = CreateGroupMembershipResponse;

export type GetGroupMembershipIdResponse =
  typeof GetGroupMembershipIdResponse.Type;

export const GetUserIdResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
  }),
);

export type GetUserIdResponse = typeof GetUserIdResponse.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
    Revision: ResourceRevision,
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
    Revision: ResourceRevision,
  }),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    Revision: Schema.optionalKey(ResourceRevision),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    Revision: Schema.optionalKey(ResourceRevision),
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const UpdateGroupResponse = CreateGroupResponse;

export type UpdateGroupResponse = typeof UpdateGroupResponse.Type;

export const UpdateUserResponse = CreateUserResponse;

export type UpdateUserResponse = typeof UpdateUserResponse.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      RequestId: Schema.optionalKey(RequestId),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    RequestId: Schema.optionalKey(RequestId),
    RetryAfterSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    RequestId: Schema.optionalKey(RequestId),
    Reason: Schema.optionalKey(ValidationExceptionReason),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    RequestId: Schema.optionalKey(RequestId),
    Reason: Schema.optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(ResourceType),
    ResourceId: Schema.optionalKey(ResourceId),
    Reason: Schema.optionalKey(ResourceNotFoundExceptionReason),
    Message: Schema.optionalKey(Schema.String),
    RequestId: Schema.optionalKey(RequestId),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    RequestId: Schema.optionalKey(RequestId),
    Reason: Schema.optionalKey(ConflictExceptionReason),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    RequestId: Schema.optionalKey(RequestId),
    RetryAfterSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Reason: Schema.optionalKey(ThrottlingExceptionReason),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const UpdateIdentityStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      IdentityStoreArn: IdentityStoreArn,
    }),
);

export type UpdateIdentityStoreResponse =
  typeof UpdateIdentityStoreResponse.Type;

export const IdentityStore = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    IdentityStoreArn: IdentityStoreArn,
  }).annotate({ identifier: "IdentityStore" }),
);

export type IdentityStore = typeof IdentityStore.Type;

export const DescribeUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    Extensions: Schema.optionalKey(
      Schema.Array(ExtensionName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }),
);

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const ListGroupMembershipsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      GroupId: ResourceId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 100 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListGroupMembershipsRequest =
  typeof ListGroupMembershipsRequest.Type;

export const ListIdentityStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListIdentityStoresRequest = typeof ListIdentityStoresRequest.Type;

export const ExternalId = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Issuer: ExternalIdIssuer,
    Id: ExternalIdIdentifier,
  }).annotate({ identifier: "ExternalId" }),
);

export type ExternalId = typeof ExternalId.Type;

export const NetworkConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VpceAccessRequired: Schema.Boolean,
      ApiRestrictSourceVpcs: Schema.optionalKey(
        Schema.Array(VpcIdType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
      ApiAllowSourceIps: Schema.optionalKey(
        Schema.Array(IpCidrType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
      ScimAllowSourceIps: Schema.optionalKey(
        Schema.Array(IpCidrType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    }).annotate({ identifier: "NetworkConfigurationDetails" }),
);

export type NetworkConfigurationDetails =
  typeof NetworkConfigurationDetails.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpceAccessRequired: Schema.Boolean,
    ApiRestrictSourceVpcs: Schema.optionalKey(
      Schema.Array(VpcIdType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    ApiAllowSourceIps: Schema.optionalKey(
      Schema.Array(IpCidrType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    ScimAllowSourceIps: Schema.optionalKey(
      Schema.Array(IpCidrType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributePath: AttributePath,
    AttributeValue: SensitiveStringType,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const AttributeOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributePath: AttributePath,
    AttributeValue: Schema.optionalKey(
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  }).annotate({ identifier: "AttributeOperation" }),
);

export type AttributeOperation = typeof AttributeOperation.Type;

export const UniqueAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributePath: AttributePath,
    AttributeValue: Schema.Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "UniqueAttribute" }),
);

export type UniqueAttribute = typeof UniqueAttribute.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserName: Schema.optionalKey(UserName),
    Name: Schema.optionalKey(Name),
    DisplayName: Schema.optionalKey(SensitiveStringType),
    NickName: Schema.optionalKey(SensitiveStringType),
    ProfileUrl: Schema.optionalKey(SensitiveStringType),
    Emails: Schema.optionalKey(
      Schema.Array(Email).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Addresses: Schema.optionalKey(
      Schema.Array(Address).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    PhoneNumbers: Schema.optionalKey(
      Schema.Array(PhoneNumber).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    UserType: Schema.optionalKey(SensitiveStringType),
    Title: Schema.optionalKey(SensitiveStringType),
    PreferredLanguage: Schema.optionalKey(SensitiveStringType),
    Locale: Schema.optionalKey(SensitiveStringType),
    Timezone: Schema.optionalKey(SensitiveStringType),
    Photos: Schema.optionalKey(
      Schema.Array(Photo).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    Website: Schema.optionalKey(SensitiveStringType),
    Birthdate: Schema.optionalKey(SensitiveStringType),
    Roles: Schema.optionalKey(
      Schema.Array(Role).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Extensions: Schema.optionalKey(Extensions),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const CreateGroupMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      GroupId: ResourceId,
      MemberId: MemberId,
    }),
);

export type CreateGroupMembershipRequest =
  typeof CreateGroupMembershipRequest.Type;

export const DescribeGroupMembershipResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      MembershipId: ResourceId,
      MembershipArn: ResourceArn,
      GroupId: ResourceId,
      MemberId: MemberId,
      CreatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      CreatedBy: Schema.optionalKey(Schema.String),
      UpdatedBy: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeGroupMembershipResponse =
  typeof DescribeGroupMembershipResponse.Type;

export const GetGroupMembershipIdRequest = CreateGroupMembershipRequest;

export type GetGroupMembershipIdRequest =
  typeof GetGroupMembershipIdRequest.Type;

export const IsMemberInGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    MemberId: MemberId,
    GroupIds: Schema.Array(ResourceId).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type IsMemberInGroupsRequest = typeof IsMemberInGroupsRequest.Type;

export const ListGroupMembershipsForMemberRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      MemberId: MemberId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 100 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListGroupMembershipsForMemberRequest =
  typeof ListGroupMembershipsForMemberRequest.Type;

export const GroupMembershipExistenceResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GroupId: Schema.optionalKey(ResourceId),
      MemberId: Schema.optionalKey(MemberId),
      MembershipExists: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "GroupMembershipExistenceResult" }),
);

export type GroupMembershipExistenceResult =
  typeof GroupMembershipExistenceResult.Type;

export const GroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    MembershipId: ResourceId,
    MembershipArn: ResourceArn,
    GroupId: Schema.optionalKey(ResourceId),
    MemberId: Schema.optionalKey(MemberId),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(Schema.String),
    UpdatedBy: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GroupMembership" }),
);

export type GroupMembership = typeof GroupMembership.Type;

export const ListIdentityStoresResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStores: Schema.Array(IdentityStore),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListIdentityStoresResponse = typeof ListIdentityStoresResponse.Type;

export const DescribeGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
    Revision: ResourceRevision,
    DisplayName: Schema.optionalKey(GroupDisplayName),
    ExternalIds: Schema.optionalKey(
      Schema.Array(ExternalId).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Description: Schema.optionalKey(SensitiveStringType),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(Schema.String),
    UpdatedBy: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeGroupResponse = typeof DescribeGroupResponse.Type;

export const DescribeUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
    Revision: ResourceRevision,
    UserName: Schema.optionalKey(UserName),
    ExternalIds: Schema.optionalKey(
      Schema.Array(ExternalId).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Name: Schema.optionalKey(Name),
    DisplayName: Schema.optionalKey(SensitiveStringType),
    NickName: Schema.optionalKey(SensitiveStringType),
    ProfileUrl: Schema.optionalKey(SensitiveStringType),
    Emails: Schema.optionalKey(
      Schema.Array(Email).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Addresses: Schema.optionalKey(
      Schema.Array(Address).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    PhoneNumbers: Schema.optionalKey(
      Schema.Array(PhoneNumber).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    UserType: Schema.optionalKey(SensitiveStringType),
    Title: Schema.optionalKey(SensitiveStringType),
    PreferredLanguage: Schema.optionalKey(SensitiveStringType),
    Locale: Schema.optionalKey(SensitiveStringType),
    Timezone: Schema.optionalKey(SensitiveStringType),
    UserStatus: Schema.optionalKey(UserStatus),
    Photos: Schema.optionalKey(
      Schema.Array(Photo).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    Website: Schema.optionalKey(SensitiveStringType),
    Birthdate: Schema.optionalKey(SensitiveStringType),
    Roles: Schema.optionalKey(
      Schema.Array(Role).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(Schema.String),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedBy: Schema.optionalKey(Schema.String),
    Extensions: Schema.optionalKey(Extensions),
  }),
);

export type DescribeUserResponse = typeof DescribeUserResponse.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
    Revision: ResourceRevision,
    DisplayName: Schema.optionalKey(GroupDisplayName),
    ExternalIds: Schema.optionalKey(
      Schema.Array(ExternalId).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Description: Schema.optionalKey(SensitiveStringType),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(Schema.String),
    UpdatedBy: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
    Revision: ResourceRevision,
    UserName: Schema.optionalKey(UserName),
    ExternalIds: Schema.optionalKey(
      Schema.Array(ExternalId).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Name: Schema.optionalKey(Name),
    DisplayName: Schema.optionalKey(SensitiveStringType),
    NickName: Schema.optionalKey(SensitiveStringType),
    ProfileUrl: Schema.optionalKey(SensitiveStringType),
    Emails: Schema.optionalKey(
      Schema.Array(Email).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Addresses: Schema.optionalKey(
      Schema.Array(Address).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    PhoneNumbers: Schema.optionalKey(
      Schema.Array(PhoneNumber).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    UserType: Schema.optionalKey(SensitiveStringType),
    Title: Schema.optionalKey(SensitiveStringType),
    PreferredLanguage: Schema.optionalKey(SensitiveStringType),
    Locale: Schema.optionalKey(SensitiveStringType),
    Timezone: Schema.optionalKey(SensitiveStringType),
    UserStatus: Schema.optionalKey(UserStatus),
    Photos: Schema.optionalKey(
      Schema.Array(Photo).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    Website: Schema.optionalKey(SensitiveStringType),
    Birthdate: Schema.optionalKey(SensitiveStringType),
    Roles: Schema.optionalKey(
      Schema.Array(Role).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(Schema.String),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedBy: Schema.optionalKey(Schema.String),
    Extensions: Schema.optionalKey(Extensions),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const DescribeIdentityStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IdentityStoreId: IdentityStoreId,
      IdentityStoreArn: IdentityStoreArn,
      NetworkConfiguration: Schema.optionalKey(NetworkConfigurationDetails),
    }),
);

export type DescribeIdentityStoreResponse =
  typeof DescribeIdentityStoreResponse.Type;

export const UpdateIdentityStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  }),
);

export type UpdateIdentityStoreRequest = typeof UpdateIdentityStoreRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 100 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
    Filters: Schema.optionalKey(
      Schema.Array(Filter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    Extensions: Schema.optionalKey(
      Schema.Array(ExtensionName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 100 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
    Filters: Schema.optionalKey(
      Schema.Array(Filter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    Operations: Schema.Array(AttributeOperation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Revision: Schema.optionalKey(ResourceRevision),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    Operations: Schema.Array(AttributeOperation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Revision: Schema.optionalKey(ResourceRevision),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const AlternateIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        ExternalId: ExternalId,
      }).annotate({ title: "ExternalId" }),
      Schema.Struct({
        UniqueAttribute: UniqueAttribute,
      }).annotate({ title: "UniqueAttribute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AlternateIdentifier" }),
);

export type AlternateIdentifier = typeof AlternateIdentifier.Type;

export const IsMemberInGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Results: Schema.Array(GroupMembershipExistenceResult),
  }),
);

export type IsMemberInGroupsResponse = typeof IsMemberInGroupsResponse.Type;

export const ListGroupMembershipsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GroupMemberships: Schema.Array(GroupMembership),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListGroupMembershipsResponse =
  typeof ListGroupMembershipsResponse.Type;

export const ListGroupMembershipsForMemberResponse =
  ListGroupMembershipsResponse;

export type ListGroupMembershipsForMemberResponse =
  typeof ListGroupMembershipsForMemberResponse.Type;

export const ListGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Groups: Schema.Array(Group),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Users: Schema.Array(User),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const GetGroupIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IdentityStoreId: IdentityStoreId,
    AlternateIdentifier: AlternateIdentifier,
  }),
);

export type GetGroupIdRequest = typeof GetGroupIdRequest.Type;

export const GetUserIdRequest = GetGroupIdRequest;

export type GetUserIdRequest = typeof GetUserIdRequest.Type;
