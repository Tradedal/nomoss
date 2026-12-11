// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]{10,128}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]+[1-9][.][a-z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(iam|sts)::\\d+:(root|(user\\/[\\w+=/:,.@-]{1,64}|federated-user\\/[\\w+=/:,.@-]{2,32}|assumed-role\\/[\\w+=:,.@-]{1,64}\\/[\\w+=,.@-]{1,64}))$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{8,32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):cloud9:([a-z]{2}-[a-z]+-\\d{1}):[0-9]{12}:environment:[a-zA-Z0-9]{8,32}$",
      "u",
    ),
  ),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    className: Schema_optionalKey(Schema_String),
    code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const LimitExceededException = BadRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const ConcurrentAccessException = BadRequestException;

export type ConcurrentAccessException = typeof ConcurrentAccessException.Type;

export const EnvironmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(60).annotate({ identifier: "EnvironmentName" }),
  ),
);

export type EnvironmentName = typeof EnvironmentName.Type;

export const EnvironmentDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200).annotate({
      identifier: "EnvironmentDescription",
    }),
  ),
);

export type EnvironmentDescription = typeof EnvironmentDescription.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(20),
    schemaPattern_2.annotate({ identifier: "InstanceType" }),
  ),
);

export type InstanceType = typeof InstanceType.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(24),
    schemaPattern_3.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const ImageId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512).annotate({ identifier: "ImageId" }),
  ),
);

export type ImageId = typeof ImageId.Type;

export const UserArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "UserArn" })),
);

export type UserArn = typeof UserArn.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONNECT_SSH"),
    Schema_Literal("CONNECT_SSM"),
  ]).annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const EnvironmentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "EnvironmentId" }),
  ),
);

export type EnvironmentId = typeof EnvironmentId.Type;

export const MemberPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("read-write"),
    Schema_Literal("read-only"),
  ]).annotate({ identifier: "MemberPermissions" }),
);

export type MemberPermissions = typeof MemberPermissions.Type;

export const Permissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("owner"),
    Schema_Literal("read-write"),
    Schema_Literal("read-only"),
  ]).annotate({ identifier: "Permissions" }),
);

export type Permissions = typeof Permissions.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("error"),
    Schema_Literal("creating"),
    Schema_Literal("connecting"),
    Schema_Literal("ready"),
    Schema_Literal("stopping"),
    Schema_Literal("stopped"),
    Schema_Literal("deleting"),
  ]).annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const EnvironmentArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "EnvironmentArn" }),
  ),
);

export type EnvironmentArn = typeof EnvironmentArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ManagedCredentialsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ENABLE"), Schema_Literal("DISABLE")]).annotate({
    identifier: "ManagedCredentialsAction",
  }),
);

export type ManagedCredentialsAction = typeof ManagedCredentialsAction.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const EnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ssh"), Schema_Literal("ec2")]).annotate({
    identifier: "EnvironmentType",
  }),
);

export type EnvironmentType = typeof EnvironmentType.Type;

export const ManagedCredentialsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED_ON_CREATE"),
    Schema_Literal("ENABLED_BY_OWNER"),
    Schema_Literal("DISABLED_BY_DEFAULT"),
    Schema_Literal("DISABLED_BY_OWNER"),
    Schema_Literal("DISABLED_BY_COLLABORATOR"),
    Schema_Literal("PENDING_REMOVAL_BY_COLLABORATOR"),
    Schema_Literal("PENDING_START_REMOVAL_BY_COLLABORATOR"),
    Schema_Literal("PENDING_REMOVAL_BY_OWNER"),
    Schema_Literal("PENDING_START_REMOVAL_BY_OWNER"),
    Schema_Literal("FAILED_REMOVAL_BY_COLLABORATOR"),
    Schema_Literal("FAILED_REMOVAL_BY_OWNER"),
  ]).annotate({ identifier: "ManagedCredentialsStatus" }),
);

export type ManagedCredentialsStatus = typeof ManagedCredentialsStatus.Type;

export const EnvironmentLifecycleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "EnvironmentLifecycleStatus" }),
);

export type EnvironmentLifecycleStatus = typeof EnvironmentLifecycleStatus.Type;

export const CreateEnvironmentEC2Result = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: Schema_optionalKey(EnvironmentId),
  }),
);

export type CreateEnvironmentEC2Result = typeof CreateEnvironmentEC2Result.Type;

export const DeleteEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: EnvironmentId,
  }),
);

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const DeleteEnvironmentMembershipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: EnvironmentId,
      userArn: UserArn,
    }),
  );

export type DeleteEnvironmentMembershipRequest =
  typeof DeleteEnvironmentMembershipRequest.Type;

export const DescribeEnvironmentStatusRequest = DeleteEnvironmentRequest;

export type DescribeEnvironmentStatusRequest =
  typeof DescribeEnvironmentStatusRequest.Type;

export const DescribeEnvironmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentIds: Schema_Array(EnvironmentId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
);

export type DescribeEnvironmentsRequest =
  typeof DescribeEnvironmentsRequest.Type;

export const ListEnvironmentsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    environmentIds: Schema_optionalKey(Schema_Array(EnvironmentId)),
  }),
);

export type ListEnvironmentsResult = typeof ListEnvironmentsResult.Type;

export const CreateEnvironmentMembershipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentId: EnvironmentId,
      userArn: UserArn,
      permissions: MemberPermissions,
    }),
  );

export type CreateEnvironmentMembershipRequest =
  typeof CreateEnvironmentMembershipRequest.Type;

export const UpdateEnvironmentMembershipRequest =
  CreateEnvironmentMembershipRequest;

export type UpdateEnvironmentMembershipRequest =
  typeof UpdateEnvironmentMembershipRequest.Type;

export const DescribeEnvironmentMembershipsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userArn: Schema_optionalKey(UserArn),
      environmentId: Schema_optionalKey(EnvironmentId),
      permissions: Schema_optionalKey(Schema_Array(Permissions)),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    }),
  );

export type DescribeEnvironmentMembershipsRequest =
  typeof DescribeEnvironmentMembershipsRequest.Type;

export const EnvironmentMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    permissions: Permissions,
    userId: Schema_String,
    userArn: UserArn,
    environmentId: EnvironmentId,
    lastAccess: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EnvironmentMember" }),
);

export type EnvironmentMember = typeof EnvironmentMember.Type;

export const DescribeEnvironmentStatusResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: EnvironmentStatus,
      message: Schema_String,
    }),
);

export type DescribeEnvironmentStatusResult =
  typeof DescribeEnvironmentStatusResult.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: EnvironmentArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: EnvironmentArn,
    TagKeys: Schema_Array(TagKey)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environmentId: EnvironmentId,
    name: Schema_optionalKey(EnvironmentName),
    description: Schema_optionalKey(EnvironmentDescription),
    managedCredentialsAction: Schema_optionalKey(ManagedCredentialsAction),
  }),
);

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag", format: "password" }),
);

export type Tag = typeof Tag.Type;

export const EnvironmentLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(EnvironmentLifecycleStatus),
    reason: Schema_optionalKey(Schema_String),
    failureResource: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EnvironmentLifecycle" }),
);

export type EnvironmentLifecycle = typeof EnvironmentLifecycle.Type;

export const CreateEnvironmentMembershipResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membership: EnvironmentMember,
    }),
  );

export type CreateEnvironmentMembershipResult =
  typeof CreateEnvironmentMembershipResult.Type;

export const DescribeEnvironmentMembershipsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      memberships: Schema_optionalKey(Schema_Array(EnvironmentMember)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeEnvironmentMembershipsResult =
  typeof DescribeEnvironmentMembershipsResult.Type;

export const UpdateEnvironmentMembershipResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      membership: Schema_optionalKey(EnvironmentMember),
    }),
  );

export type UpdateEnvironmentMembershipResult =
  typeof UpdateEnvironmentMembershipResult.Type;

export const CreateEnvironmentEC2Request = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: EnvironmentName,
      description: Schema_optionalKey(EnvironmentDescription),
      clientRequestToken: Schema_optionalKey(ClientRequestToken),
      instanceType: InstanceType,
      subnetId: Schema_optionalKey(SubnetId),
      imageId: ImageId,
      automaticStopTimeMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20160).annotate({
            expected: "a value less than or equal to 20160",
          }),
        ),
      ),
      ownerArn: Schema_optionalKey(UserArn),
      tags: Schema_optionalKey(
        Schema_Array(Tag)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      connectionType: Schema_optionalKey(ConnectionType),
      dryRun: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreateEnvironmentEC2Request =
  typeof CreateEnvironmentEC2Request.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: EnvironmentArn,
    Tags: Schema_Array(Tag)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(EnvironmentId),
    name: Schema_optionalKey(EnvironmentName),
    description: Schema_optionalKey(EnvironmentDescription),
    type: EnvironmentType,
    connectionType: Schema_optionalKey(ConnectionType),
    arn: Schema_String,
    ownerArn: Schema_String,
    lifecycle: Schema_optionalKey(EnvironmentLifecycle),
    managedCredentialsStatus: Schema_optionalKey(ManagedCredentialsStatus),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const DescribeEnvironmentsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environments: Schema_optionalKey(Schema_Array(Environment)),
  }),
);

export type DescribeEnvironmentsResult = typeof DescribeEnvironmentsResult.Type;
