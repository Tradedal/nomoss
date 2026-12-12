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
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp('^[^:;|=+"*?<>/\\\\,\\[\\]@]+$', "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+[.]?$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-.]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z*][A-Za-z-*]*$", "u")),
);

export const AddGroupMemberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    GroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    MemberName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_2,
    ),
    MemberRealm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type AddGroupMemberRequest = typeof AddGroupMemberRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SAMAccountName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    SID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type CreateGroupResponseContent = typeof CreateGroupResponseContent.Type;

export const CreateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    SID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    SAMAccountName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateUserResponseContent = typeof CreateUserResponseContent.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DescribeGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    OtherAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      ),
    ),
  }),
);

export type DescribeGroupRequest = typeof DescribeGroupRequest.Type;

export const DescribeUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    OtherAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
      ),
    ),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type DescribeUserRequest = typeof DescribeUserRequest.Type;

export const DisableUserRequest = DeleteUserRequest;

export type DisableUserRequest = typeof DisableUserRequest.Type;

export const ListGroupMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    MemberRealm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListGroupMembersRequest = typeof ListGroupMembersRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListGroupsForMemberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    MemberRealm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_2,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListGroupsForMemberRequest = typeof ListGroupsForMemberRequest.Type;

export const ListUsersRequest = ListGroupsRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const RemoveGroupMemberRequest = AddGroupMemberRequest;

export type RemoveGroupMemberRequest = typeof RemoveGroupMemberRequest.Type;

export const SearchGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SearchString: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    SearchAttributes: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type SearchGroupsRequest = typeof SearchGroupsRequest.Type;

export const SearchUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    SearchString: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    SearchAttributes: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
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
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type SearchUsersRequest = typeof SearchUsersRequest.Type;

export const AccessDeniedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessDeniedReason" }),
);

export type AccessDeniedReason = typeof AccessDeniedReason.Type;

export const DirectoryUnavailableReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DirectoryUnavailableReason" }),
);

export type DirectoryUnavailableReason = typeof DirectoryUnavailableReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const GroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupType" }),
);

export type GroupType = typeof GroupType.Type;

export const GroupScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupScope" }),
);

export type GroupScope = typeof GroupScope.Type;

export const UserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SID: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "UserSummary" }),
);

export type UserSummary = typeof UserSummary.Type;

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateType" }),
);

export type UpdateType = typeof UpdateType.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        S: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "S" }),
      Schema_Struct({
        N: Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "N" }),
      Schema_Struct({
        BOOL: Schema_Boolean.annotate({ format: "password" }),
      }).annotate({ title: "BOOL" }),
      Schema_Struct({
        SS: Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      }).annotate({ title: "SS" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue = typeof AttributeValue.Type;

export const MemberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberType" }),
);

export type MemberType = typeof MemberType.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(AccessDeniedReason)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DirectoryUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Reason: Schema_optionalKey(
        optionalRestJsonMember(DirectoryUnavailableReason),
      ),
    }),
);

export type DirectoryUnavailableException =
  typeof DirectoryUnavailableException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SID: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    GroupType: GroupType,
    GroupScope: GroupScope,
  }).annotate({ identifier: "GroupSummary" }),
);

export type GroupSummary = typeof GroupSummary.Type;

export const ListUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    Users: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
        ),
      ),
    ),
  }),
);

export type ListUsersResponseContent = typeof ListUsersResponseContent.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = typeof Attributes.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SID: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_2,
    ),
    MemberType: MemberType,
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const ListGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    Groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
        ),
      ),
    ),
  }),
);

export type ListGroupsResponseContent = typeof ListGroupsResponseContent.Type;

export const ListGroupsForMemberResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Realm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      MemberRealm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      Groups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
          ),
        ),
      ),
    }),
  );

export type ListGroupsForMemberResponseContent =
  typeof ListGroupsForMemberResponseContent.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    GroupType: Schema_optionalKey(optionalRestJsonMember(GroupType)),
    GroupScope: Schema_optionalKey(optionalRestJsonMember(GroupScope)),
    OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const DescribeGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Realm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      SID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      SAMAccountName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      DistinguishedName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      GroupType: Schema_optionalKey(optionalRestJsonMember(GroupType)),
      GroupScope: Schema_optionalKey(optionalRestJsonMember(GroupScope)),
      OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    }),
);

export type DescribeGroupResponseContent =
  typeof DescribeGroupResponseContent.Type;

export const DescribeUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Realm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      SID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      SAMAccountName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_5,
          ),
        ),
      ),
      DistinguishedName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      UserPrincipalName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      EmailAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      GivenName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Surname: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    }),
);

export type DescribeUserResponseContent =
  typeof DescribeUserResponseContent.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    GroupType: Schema_optionalKey(optionalRestJsonMember(GroupType)),
    GroupScope: Schema_optionalKey(optionalRestJsonMember(GroupScope)),
    OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    UpdateType: Schema_optionalKey(optionalRestJsonMember(UpdateType)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    UpdateType: Schema_optionalKey(optionalRestJsonMember(UpdateType)),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    DistinguishedName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    GroupType: Schema_optionalKey(optionalRestJsonMember(GroupType)),
    GroupScope: Schema_optionalKey(optionalRestJsonMember(GroupScope)),
    OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    SAMAccountName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    DistinguishedName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    UserPrincipalName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    GivenName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Surname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OtherAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const ListGroupMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Realm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      MemberRealm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      Members: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Member))),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
          ),
        ),
      ),
    }),
);

export type ListGroupMembersResponseContent =
  typeof ListGroupMembersResponseContent.Type;

export const SearchGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Realm: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      Groups: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Group))),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
          ),
        ),
      ),
    }),
);

export type SearchGroupsResponseContent =
  typeof SearchGroupsResponseContent.Type;

export const SearchUsersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Realm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    Users: Schema_optionalKey(optionalRestJsonMember(Schema_Array(User))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6144),
        ),
      ),
    ),
  }),
);

export type SearchUsersResponseContent = typeof SearchUsersResponseContent.Type;
