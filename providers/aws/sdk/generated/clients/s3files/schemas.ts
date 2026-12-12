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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.+)$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}|fs-[0-9a-f]{17,40})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}|fsap-[0-9a-f]{17,40})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\d{12})|(\\d{4}-{4}-\\d{4})$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(arn:aws[a-zA-Z0-9-]*:s3:::.+)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(|.*\\/)$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40})$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(sg-[0-9a-f]{8,40})$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^fsmt-[0-9a-f]{17,40}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}(\\/access-point\\/fsap-[0-9a-f]{17,40})?|fs(ap)?-[0-9a-f]{17,40})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\/|(\\/(?!\\.)[^$#<>;;`|&?{}^*/\\n]+){1,4})$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-7]{3,4}$", "u")),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String.check(Schema_isMinLength(1)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_String.check(Schema_isMinLength(1)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointId: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  }),
);

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequest.Type;

export const DeleteFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemId: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    forceDelete: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteFileSystemRequest = typeof DeleteFileSystemRequest.Type;

export const DeleteFileSystemPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileSystemId: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    }),
);

export type DeleteFileSystemPolicyRequest =
  typeof DeleteFileSystemPolicyRequest.Type;

export const DeleteMountTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mountTargetId: Schema_String.check(
      Schema_isMinCodePoints(22),
      Schema_isMaxCodePoints(45),
      schemaPattern_15,
    ),
  }),
);

export type DeleteMountTargetRequest = typeof DeleteMountTargetRequest.Type;

export const GetAccessPointRequest = DeleteAccessPointRequest;

export type GetAccessPointRequest = typeof GetAccessPointRequest.Type;

export const GetFileSystemRequest = DeleteFileSystemPolicyRequest;

export type GetFileSystemRequest = typeof GetFileSystemRequest.Type;

export const GetFileSystemPolicyRequest = DeleteFileSystemPolicyRequest;

export type GetFileSystemPolicyRequest = typeof GetFileSystemPolicyRequest.Type;

export const GetFileSystemPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fileSystemId: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      policy: Schema_String,
    }),
  );

export type GetFileSystemPolicyResponseContent =
  typeof GetFileSystemPolicyResponseContent.Type;

export const GetMountTargetRequest = DeleteMountTargetRequest;

export type GetMountTargetRequest = typeof GetMountTargetRequest.Type;

export const GetSynchronizationConfigurationRequest =
  DeleteFileSystemPolicyRequest;

export type GetSynchronizationConfigurationRequest =
  typeof GetSynchronizationConfigurationRequest.Type;

export const ListAccessPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemId: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAccessPointsRequest = typeof ListAccessPointsRequest.Type;

export const ListFileSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFileSystemsRequest = typeof ListFileSystemsRequest.Type;

export const ListMountTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_2),
      ),
    ),
    accessPointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_4),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMountTargetsRequest = typeof ListMountTargetsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_16,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutFileSystemPolicyRequest = GetFileSystemPolicyResponseContent;

export type PutFileSystemPolicyRequest = typeof PutFileSystemPolicyRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_16,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_17,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateMountTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mountTargetId: Schema_String.check(
      Schema_isMinCodePoints(22),
      Schema_isMaxCodePoints(45),
      schemaPattern_15,
    ),
    securityGroups: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(11),
        Schema_isMaxCodePoints(43),
        schemaPattern_14,
      ),
    ).check(Schema_isMaxLength(100)),
  }),
);

export type UpdateMountTargetRequest = typeof UpdateMountTargetRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_17,
    ),
    value: Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_6),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PosixUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    gid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    secondaryGids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(4294967295).annotate({
              expected: "a value less than or equal to 4294967295",
            }),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "PosixUser" }),
);

export type PosixUser = typeof PosixUser.Type;

export const LifeCycleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifeCycleState" }),
);

export type LifeCycleState = typeof LifeCycleState.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const ExpirationDataRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    daysAfterLastAccess: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(365).annotate({
        expected: "a value less than or equal to 365",
      }),
    ),
  }).annotate({ identifier: "ExpirationDataRule" }),
);

export type ExpirationDataRule = typeof ExpirationDataRule.Type;

export const CreationPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ownerUid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    ownerGid: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    permissions: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(4),
      schemaPattern_19,
    ),
  }).annotate({ identifier: "CreationPermissions" }),
);

export type CreationPermissions = typeof CreationPermissions.Type;

export const ImportTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportTrigger" }),
);

export type ImportTrigger = typeof ImportTrigger.Type;

export const CreateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(schemaPattern_7),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_8,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_9),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    acceptBucketWarning: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateFileSystemRequest = typeof CreateFileSystemRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_16,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateFileSystemResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      fileSystemArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      fileSystemId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_2),
        ),
      ),
      bucket: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ default: "" })),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_9),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(LifeCycleState)),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_10),
        ),
      ),
      ownerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
        ),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_6),
        ),
      ),
    }),
);

export type CreateFileSystemResponseContent =
  typeof CreateFileSystemResponseContent.Type;

export const CreateMountTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      availabilityZoneId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ownerId: Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
      mountTargetId: Schema_String.check(
        Schema_isMinCodePoints(22),
        Schema_isMaxCodePoints(45),
        schemaPattern_15,
      ),
      fileSystemId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_2),
        ),
      ),
      subnetId: Schema_String.check(
        Schema_isMinCodePoints(15),
        Schema_isMaxCodePoints(47),
        schemaPattern_12,
      ),
      ipv4Address: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(15),
            schemaPattern_13,
          ),
        ),
      ),
      ipv6Address: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(39),
          ),
        ),
      ),
      networkInterfaceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(11),
              Schema_isMaxCodePoints(43),
              schemaPattern_14,
            ),
          ).check(Schema_isMaxLength(100)),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(LifeCycleState)),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateMountTargetResponseContent =
  typeof CreateMountTargetResponseContent.Type;

export const GetFileSystemResponseContent = CreateFileSystemResponseContent;

export type GetFileSystemResponseContent =
  typeof GetFileSystemResponseContent.Type;

export const GetMountTargetResponseContent = CreateMountTargetResponseContent;

export type GetMountTargetResponseContent =
  typeof GetMountTargetResponseContent.Type;

export const UpdateMountTargetResponseContent =
  CreateMountTargetResponseContent;

export type UpdateMountTargetResponseContent =
  typeof UpdateMountTargetResponseContent.Type;

export const ListFileSystemsDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    fileSystemArn: Schema_String.check(schemaPattern_11),
    fileSystemId: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_6),
      ),
    ),
    bucket: Schema_String.check(schemaPattern_7),
    status: LifeCycleState,
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_String.check(
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    ownerId: Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
  }).annotate({ identifier: "ListFileSystemsDescription" }),
);

export type ListFileSystemsDescription = typeof ListFileSystemsDescription.Type;

export const ListMountTargetsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      availabilityZoneId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      fileSystemId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_2),
        ),
      ),
      ipv4Address: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(15),
            schemaPattern_13,
          ),
        ),
      ),
      ipv6Address: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(39),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(LifeCycleState)),
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      mountTargetId: Schema_String.check(
        Schema_isMinCodePoints(22),
        Schema_isMaxCodePoints(45),
        schemaPattern_15,
      ),
      networkInterfaceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ownerId: Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
      subnetId: Schema_String.check(
        Schema_isMinCodePoints(15),
        Schema_isMaxCodePoints(47),
        schemaPattern_12,
      ),
      vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListMountTargetsDescription" }),
);

export type ListMountTargetsDescription =
  typeof ListMountTargetsDescription.Type;

export const CreateMountTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileSystemId: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    subnetId: Schema_String.check(
      Schema_isMinCodePoints(15),
      Schema_isMaxCodePoints(47),
      schemaPattern_12,
    ),
    ipv4Address: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(15),
          schemaPattern_13,
        ),
      ),
    ),
    ipv6Address: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(39),
        ),
      ),
    ),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IpAddressType)),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(11),
            Schema_isMaxCodePoints(43),
            schemaPattern_14,
          ),
        ).check(Schema_isMaxLength(100)),
      ),
    ),
  }),
);

export type CreateMountTargetRequest = typeof CreateMountTargetRequest.Type;

export const RootDirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_18,
        ),
      ),
    ),
    creationPermissions: Schema_optionalKey(
      optionalRestJsonMember(CreationPermissions),
    ),
  }).annotate({ identifier: "RootDirectory" }),
);

export type RootDirectory = typeof RootDirectory.Type;

export const ImportDataRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefix: Schema_String.check(schemaPattern_8),
    trigger: ImportTrigger,
    sizeLessThan: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(52673613135872).annotate({
        expected: "a value less than or equal to 52673613135872",
      }),
    ),
  }).annotate({ identifier: "ImportDataRule" }),
);

export type ImportDataRule = typeof ImportDataRule.Type;

export const ListFileSystemsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      fileSystems: Schema_Array(ListFileSystemsDescription),
    }),
);

export type ListFileSystemsResponseContent =
  typeof ListFileSystemsResponseContent.Type;

export const ListMountTargetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      mountTargets: Schema_Array(ListMountTargetsDescription),
    }),
);

export type ListMountTargetsResponseContent =
  typeof ListMountTargetsResponseContent.Type;

export const CreateAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    fileSystemId: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    posixUser: Schema_optionalKey(optionalRestJsonMember(PosixUser)),
    rootDirectory: Schema_optionalKey(optionalRestJsonMember(RootDirectory)),
  }),
);

export type CreateAccessPointRequest = typeof CreateAccessPointRequest.Type;

export const CreateAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessPointArn: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      accessPointId: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      fileSystemId: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      status: LifeCycleState,
      ownerId: Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
      posixUser: Schema_optionalKey(optionalRestJsonMember(PosixUser)),
      rootDirectory: Schema_optionalKey(optionalRestJsonMember(RootDirectory)),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_6),
        ),
      ),
    }),
  );

export type CreateAccessPointResponseContent =
  typeof CreateAccessPointResponseContent.Type;

export const GetAccessPointResponseContent = CreateAccessPointResponseContent;

export type GetAccessPointResponseContent =
  typeof GetAccessPointResponseContent.Type;

export const ListAccessPointsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessPointArn: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      accessPointId: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      fileSystemId: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      status: LifeCycleState,
      ownerId: Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
      posixUser: Schema_optionalKey(optionalRestJsonMember(PosixUser)),
      rootDirectory: Schema_optionalKey(optionalRestJsonMember(RootDirectory)),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_6),
        ),
      ),
    }).annotate({ identifier: "ListAccessPointsDescription" }),
);

export type ListAccessPointsDescription =
  typeof ListAccessPointsDescription.Type;

export const GetSynchronizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      latestVersionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      importDataRules: Schema_Array(ImportDataRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      expirationDataRules: Schema_Array(ExpirationDataRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
  );

export type GetSynchronizationConfigurationResponseContent =
  typeof GetSynchronizationConfigurationResponseContent.Type;

export const PutSynchronizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fileSystemId: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      latestVersionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      importDataRules: Schema_Array(ImportDataRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      expirationDataRules: Schema_Array(ExpirationDataRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
  );

export type PutSynchronizationConfigurationRequest =
  typeof PutSynchronizationConfigurationRequest.Type;

export const ListAccessPointsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accessPoints: Schema_Array(ListAccessPointsDescription),
    }),
);

export type ListAccessPointsResponseContent =
  typeof ListAccessPointsResponseContent.Type;
