// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z]{2,4}-((iso[a-z]{0,1}-)|(gov-)|(de-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\/|(\\/(?!\\.)[^$#<>;`|&?{}^*/\\n]+){1,4})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-7]{3,4}$", "u")),
);

export const AccessPointAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: Schema_String.check(isMinLength(1)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    AccessPointId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
  }),
);

export type AccessPointAlreadyExists = typeof AccessPointAlreadyExists.Type;

export const AccessPointLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: Schema_String.check(isMinLength(1)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessPointLimitExceeded = typeof AccessPointLimitExceeded.Type;

export const BadRequest = AccessPointLimitExceeded;

export type BadRequest = typeof BadRequest.Type;

export const FileSystemNotFound = AccessPointLimitExceeded;

export type FileSystemNotFound = typeof FileSystemNotFound.Type;

export const IncorrectFileSystemLifeCycleState = AccessPointLimitExceeded;

export type IncorrectFileSystemLifeCycleState =
  typeof IncorrectFileSystemLifeCycleState.Type;

export const InternalServerError = AccessPointLimitExceeded;

export type InternalServerError = typeof InternalServerError.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const FileSystemAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: Schema_String.check(isMinLength(1)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type FileSystemAlreadyExists = typeof FileSystemAlreadyExists.Type;

export const FileSystemLimitExceeded = AccessPointLimitExceeded;

export type FileSystemLimitExceeded = typeof FileSystemLimitExceeded.Type;

export const InsufficientThroughputCapacity = AccessPointLimitExceeded;

export type InsufficientThroughputCapacity =
  typeof InsufficientThroughputCapacity.Type;

export const ThroughputLimitExceeded = AccessPointLimitExceeded;

export type ThroughputLimitExceeded = typeof ThroughputLimitExceeded.Type;

export const UnsupportedAvailabilityZone = AccessPointLimitExceeded;

export type UnsupportedAvailabilityZone =
  typeof UnsupportedAvailabilityZone.Type;

export const AvailabilityZonesMismatch = ThrottlingException;

export type AvailabilityZonesMismatch = typeof AvailabilityZonesMismatch.Type;

export const IpAddressInUse = AccessPointLimitExceeded;

export type IpAddressInUse = typeof IpAddressInUse.Type;

export const MountTargetConflict = AccessPointLimitExceeded;

export type MountTargetConflict = typeof MountTargetConflict.Type;

export const NetworkInterfaceLimitExceeded = AccessPointLimitExceeded;

export type NetworkInterfaceLimitExceeded =
  typeof NetworkInterfaceLimitExceeded.Type;

export const NoFreeAddressesInSubnet = AccessPointLimitExceeded;

export type NoFreeAddressesInSubnet = typeof NoFreeAddressesInSubnet.Type;

export const SecurityGroupLimitExceeded = AccessPointLimitExceeded;

export type SecurityGroupLimitExceeded = typeof SecurityGroupLimitExceeded.Type;

export const SecurityGroupNotFound = AccessPointLimitExceeded;

export type SecurityGroupNotFound = typeof SecurityGroupNotFound.Type;

export const SubnetNotFound = AccessPointLimitExceeded;

export type SubnetNotFound = typeof SubnetNotFound.Type;

export const ConflictException = ThrottlingException;

export type ConflictException = typeof ConflictException.Type;

export const ReplicationNotFound = ThrottlingException;

export type ReplicationNotFound = typeof ReplicationNotFound.Type;

export const ValidationException = AccessPointLimitExceeded;

export type ValidationException = typeof ValidationException.Type;

export const DeleteAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessPointId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequest.Type;

export const AccessPointNotFound = AccessPointLimitExceeded;

export type AccessPointNotFound = typeof AccessPointNotFound.Type;

export const DeleteFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DeleteFileSystemRequest = typeof DeleteFileSystemRequest.Type;

export const FileSystemInUse = AccessPointLimitExceeded;

export type FileSystemInUse = typeof FileSystemInUse.Type;

export const DeleteFileSystemPolicyRequest = DeleteFileSystemRequest;

export type DeleteFileSystemPolicyRequest =
  typeof DeleteFileSystemPolicyRequest.Type;

export const DeleteMountTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MountTargetId: Schema_String.check(
      isMinCodePoints(13),
      isMaxCodePoints(45),
      schemaPattern_11,
    ),
  }),
);

export type DeleteMountTargetRequest = typeof DeleteMountTargetRequest.Type;

export const DependencyTimeout = AccessPointLimitExceeded;

export type DependencyTimeout = typeof DependencyTimeout.Type;

export const MountTargetNotFound = AccessPointLimitExceeded;

export type MountTargetNotFound = typeof MountTargetNotFound.Type;

export const DeleteTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const DescribeAccessPointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      AccessPointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      FileSystemId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DescribeAccessPointsRequest =
  typeof DescribeAccessPointsRequest.Type;

export const DescribeAccountPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeAccountPreferencesRequest =
  typeof DescribeAccountPreferencesRequest.Type;

export const DescribeBackupPolicyRequest = DeleteFileSystemRequest;

export type DescribeBackupPolicyRequest =
  typeof DescribeBackupPolicyRequest.Type;

export const PolicyNotFound = ThrottlingException;

export type PolicyNotFound = typeof PolicyNotFound.Type;

export const DescribeFileSystemPolicyRequest = DeleteFileSystemRequest;

export type DescribeFileSystemPolicyRequest =
  typeof DescribeFileSystemPolicyRequest.Type;

export const DescribeFileSystemPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      Policy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(20000),
            schemaPattern_14,
          ),
        ),
      ),
    }),
  );

export type DescribeFileSystemPolicyResponseContent =
  typeof DescribeFileSystemPolicyResponseContent.Type;

export const DescribeFileSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Marker: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    CreationToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    FileSystemId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DescribeFileSystemsRequest = typeof DescribeFileSystemsRequest.Type;

export const DescribeLifecycleConfigurationRequest = DeleteFileSystemRequest;

export type DescribeLifecycleConfigurationRequest =
  typeof DescribeLifecycleConfigurationRequest.Type;

export const DescribeMountTargetSecurityGroupsRequest =
  DeleteMountTargetRequest;

export type DescribeMountTargetSecurityGroupsRequest =
  typeof DescribeMountTargetSecurityGroupsRequest.Type;

export const DescribeMountTargetSecurityGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecurityGroups: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(isMinLength(0), isMaxLength(100)),
    }),
  );

export type DescribeMountTargetSecurityGroupsResponseContent =
  typeof DescribeMountTargetSecurityGroupsResponseContent.Type;

export const IncorrectMountTargetState = AccessPointLimitExceeded;

export type IncorrectMountTargetState = typeof IncorrectMountTargetState.Type;

export const DescribeMountTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxItems: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Marker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      FileSystemId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      MountTargetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(13),
            isMaxCodePoints(45),
            schemaPattern_11,
          ),
        ),
      ),
      AccessPointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type DescribeMountTargetsRequest =
  typeof DescribeMountTargetsRequest.Type;

export const DescribeReplicationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeReplicationConfigurationsRequest =
  typeof DescribeReplicationConfigurationsRequest.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Marker: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ModifyMountTargetSecurityGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MountTargetId: Schema_String.check(
        isMinCodePoints(13),
        isMaxCodePoints(45),
        schemaPattern_11,
      ),
      SecurityGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(11),
              isMaxCodePoints(43),
              schemaPattern_10,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }),
  );

export type ModifyMountTargetSecurityGroupsRequest =
  typeof ModifyMountTargetSecurityGroupsRequest.Type;

export const PutFileSystemPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    Policy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20000),
      schemaPattern_14,
    ),
    BypassPolicyLockoutSafetyCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type PutFileSystemPolicyRequest = typeof PutFileSystemPolicyRequest.Type;

export const PutFileSystemPolicyResponseContent =
  DescribeFileSystemPolicyResponseContent;

export type PutFileSystemPolicyResponseContent =
  typeof PutFileSystemPolicyResponseContent.Type;

export const InvalidPolicyException = ThrottlingException;

export type InvalidPolicyException = typeof InvalidPolicyException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TooManyRequests = AccessPointLimitExceeded;

export type TooManyRequests = typeof TooManyRequests.Type;

export const ReplicationAlreadyExists = ThrottlingException;

export type ReplicationAlreadyExists = typeof ReplicationAlreadyExists.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_13,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PosixUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uid: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Gid: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    SecondaryGids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(4294967295).annotate({
              expected: "a value less than or equal to 4294967295",
            }),
          ),
        ).check(isMinLength(0), isMaxLength(16)),
      ),
    ),
  }).annotate({ identifier: "PosixUser" }),
);

export type PosixUser = typeof PosixUser.Type;

export const LifeCycleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifeCycleState" }),
);

export type LifeCycleState = typeof LifeCycleState.Type;

export const PerformanceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PerformanceMode" }),
);

export type PerformanceMode = typeof PerformanceMode.Type;

export const ThroughputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThroughputMode" }),
);

export type ThroughputMode = typeof ThroughputMode.Type;

export const FileSystemSize = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ValueInIA: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ValueInStandard: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ValueInArchive: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FileSystemSize" }),
);

export type FileSystemSize = typeof FileSystemSize.Type;

export const NetworkOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkOrigin" }),
);

export type NetworkOrigin = typeof NetworkOrigin.Type;

export const MountSessionEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    Ipv4Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(15),
          schemaPattern_9,
        ),
      ),
    ),
    Ipv6Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(39)),
      ),
    ),
    Port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    MountToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    IssuedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MountSessionEndpoint" }),
);

export type MountSessionEndpoint = typeof MountSessionEndpoint.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const DestinationToCreate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_12,
        ),
      ),
    ),
    AvailabilityZoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    FileSystemId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "DestinationToCreate" }),
);

export type DestinationToCreate = typeof DestinationToCreate.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeletionMode" }),
);

export type DeletionMode = typeof DeletionMode.Type;

export const ResourceIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceIdType" }),
);

export type ResourceIdType = typeof ResourceIdType.Type;

export const ReplicationOverwriteProtection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ReplicationOverwriteProtection" }),
);

export type ReplicationOverwriteProtection =
  typeof ReplicationOverwriteProtection.Type;

export const CreationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerUid: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    OwnerGid: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Permissions: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(4),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "CreationInfo" }),
);

export type CreationInfo = typeof CreationInfo.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const TransitionToIARules = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransitionToIARules" }),
);

export type TransitionToIARules = typeof TransitionToIARules.Type;

export const TransitionToPrimaryStorageClassRules =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TransitionToPrimaryStorageClassRules",
    }),
  );

export type TransitionToPrimaryStorageClassRules =
  typeof TransitionToPrimaryStorageClassRules.Type;

export const TransitionToArchiveRules = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransitionToArchiveRules" }),
);

export type TransitionToArchiveRules = typeof TransitionToArchiveRules.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    Tags: Schema_Array(Tag),
  }),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const DescribeTagsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Marker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_Array(Tag),
      NextMarker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type DescribeTagsResponseContent =
  typeof DescribeTagsResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateMountTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OwnerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(14),
            schemaPattern_5,
          ),
        ),
      ),
      MountTargetId: Schema_String.check(
        isMinCodePoints(13),
        isMaxCodePoints(45),
        schemaPattern_11,
      ),
      FileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      SubnetId: Schema_String.check(
        isMinCodePoints(15),
        isMaxCodePoints(47),
        schemaPattern_8,
      ),
      LifeCycleState: LifeCycleState,
      IpAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(7),
            isMaxCodePoints(15),
            schemaPattern_9,
          ),
        ),
      ),
      Ipv6Address: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(39)),
        ),
      ),
      NetworkInterfaceId: optionalKey(optionalRestJsonMember(Schema_String)),
      AvailabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
      AvailabilityZoneName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      VpcId: optionalKey(optionalRestJsonMember(Schema_String)),
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateMountTargetResponseContent =
  typeof CreateMountTargetResponseContent.Type;

export const MountTargetDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(14),
          schemaPattern_5,
        ),
      ),
    ),
    MountTargetId: Schema_String.check(
      isMinCodePoints(13),
      isMaxCodePoints(45),
      schemaPattern_11,
    ),
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    SubnetId: Schema_String.check(
      isMinCodePoints(15),
      isMaxCodePoints(47),
      schemaPattern_8,
    ),
    LifeCycleState: LifeCycleState,
    IpAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(15),
          schemaPattern_9,
        ),
      ),
    ),
    Ipv6Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(39)),
      ),
    ),
    NetworkInterfaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    AvailabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    AvailabilityZoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    VpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MountTargetDescription" }),
);

export type MountTargetDescription = typeof MountTargetDescription.Type;

export const CreateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    PerformanceMode: optionalKey(optionalRestJsonMember(PerformanceMode)),
    Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    ThroughputMode: optionalKey(optionalRestJsonMember(ThroughputMode)),
    ProvisionedThroughputInMibps: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AvailabilityZoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    Backup: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateFileSystemRequest = typeof CreateFileSystemRequest.Type;

export const UpdateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    ThroughputMode: optionalKey(optionalRestJsonMember(ThroughputMode)),
    ProvisionedThroughputInMibps: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateFileSystemRequest = typeof UpdateFileSystemRequest.Type;

export const CreateMountSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    PreferredAvailabilityZoneId: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    NetworkOrigin: optionalKey(optionalRestJsonMember(NetworkOrigin)),
  }),
);

export type CreateMountSessionRequest = typeof CreateMountSessionRequest.Type;

export const CreateMountSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      PreferredAvailabilityZoneId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Endpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(MountSessionEndpoint)),
      ),
    }),
  );

export type CreateMountSessionResponseContent =
  typeof CreateMountSessionResponseContent.Type;

export const CreateMountTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    SubnetId: Schema_String.check(
      isMinCodePoints(15),
      isMaxCodePoints(47),
      schemaPattern_8,
    ),
    IpAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(15),
          schemaPattern_9,
        ),
      ),
    ),
    Ipv6Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(39)),
      ),
    ),
    IpAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
    SecurityGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(11),
            isMaxCodePoints(43),
            schemaPattern_10,
          ),
        ).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }),
);

export type CreateMountTargetRequest = typeof CreateMountTargetRequest.Type;

export const CreateReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceFileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      Destinations: Schema_Array(DestinationToCreate),
    }),
  );

export type CreateReplicationConfigurationRequest =
  typeof CreateReplicationConfigurationRequest.Type;

export const DeleteReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceFileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      DeletionMode: optionalKey(optionalRestJsonMember(DeletionMode)),
    }),
  );

export type DeleteReplicationConfigurationRequest =
  typeof DeleteReplicationConfigurationRequest.Type;

export const PutAccountPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceIdType: ResourceIdType,
    }),
);

export type PutAccountPreferencesRequest =
  typeof PutAccountPreferencesRequest.Type;

export const UpdateFileSystemProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      ReplicationOverwriteProtection: optionalKey(
        optionalRestJsonMember(ReplicationOverwriteProtection),
      ),
    }),
  );

export type UpdateFileSystemProtectionRequest =
  typeof UpdateFileSystemProtectionRequest.Type;

export const UpdateFileSystemProtectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReplicationOverwriteProtection: optionalKey(
        optionalRestJsonMember(ReplicationOverwriteProtection),
      ),
    }),
  );

export type UpdateFileSystemProtectionResponseContent =
  typeof UpdateFileSystemProtectionResponseContent.Type;

export const FileSystemProtectionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicationOverwriteProtection: optionalKey(
        optionalRestJsonMember(ReplicationOverwriteProtection),
      ),
    }).annotate({ identifier: "FileSystemProtectionDescription" }),
);

export type FileSystemProtectionDescription =
  typeof FileSystemProtectionDescription.Type;

export const RootDirectory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_16,
        ),
      ),
    ),
    CreationInfo: optionalKey(optionalRestJsonMember(CreationInfo)),
  }).annotate({ identifier: "RootDirectory" }),
);

export type RootDirectory = typeof RootDirectory.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ReplicationStatus,
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    Region: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_12,
    ),
    LastReplicatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(14),
          schemaPattern_5,
        ),
      ),
    ),
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ResourceIdPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceIdType: optionalKey(optionalRestJsonMember(ResourceIdType)),
    Resources: optionalKey(optionalRestJsonMember(Schema_Array(Resource))),
  }).annotate({ identifier: "ResourceIdPreference" }),
);

export type ResourceIdPreference = typeof ResourceIdPreference.Type;

export const BackupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: Status,
  }).annotate({ identifier: "BackupPolicy" }),
);

export type BackupPolicy = typeof BackupPolicy.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransitionToIA: optionalKey(optionalRestJsonMember(TransitionToIARules)),
    TransitionToPrimaryStorageClass: optionalKey(
      optionalRestJsonMember(TransitionToPrimaryStorageClassRules),
    ),
    TransitionToArchive: optionalKey(
      optionalRestJsonMember(TransitionToArchiveRules),
    ),
  }).annotate({ identifier: "LifecyclePolicy" }),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const DescribeMountTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Marker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      MountTargets: optionalKey(
        optionalRestJsonMember(Schema_Array(MountTargetDescription)),
      ),
      NextMarker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeMountTargetsResponseContent =
  typeof DescribeMountTargetsResponseContent.Type;

export const CreateFileSystemResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OwnerId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(14),
        schemaPattern_5,
      ),
      CreationToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      FileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      FileSystemArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LifeCycleState: LifeCycleState,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      NumberOfMountTargets: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      SizeInBytes: FileSystemSize,
      PerformanceMode: PerformanceMode,
      Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      KmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
      ThroughputMode: optionalKey(optionalRestJsonMember(ThroughputMode)),
      ProvisionedThroughputInMibps: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AvailabilityZoneName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      AvailabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: Schema_Array(Tag),
      FileSystemProtection: optionalKey(
        optionalRestJsonMember(FileSystemProtectionDescription),
      ),
    }),
);

export type CreateFileSystemResponseContent =
  typeof CreateFileSystemResponseContent.Type;

export const UpdateFileSystemResponseContent = CreateFileSystemResponseContent;

export type UpdateFileSystemResponseContent =
  typeof UpdateFileSystemResponseContent.Type;

export const FileSystemDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OwnerId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(14),
      schemaPattern_5,
    ),
    CreationToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    FileSystemArn: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LifeCycleState: LifeCycleState,
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    NumberOfMountTargets: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    SizeInBytes: FileSystemSize,
    PerformanceMode: PerformanceMode,
    Encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    ThroughputMode: optionalKey(optionalRestJsonMember(ThroughputMode)),
    ProvisionedThroughputInMibps: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AvailabilityZoneName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    AvailabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_Array(Tag),
    FileSystemProtection: optionalKey(
      optionalRestJsonMember(FileSystemProtectionDescription),
    ),
  }).annotate({ identifier: "FileSystemDescription" }),
);

export type FileSystemDescription = typeof FileSystemDescription.Type;

export const CreateAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    PosixUser: optionalKey(optionalRestJsonMember(PosixUser)),
    RootDirectory: optionalKey(optionalRestJsonMember(RootDirectory)),
  }),
);

export type CreateAccessPointRequest = typeof CreateAccessPointRequest.Type;

export const CreateAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      AccessPointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      AccessPointArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      FileSystemId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      PosixUser: optionalKey(optionalRestJsonMember(PosixUser)),
      RootDirectory: optionalKey(optionalRestJsonMember(RootDirectory)),
      OwnerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(14),
            schemaPattern_5,
          ),
        ),
      ),
      LifeCycleState: optionalKey(optionalRestJsonMember(LifeCycleState)),
    }),
  );

export type CreateAccessPointResponseContent =
  typeof CreateAccessPointResponseContent.Type;

export const AccessPointDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    AccessPointId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    AccessPointArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    FileSystemId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    PosixUser: optionalKey(optionalRestJsonMember(PosixUser)),
    RootDirectory: optionalKey(optionalRestJsonMember(RootDirectory)),
    OwnerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(14),
          schemaPattern_5,
        ),
      ),
    ),
    LifeCycleState: optionalKey(optionalRestJsonMember(LifeCycleState)),
  }).annotate({ identifier: "AccessPointDescription" }),
);

export type AccessPointDescription = typeof AccessPointDescription.Type;

export const CreateReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceFileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      SourceFileSystemRegion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_12,
      ),
      SourceFileSystemArn: Schema_String,
      OriginalSourceFileSystemArn: Schema_String,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Destinations: Schema_Array(Destination),
      SourceFileSystemOwnerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(14),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateReplicationConfigurationResponseContent =
  typeof CreateReplicationConfigurationResponseContent.Type;

export const ReplicationConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceFileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      SourceFileSystemRegion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_12,
      ),
      SourceFileSystemArn: Schema_String,
      OriginalSourceFileSystemArn: Schema_String,
      CreationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Destinations: Schema_Array(Destination),
      SourceFileSystemOwnerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(14),
            schemaPattern_5,
          ),
        ),
      ),
    }).annotate({ identifier: "ReplicationConfigurationDescription" }),
  );

export type ReplicationConfigurationDescription =
  typeof ReplicationConfigurationDescription.Type;

export const DescribeAccountPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceIdPreference: optionalKey(
        optionalRestJsonMember(ResourceIdPreference),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeAccountPreferencesResponseContent =
  typeof DescribeAccountPreferencesResponseContent.Type;

export const PutAccountPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceIdPreference: optionalKey(
        optionalRestJsonMember(ResourceIdPreference),
      ),
    }),
  );

export type PutAccountPreferencesResponseContent =
  typeof PutAccountPreferencesResponseContent.Type;

export const DescribeBackupPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupPolicy: optionalKey(optionalRestJsonMember(BackupPolicy)),
    }),
  );

export type DescribeBackupPolicyResponseContent =
  typeof DescribeBackupPolicyResponseContent.Type;

export const PutBackupPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FileSystemId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    BackupPolicy: BackupPolicy,
  }),
);

export type PutBackupPolicyRequest = typeof PutBackupPolicyRequest.Type;

export const PutBackupPolicyResponseContent =
  DescribeBackupPolicyResponseContent;

export type PutBackupPolicyResponseContent =
  typeof PutBackupPolicyResponseContent.Type;

export const DescribeLifecycleConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LifecyclePolicies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LifecyclePolicy).check(isMinLength(0), isMaxLength(3)),
        ),
      ),
    }),
  );

export type DescribeLifecycleConfigurationResponseContent =
  typeof DescribeLifecycleConfigurationResponseContent.Type;

export const PutLifecycleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FileSystemId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      LifecyclePolicies: Schema_Array(LifecyclePolicy).check(
        isMinLength(0),
        isMaxLength(3),
      ),
    }),
  );

export type PutLifecycleConfigurationRequest =
  typeof PutLifecycleConfigurationRequest.Type;

export const PutLifecycleConfigurationResponseContent =
  DescribeLifecycleConfigurationResponseContent;

export type PutLifecycleConfigurationResponseContent =
  typeof PutLifecycleConfigurationResponseContent.Type;

export const DescribeFileSystemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Marker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      FileSystems: optionalKey(
        optionalRestJsonMember(Schema_Array(FileSystemDescription)),
      ),
      NextMarker: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeFileSystemsResponseContent =
  typeof DescribeFileSystemsResponseContent.Type;

export const DescribeAccessPointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessPoints: optionalKey(
        optionalRestJsonMember(Schema_Array(AccessPointDescription)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeAccessPointsResponseContent =
  typeof DescribeAccessPointsResponseContent.Type;

export const DescribeReplicationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Replications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationConfigurationDescription),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeReplicationConfigurationsResponseContent =
  typeof DescribeReplicationConfigurationsResponseContent.Type;
