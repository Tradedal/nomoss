// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r \u00A0\u3000]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aws:identitystore:[a-z]{1,20}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[a-z]{1,5}){0,3}:ec2:[a-z]{2,4}(-[a-z]{1,10}){1,3}-[0-9]{1,2}:[0-9]{12}:vpc\\/)?vpc-([0-9a-f]){8}(([0-9a-f]){9})?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
      "u",
    ),
  ),
);

export const IdentityStoreId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(93),
    schemaPattern.annotate({ identifier: "IdentityStoreId" }),
  ),
);

export type IdentityStoreId = typeof IdentityStoreId.Type;

export const GroupDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "GroupDisplayName" }),
  ),
);

export type GroupDisplayName = typeof GroupDisplayName.Type;

export const SensitiveStringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "SensitiveStringType" }),
  ),
);

export type SensitiveStringType = typeof SensitiveStringType.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(60),
    isMaxCodePoints(100),
    schemaPattern_4.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ResourceRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ResourceRevision" }),
  ),
);

export type ResourceRevision = typeof ResourceRevision.Type;

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_6.annotate({ identifier: "RequestId" }),
  ),
);

export type RequestId = typeof RequestId.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KMS_INVALID_ARN"),
    Literal("KMS_INVALID_KEY_USAGE"),
    Literal("KMS_INVALID_STATE"),
    Literal("KMS_DISABLED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("KMS_ACCESS_DENIED").annotate({
      identifier: "AccessDeniedExceptionReason",
    }),
);

export type AccessDeniedExceptionReason =
  typeof AccessDeniedExceptionReason.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GROUP"),
    Literal("USER"),
    Literal("IDENTITY_STORE"),
    Literal("GROUP_MEMBERSHIP"),
    Literal("RESOURCE_POLICY"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ResourceNotFoundExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("KMS_KEY_NOT_FOUND").annotate({
      identifier: "ResourceNotFoundExceptionReason",
    }),
);

export type ResourceNotFoundExceptionReason =
  typeof ResourceNotFoundExceptionReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNIQUENESS_CONSTRAINT_VIOLATION"),
    Literal("CONCURRENT_MODIFICATION"),
  ]).annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ThrottlingExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Literal("KMS_THROTTLING").annotate({
    identifier: "ThrottlingExceptionReason",
  }),
);

export type ThrottlingExceptionReason = typeof ThrottlingExceptionReason.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const Extensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50), schemaPattern_8),
    ).annotate({
      identifier: "Extensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Extensions = typeof Extensions.Type;

export const IdentityStoreArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(62),
    isMaxCodePoints(93),
    schemaPattern_9.annotate({ identifier: "IdentityStoreArn" }),
  ),
);

export type IdentityStoreArn = typeof IdentityStoreArn.Type;

export const ExtensionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_8.annotate({ identifier: "ExtensionName" }),
  ),
);

export type ExtensionName = typeof ExtensionName.Type;

export const UserStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "UserStatus",
  }),
);

export type UserStatus = typeof UserStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65535),
    schemaPattern_10.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ExternalIdIssuer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "ExternalIdIssuer" }),
  ),
);

export type ExternalIdIssuer = typeof ExternalIdIssuer.Type;

export const ExternalIdIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "ExternalIdIdentifier" }),
  ),
);

export type ExternalIdIdentifier = typeof ExternalIdIdentifier.Type;

export const VpcArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "VpcArn" }),
  ),
);

export type VpcArn = typeof VpcArn.Type;

export const IpCidrType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(43),
    schemaPattern_12.annotate({ identifier: "IpCidrType" }),
  ),
);

export type IpCidrType = typeof IpCidrType.Type;

export const AttributePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_13.annotate({ identifier: "AttributePath" }),
  ),
);

export type AttributePath = typeof AttributePath.Type;

export const DescribeIdentityStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
    }),
);

export type DescribeIdentityStoreRequest =
  typeof DescribeIdentityStoreRequest.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    DisplayName: optionalKey(GroupDisplayName),
    Description: optionalKey(SensitiveStringType),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Formatted: optionalKey(SensitiveStringType),
    FamilyName: optionalKey(SensitiveStringType),
    GivenName: optionalKey(SensitiveStringType),
    MiddleName: optionalKey(SensitiveStringType),
    HonorificPrefix: optionalKey(SensitiveStringType),
    HonorificSuffix: optionalKey(SensitiveStringType),
  }).annotate({ identifier: "Name" }),
);

export type Name = typeof Name.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(SensitiveStringType),
    Type: optionalKey(SensitiveStringType),
    Primary: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Email" }),
);

export type Email = typeof Email.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreetAddress: optionalKey(SensitiveStringType),
    Locality: optionalKey(SensitiveStringType),
    Region: optionalKey(SensitiveStringType),
    PostalCode: optionalKey(SensitiveStringType),
    Country: optionalKey(SensitiveStringType),
    Formatted: optionalKey(SensitiveStringType),
    Type: optionalKey(SensitiveStringType),
    Primary: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(SensitiveStringType),
    Type: optionalKey(SensitiveStringType),
    Primary: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PhoneNumber" }),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const Photo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: SensitiveStringType,
    Type: optionalKey(SensitiveStringType),
    Display: optionalKey(SensitiveStringType),
    Primary: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Photo" }),
);

export type Photo = typeof Photo.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(SensitiveStringType),
    Type: optionalKey(SensitiveStringType),
    Primary: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const DeleteGroupMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      MembershipId: ResourceId,
    }),
);

export type DeleteGroupMembershipRequest =
  typeof DeleteGroupMembershipRequest.Type;

export const DescribeGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
  }),
);

export type DescribeGroupRequest = typeof DescribeGroupRequest.Type;

export const DescribeGroupMembershipRequest = DeleteGroupMembershipRequest;

export type DescribeGroupMembershipRequest =
  typeof DescribeGroupMembershipRequest.Type;

export const MemberId = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      IdentityStoreId: IdentityStoreId,
      MembershipId: ResourceId,
      MembershipArn: ResourceArn,
    }),
);

export type CreateGroupMembershipResponse =
  typeof CreateGroupMembershipResponse.Type;

export const GetGroupIdResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
  }),
);

export type GetUserIdResponse = typeof GetUserIdResponse.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
    Revision: ResourceRevision,
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
    Revision: ResourceRevision,
  }),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    Revision: optionalKey(ResourceRevision),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    Revision: optionalKey(ResourceRevision),
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const UpdateGroupResponse = CreateGroupResponse;

export type UpdateGroupResponse = typeof UpdateGroupResponse.Type;

export const UpdateUserResponse = CreateUserResponse;

export type UpdateUserResponse = typeof UpdateUserResponse.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      RequestId: optionalKey(RequestId),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(RequestId),
    RetryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(RequestId),
    Reason: optionalKey(ValidationExceptionReason),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(RequestId),
    Reason: optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ResourceType),
    ResourceId: optionalKey(ResourceId),
    Reason: optionalKey(ResourceNotFoundExceptionReason),
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(RequestId),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(RequestId),
    Reason: optionalKey(ConflictExceptionReason),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    RequestId: optionalKey(RequestId),
    RetryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Reason: optionalKey(ThrottlingExceptionReason),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const UpdateIdentityStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      IdentityStoreArn: IdentityStoreArn,
    }),
);

export type UpdateIdentityStoreResponse =
  typeof UpdateIdentityStoreResponse.Type;

export const IdentityStore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    IdentityStoreArn: IdentityStoreArn,
  }).annotate({ identifier: "IdentityStore" }),
);

export type IdentityStore = typeof IdentityStore.Type;

export const DescribeUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    Extensions: optionalKey(
      Schema_Array(ExtensionName).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }),
);

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const ListGroupMembershipsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      GroupId: ResourceId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListGroupMembershipsRequest =
  typeof ListGroupMembershipsRequest.Type;

export const ListIdentityStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListIdentityStoresRequest = typeof ListIdentityStoresRequest.Type;

export const ExternalId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Issuer: ExternalIdIssuer,
    Id: ExternalIdIdentifier,
  }).annotate({ identifier: "ExternalId" }),
);

export type ExternalId = typeof ExternalId.Type;

export const NetworkConfigurationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VpceAccessRequired: Schema_Boolean,
      ApiRestrictSourceVpcs: optionalKey(
        Schema_Array(VpcArn).check(
          isMinLength(1),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
      ApiAllowSourceIps: optionalKey(
        Schema_Array(IpCidrType).check(
          isMinLength(1),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
      ScimAllowSourceIps: optionalKey(
        Schema_Array(IpCidrType).check(
          isMinLength(1),
          isMaxLength(50),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    }).annotate({ identifier: "NetworkConfigurationDetails" }),
);

export type NetworkConfigurationDetails =
  typeof NetworkConfigurationDetails.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpceAccessRequired: Schema_Boolean,
    ApiRestrictSourceVpcs: optionalKey(
      Schema_Array(VpcArn).check(
        isMinLength(1),
        isMaxLength(50),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    ApiAllowSourceIps: optionalKey(
      Schema_Array(IpCidrType).check(
        isMinLength(1),
        isMaxLength(50),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    ScimAllowSourceIps: optionalKey(
      Schema_Array(IpCidrType).check(
        isMinLength(1),
        isMaxLength(50),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributePath: AttributePath,
    AttributeValue: SensitiveStringType,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const AttributeOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributePath: AttributePath,
    AttributeValue: optionalKey(Json.annotate({ expected: "JSON value" })),
  }).annotate({ identifier: "AttributeOperation" }),
);

export type AttributeOperation = typeof AttributeOperation.Type;

export const UniqueAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributePath: AttributePath,
    AttributeValue: Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "UniqueAttribute" }),
);

export type UniqueAttribute = typeof UniqueAttribute.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserName: optionalKey(UserName),
    Name: optionalKey(Name),
    DisplayName: optionalKey(SensitiveStringType),
    NickName: optionalKey(SensitiveStringType),
    ProfileUrl: optionalKey(SensitiveStringType),
    Emails: optionalKey(
      Schema_Array(Email).check(isMinLength(1), isMaxLength(1)),
    ),
    Addresses: optionalKey(
      Schema_Array(Address).check(isMinLength(1), isMaxLength(1)),
    ),
    PhoneNumbers: optionalKey(
      Schema_Array(PhoneNumber).check(isMinLength(1), isMaxLength(1)),
    ),
    UserType: optionalKey(SensitiveStringType),
    Title: optionalKey(SensitiveStringType),
    PreferredLanguage: optionalKey(SensitiveStringType),
    Locale: optionalKey(SensitiveStringType),
    Timezone: optionalKey(SensitiveStringType),
    Photos: optionalKey(
      Schema_Array(Photo).check(isMinLength(1), isMaxLength(3)),
    ),
    Website: optionalKey(SensitiveStringType),
    Birthdate: optionalKey(SensitiveStringType),
    Roles: optionalKey(
      Schema_Array(Role).check(isMinLength(1), isMaxLength(1)),
    ),
    Extensions: optionalKey(Extensions),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const CreateGroupMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      GroupId: ResourceId,
      MemberId: MemberId,
    }),
);

export type CreateGroupMembershipRequest =
  typeof CreateGroupMembershipRequest.Type;

export const DescribeGroupMembershipResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      MembershipId: ResourceId,
      MembershipArn: ResourceArn,
      GroupId: ResourceId,
      MemberId: MemberId,
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedBy: optionalKey(Schema_String),
      UpdatedBy: optionalKey(Schema_String),
    }),
);

export type DescribeGroupMembershipResponse =
  typeof DescribeGroupMembershipResponse.Type;

export const GetGroupMembershipIdRequest = CreateGroupMembershipRequest;

export type GetGroupMembershipIdRequest =
  typeof GetGroupMembershipIdRequest.Type;

export const IsMemberInGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    MemberId: MemberId,
    GroupIds: Schema_Array(ResourceId).check(isMinLength(1), isMaxLength(100)),
  }),
);

export type IsMemberInGroupsRequest = typeof IsMemberInGroupsRequest.Type;

export const ListGroupMembershipsForMemberRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      MemberId: MemberId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type ListGroupMembershipsForMemberRequest =
  typeof ListGroupMembershipsForMemberRequest.Type;

export const GroupMembershipExistenceResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupId: optionalKey(ResourceId),
      MemberId: optionalKey(MemberId),
      MembershipExists: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "GroupMembershipExistenceResult" }),
);

export type GroupMembershipExistenceResult =
  typeof GroupMembershipExistenceResult.Type;

export const GroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    MembershipId: ResourceId,
    MembershipArn: ResourceArn,
    GroupId: optionalKey(ResourceId),
    MemberId: optionalKey(MemberId),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(Schema_String),
    UpdatedBy: optionalKey(Schema_String),
  }).annotate({ identifier: "GroupMembership" }),
);

export type GroupMembership = typeof GroupMembership.Type;

export const ListIdentityStoresResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStores: Schema_Array(IdentityStore),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListIdentityStoresResponse = typeof ListIdentityStoresResponse.Type;

export const DescribeGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
    Revision: ResourceRevision,
    DisplayName: optionalKey(GroupDisplayName),
    ExternalIds: optionalKey(
      Schema_Array(ExternalId).check(isMinLength(1), isMaxLength(10)),
    ),
    Description: optionalKey(SensitiveStringType),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(Schema_String),
    UpdatedBy: optionalKey(Schema_String),
  }),
);

export type DescribeGroupResponse = typeof DescribeGroupResponse.Type;

export const DescribeUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
    Revision: ResourceRevision,
    UserName: optionalKey(UserName),
    ExternalIds: optionalKey(
      Schema_Array(ExternalId).check(isMinLength(1), isMaxLength(10)),
    ),
    Name: optionalKey(Name),
    DisplayName: optionalKey(SensitiveStringType),
    NickName: optionalKey(SensitiveStringType),
    ProfileUrl: optionalKey(SensitiveStringType),
    Emails: optionalKey(
      Schema_Array(Email).check(isMinLength(1), isMaxLength(1)),
    ),
    Addresses: optionalKey(
      Schema_Array(Address).check(isMinLength(1), isMaxLength(1)),
    ),
    PhoneNumbers: optionalKey(
      Schema_Array(PhoneNumber).check(isMinLength(1), isMaxLength(1)),
    ),
    UserType: optionalKey(SensitiveStringType),
    Title: optionalKey(SensitiveStringType),
    PreferredLanguage: optionalKey(SensitiveStringType),
    Locale: optionalKey(SensitiveStringType),
    Timezone: optionalKey(SensitiveStringType),
    UserStatus: optionalKey(UserStatus),
    Photos: optionalKey(
      Schema_Array(Photo).check(isMinLength(1), isMaxLength(3)),
    ),
    Website: optionalKey(SensitiveStringType),
    Birthdate: optionalKey(SensitiveStringType),
    Roles: optionalKey(
      Schema_Array(Role).check(isMinLength(1), isMaxLength(1)),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(Schema_String),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedBy: optionalKey(Schema_String),
    Extensions: optionalKey(Extensions),
  }),
);

export type DescribeUserResponse = typeof DescribeUserResponse.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    GroupArn: ResourceArn,
    Revision: ResourceRevision,
    DisplayName: optionalKey(GroupDisplayName),
    ExternalIds: optionalKey(
      Schema_Array(ExternalId).check(isMinLength(1), isMaxLength(10)),
    ),
    Description: optionalKey(SensitiveStringType),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(Schema_String),
    UpdatedBy: optionalKey(Schema_String),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    UserArn: ResourceArn,
    Revision: ResourceRevision,
    UserName: optionalKey(UserName),
    ExternalIds: optionalKey(
      Schema_Array(ExternalId).check(isMinLength(1), isMaxLength(10)),
    ),
    Name: optionalKey(Name),
    DisplayName: optionalKey(SensitiveStringType),
    NickName: optionalKey(SensitiveStringType),
    ProfileUrl: optionalKey(SensitiveStringType),
    Emails: optionalKey(
      Schema_Array(Email).check(isMinLength(1), isMaxLength(1)),
    ),
    Addresses: optionalKey(
      Schema_Array(Address).check(isMinLength(1), isMaxLength(1)),
    ),
    PhoneNumbers: optionalKey(
      Schema_Array(PhoneNumber).check(isMinLength(1), isMaxLength(1)),
    ),
    UserType: optionalKey(SensitiveStringType),
    Title: optionalKey(SensitiveStringType),
    PreferredLanguage: optionalKey(SensitiveStringType),
    Locale: optionalKey(SensitiveStringType),
    Timezone: optionalKey(SensitiveStringType),
    UserStatus: optionalKey(UserStatus),
    Photos: optionalKey(
      Schema_Array(Photo).check(isMinLength(1), isMaxLength(3)),
    ),
    Website: optionalKey(SensitiveStringType),
    Birthdate: optionalKey(SensitiveStringType),
    Roles: optionalKey(
      Schema_Array(Role).check(isMinLength(1), isMaxLength(1)),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(Schema_String),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedBy: optionalKey(Schema_String),
    Extensions: optionalKey(Extensions),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const DescribeIdentityStoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityStoreId: IdentityStoreId,
      IdentityStoreArn: IdentityStoreArn,
      NetworkConfiguration: optionalKey(NetworkConfigurationDetails),
    }),
);

export type DescribeIdentityStoreResponse =
  typeof DescribeIdentityStoreResponse.Type;

export const UpdateIdentityStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    NetworkConfiguration: optionalKey(NetworkConfiguration),
  }),
);

export type UpdateIdentityStoreRequest = typeof UpdateIdentityStoreRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
    Filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(0), isMaxLength(1)),
    ),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    Extensions: optionalKey(
      Schema_Array(ExtensionName).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
    Filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(0), isMaxLength(1)),
    ),
  }),
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    GroupId: ResourceId,
    Operations: Schema_Array(AttributeOperation).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    Revision: optionalKey(ResourceRevision),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    UserId: ResourceId,
    Operations: Schema_Array(AttributeOperation).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    Revision: optionalKey(ResourceRevision),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const AlternateIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ExternalId: ExternalId,
      }).annotate({ title: "ExternalId" }),
      Struct({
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
  Struct({
    Results: Schema_Array(GroupMembershipExistenceResult),
  }),
);

export type IsMemberInGroupsResponse = typeof IsMemberInGroupsResponse.Type;

export const ListGroupMembershipsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GroupMemberships: Schema_Array(GroupMembership),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListGroupMembershipsResponse =
  typeof ListGroupMembershipsResponse.Type;

export const ListGroupMembershipsForMemberResponse =
  ListGroupMembershipsResponse;

export type ListGroupMembershipsForMemberResponse =
  typeof ListGroupMembershipsForMemberResponse.Type;

export const ListGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Groups: Schema_Array(Group),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: Schema_Array(User),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const GetGroupIdRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityStoreId: IdentityStoreId,
    AlternateIdentifier: AlternateIdentifier,
  }),
);

export type GetGroupIdRequest = typeof GetGroupIdRequest.Type;

export const GetUserIdRequest = GetGroupIdRequest;

export type GetUserIdRequest = typeof GetUserIdRequest.Type;
