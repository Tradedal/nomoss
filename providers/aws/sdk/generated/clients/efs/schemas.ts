// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\\/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\\/mrk-[0-9a-f]{32})|(alias\\/[a-zA-Z0-9/_-]+))))$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^subnet-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^fsmt-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\/|(\\/(?!\\.)[^$#<>;`|&?{}^*/\\n]+){1,4})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-7]{3,4}$", "u")),
);

export const AccessPointAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    AccessPointId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_3,
    ),
  }),
);

export type AccessPointAlreadyExists = typeof AccessPointAlreadyExists.Type;

export const AccessPointLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  Schema.Struct({
    ErrorCode: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    ),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const FileSystemAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ErrorCode: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    Message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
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
  Schema.Struct({
    AccessPointId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequest.Type;

export const AccessPointNotFound = AccessPointLimitExceeded;

export type AccessPointNotFound = typeof AccessPointNotFound.Type;

export const DeleteFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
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
  Schema.Struct({
    MountTargetId: Schema.String.check(
      Schema.isMinCodePoints(13).annotate({
        expected: "a string with at least 13 code points",
      }),
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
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
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_13,
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type DeleteTagsRequest = typeof DeleteTagsRequest.Type;

export const DescribeAccessPointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      AccessPointId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_3,
          ),
        ),
      ),
      FileSystemId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      FileSystemId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_2,
          ),
        ),
      ),
      Policy: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(20000).annotate({
              expected: "a string with at most 20000 code points",
            }),
            schemaPattern_14,
          ),
        ),
      ),
    }),
  );

export type DescribeFileSystemPolicyResponseContent =
  typeof DescribeFileSystemPolicyResponseContent.Type;

export const DescribeFileSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxItems: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Marker: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    CreationToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    FileSystemId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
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
    Schema.Struct({
      SecurityGroups: Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(11).annotate({
            expected: "a string with at least 11 code points",
          }),
          Schema.isMaxCodePoints(43).annotate({
            expected: "a string with at most 43 code points",
          }),
          schemaPattern_10,
        ),
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
  );

export type DescribeMountTargetSecurityGroupsResponseContent =
  typeof DescribeMountTargetSecurityGroupsResponseContent.Type;

export const IncorrectMountTargetState = AccessPointLimitExceeded;

export type IncorrectMountTargetState = typeof IncorrectMountTargetState.Type;

export const DescribeMountTargetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MaxItems: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      Marker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      FileSystemId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_2,
          ),
        ),
      ),
      MountTargetId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(13).annotate({
              expected: "a string with at least 13 code points",
            }),
            Schema.isMaxCodePoints(45).annotate({
              expected: "a string with at most 45 code points",
            }),
            schemaPattern_11,
          ),
        ),
      ),
      AccessPointId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      FileSystemId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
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
  Schema.Struct({
    MaxItems: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Marker: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
  }),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_15,
    ),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ModifyMountTargetSecurityGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MountTargetId: Schema.String.check(
        Schema.isMinCodePoints(13).annotate({
          expected: "a string with at least 13 code points",
        }),
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
        schemaPattern_11,
      ),
      SecurityGroups: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinCodePoints(11).annotate({
                expected: "a string with at least 11 code points",
              }),
              Schema.isMaxCodePoints(43).annotate({
                expected: "a string with at most 43 code points",
              }),
              schemaPattern_10,
            ),
          ).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(100).annotate({
              expected: "a value with a length of at most 100",
            }),
          ),
        ),
      ),
    }),
  );

export type ModifyMountTargetSecurityGroupsRequest =
  typeof ModifyMountTargetSecurityGroupsRequest.Type;

export const PutFileSystemPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    Policy: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
      schemaPattern_14,
    ),
    BypassPolicyLockoutSafetyCheck: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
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
  Schema.Struct({
    ResourceId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_15,
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_13,
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TooManyRequests = AccessPointLimitExceeded;

export type TooManyRequests = typeof TooManyRequests.Type;

export const ReplicationAlreadyExists = ThrottlingException;

export type ReplicationAlreadyExists = typeof ReplicationAlreadyExists.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_13,
    ),
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PosixUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Uid: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Gid: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    SecondaryGids: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(4294967295).annotate({
              expected: "a value less than or equal to 4294967295",
            }),
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(16).annotate({
            expected: "a value with a length of at most 16",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PosixUser" }),
);

export type PosixUser = typeof PosixUser.Type;

export const LifeCycleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LifeCycleState" }),
);

export type LifeCycleState = typeof LifeCycleState.Type;

export const PerformanceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PerformanceMode" }),
);

export type PerformanceMode = typeof PerformanceMode.Type;

export const ThroughputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ThroughputMode" }),
);

export type ThroughputMode = typeof ThroughputMode.Type;

export const FileSystemSize = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Timestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    ValueInIA: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ValueInStandard: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ValueInArchive: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FileSystemSize" }),
);

export type FileSystemSize = typeof FileSystemSize.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const DestinationToCreate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_12,
        ),
      ),
    ),
    AvailabilityZoneName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    KmsKeyId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    FileSystemId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    RoleArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "DestinationToCreate" }),
);

export type DestinationToCreate = typeof DestinationToCreate.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DeletionMode" }),
);

export type DeletionMode = typeof DeletionMode.Type;

export const ResourceIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceIdType" }),
);

export type ResourceIdType = typeof ResourceIdType.Type;

export const ReplicationOverwriteProtection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "ReplicationOverwriteProtection" }),
);

export type ReplicationOverwriteProtection =
  typeof ReplicationOverwriteProtection.Type;

export const CreationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OwnerUid: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    OwnerGid: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Permissions: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(4).annotate({
        expected: "a string with at most 4 code points",
      }),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "CreationInfo" }),
);

export type CreationInfo = typeof CreationInfo.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const TransitionToIARules = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TransitionToIARules" }),
);

export type TransitionToIARules = typeof TransitionToIARules.Type;

export const TransitionToPrimaryStorageClassRules =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "TransitionToPrimaryStorageClassRules",
    }),
  );

export type TransitionToPrimaryStorageClassRules =
  typeof TransitionToPrimaryStorageClassRules.Type;

export const TransitionToArchiveRules = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TransitionToArchiveRules" }),
);

export type TransitionToArchiveRules = typeof TransitionToArchiveRules.Type;

export const CreateTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    Tags: Schema.Array(Tag),
  }),
);

export type CreateTagsRequest = typeof CreateTagsRequest.Type;

export const DescribeTagsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Marker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema.Array(Tag),
      NextMarker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_15,
    ),
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateMountTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OwnerId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(14).annotate({
              expected: "a string with at most 14 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      MountTargetId: Schema.String.check(
        Schema.isMinCodePoints(13).annotate({
          expected: "a string with at least 13 code points",
        }),
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
        schemaPattern_11,
      ),
      FileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      SubnetId: Schema.String.check(
        Schema.isMinCodePoints(15).annotate({
          expected: "a string with at least 15 code points",
        }),
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
        schemaPattern_8,
      ),
      LifeCycleState: LifeCycleState,
      IpAddress: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(7).annotate({
              expected: "a string with at least 7 code points",
            }),
            Schema.isMaxCodePoints(15).annotate({
              expected: "a string with at most 15 code points",
            }),
            schemaPattern_9,
          ),
        ),
      ),
      Ipv6Address: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(3).annotate({
              expected: "a string with at least 3 code points",
            }),
            Schema.isMaxCodePoints(39).annotate({
              expected: "a string with at most 39 code points",
            }),
          ),
        ),
      ),
      NetworkInterfaceId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      AvailabilityZoneId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      AvailabilityZoneName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      VpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateMountTargetResponseContent =
  typeof CreateMountTargetResponseContent.Type;

export const MountTargetDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OwnerId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    MountTargetId: Schema.String.check(
      Schema.isMinCodePoints(13).annotate({
        expected: "a string with at least 13 code points",
      }),
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
      schemaPattern_11,
    ),
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    SubnetId: Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
      schemaPattern_8,
    ),
    LifeCycleState: LifeCycleState,
    IpAddress: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(7).annotate({
            expected: "a string with at least 7 code points",
          }),
          Schema.isMaxCodePoints(15).annotate({
            expected: "a string with at most 15 code points",
          }),
          schemaPattern_9,
        ),
      ),
    ),
    Ipv6Address: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(39).annotate({
            expected: "a string with at most 39 code points",
          }),
        ),
      ),
    ),
    NetworkInterfaceId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    AvailabilityZoneId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    AvailabilityZoneName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    VpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "MountTargetDescription" }),
);

export type MountTargetDescription = typeof MountTargetDescription.Type;

export const CreateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreationToken: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    PerformanceMode: Schema.optionalKey(
      optionalRestJsonMember(PerformanceMode),
    ),
    Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    KmsKeyId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
    ProvisionedThroughputInMibps: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AvailabilityZoneName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    Backup: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
  }),
);

export type CreateFileSystemRequest = typeof CreateFileSystemRequest.Type;

export const UpdateFileSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
    ProvisionedThroughputInMibps: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateFileSystemRequest = typeof UpdateFileSystemRequest.Type;

export const CreateMountTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    SubnetId: Schema.String.check(
      Schema.isMinCodePoints(15).annotate({
        expected: "a string with at least 15 code points",
      }),
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
      schemaPattern_8,
    ),
    IpAddress: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(7).annotate({
            expected: "a string with at least 7 code points",
          }),
          Schema.isMaxCodePoints(15).annotate({
            expected: "a string with at most 15 code points",
          }),
          schemaPattern_9,
        ),
      ),
    ),
    Ipv6Address: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(39).annotate({
            expected: "a string with at most 39 code points",
          }),
        ),
      ),
    ),
    IpAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    SecurityGroups: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(11).annotate({
              expected: "a string with at least 11 code points",
            }),
            Schema.isMaxCodePoints(43).annotate({
              expected: "a string with at most 43 code points",
            }),
            schemaPattern_10,
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    ),
  }),
);

export type CreateMountTargetRequest = typeof CreateMountTargetRequest.Type;

export const CreateReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceFileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      Destinations: Schema.Array(DestinationToCreate),
    }),
  );

export type CreateReplicationConfigurationRequest =
  typeof CreateReplicationConfigurationRequest.Type;

export const DeleteReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceFileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      DeletionMode: Schema.optionalKey(optionalRestJsonMember(DeletionMode)),
    }),
  );

export type DeleteReplicationConfigurationRequest =
  typeof DeleteReplicationConfigurationRequest.Type;

export const PutAccountPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceIdType: ResourceIdType,
    }),
);

export type PutAccountPreferencesRequest =
  typeof PutAccountPreferencesRequest.Type;

export const UpdateFileSystemProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      ReplicationOverwriteProtection: Schema.optionalKey(
        optionalRestJsonMember(ReplicationOverwriteProtection),
      ),
    }),
  );

export type UpdateFileSystemProtectionRequest =
  typeof UpdateFileSystemProtectionRequest.Type;

export const UpdateFileSystemProtectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReplicationOverwriteProtection: Schema.optionalKey(
        optionalRestJsonMember(ReplicationOverwriteProtection),
      ),
    }),
  );

export type UpdateFileSystemProtectionResponseContent =
  typeof UpdateFileSystemProtectionResponseContent.Type;

export const FileSystemProtectionDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReplicationOverwriteProtection: Schema.optionalKey(
        optionalRestJsonMember(ReplicationOverwriteProtection),
      ),
    }).annotate({ identifier: "FileSystemProtectionDescription" }),
);

export type FileSystemProtectionDescription =
  typeof FileSystemProtectionDescription.Type;

export const RootDirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
          schemaPattern_16,
        ),
      ),
    ),
    CreationInfo: Schema.optionalKey(optionalRestJsonMember(CreationInfo)),
  }).annotate({ identifier: "RootDirectory" }),
);

export type RootDirectory = typeof RootDirectory.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ReplicationStatus,
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    Region: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_12,
    ),
    LastReplicatedTimestamp: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    OwnerId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    StatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RoleArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ResourceIdPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceIdType: Schema.optionalKey(optionalRestJsonMember(ResourceIdType)),
    Resources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Resource)),
    ),
  }).annotate({ identifier: "ResourceIdPreference" }),
);

export type ResourceIdPreference = typeof ResourceIdPreference.Type;

export const BackupPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Status,
  }).annotate({ identifier: "BackupPolicy" }),
);

export type BackupPolicy = typeof BackupPolicy.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TransitionToIA: Schema.optionalKey(
      optionalRestJsonMember(TransitionToIARules),
    ),
    TransitionToPrimaryStorageClass: Schema.optionalKey(
      optionalRestJsonMember(TransitionToPrimaryStorageClassRules),
    ),
    TransitionToArchive: Schema.optionalKey(
      optionalRestJsonMember(TransitionToArchiveRules),
    ),
  }).annotate({ identifier: "LifecyclePolicy" }),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const DescribeMountTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      MountTargets: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(MountTargetDescription)),
      ),
      NextMarker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      OwnerId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(14).annotate({
          expected: "a string with at most 14 code points",
        }),
        schemaPattern_5,
      ),
      CreationToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      FileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      FileSystemArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      LifeCycleState: LifeCycleState,
      Name: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
            schemaPattern_7,
          ),
        ),
      ),
      NumberOfMountTargets: Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      SizeInBytes: FileSystemSize,
      PerformanceMode: PerformanceMode,
      Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      KmsKeyId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_6,
          ),
        ),
      ),
      ThroughputMode: Schema.optionalKey(
        optionalRestJsonMember(ThroughputMode),
      ),
      ProvisionedThroughputInMibps: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      AvailabilityZoneName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      AvailabilityZoneId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      Tags: Schema.Array(Tag),
      FileSystemProtection: Schema.optionalKey(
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
  Schema.Struct({
    OwnerId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(14).annotate({
        expected: "a string with at most 14 code points",
      }),
      schemaPattern_5,
    ),
    CreationToken: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    FileSystemArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    CreationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    LifeCycleState: LifeCycleState,
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
          schemaPattern_7,
        ),
      ),
    ),
    NumberOfMountTargets: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    SizeInBytes: FileSystemSize,
    PerformanceMode: PerformanceMode,
    Encrypted: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    KmsKeyId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_6,
        ),
      ),
    ),
    ThroughputMode: Schema.optionalKey(optionalRestJsonMember(ThroughputMode)),
    ProvisionedThroughputInMibps: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AvailabilityZoneName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    AvailabilityZoneId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    Tags: Schema.Array(Tag),
    FileSystemProtection: Schema.optionalKey(
      optionalRestJsonMember(FileSystemProtectionDescription),
    ),
  }).annotate({ identifier: "FileSystemDescription" }),
);

export type FileSystemDescription = typeof FileSystemDescription.Type;

export const CreateAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_2,
    ),
    PosixUser: Schema.optionalKey(optionalRestJsonMember(PosixUser)),
    RootDirectory: Schema.optionalKey(optionalRestJsonMember(RootDirectory)),
  }),
);

export type CreateAccessPointRequest = typeof CreateAccessPointRequest.Type;

export const CreateAccessPointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
      AccessPointId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_3,
          ),
        ),
      ),
      AccessPointArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_4,
          ),
        ),
      ),
      FileSystemId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern_2,
          ),
        ),
      ),
      PosixUser: Schema.optionalKey(optionalRestJsonMember(PosixUser)),
      RootDirectory: Schema.optionalKey(optionalRestJsonMember(RootDirectory)),
      OwnerId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(14).annotate({
              expected: "a string with at most 14 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      LifeCycleState: Schema.optionalKey(
        optionalRestJsonMember(LifeCycleState),
      ),
    }),
  );

export type CreateAccessPointResponseContent =
  typeof CreateAccessPointResponseContent.Type;

export const AccessPointDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    AccessPointId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
    AccessPointArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    FileSystemId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    PosixUser: Schema.optionalKey(optionalRestJsonMember(PosixUser)),
    RootDirectory: Schema.optionalKey(optionalRestJsonMember(RootDirectory)),
    OwnerId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(14).annotate({
            expected: "a string with at most 14 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    LifeCycleState: Schema.optionalKey(optionalRestJsonMember(LifeCycleState)),
  }).annotate({ identifier: "AccessPointDescription" }),
);

export type AccessPointDescription = typeof AccessPointDescription.Type;

export const CreateReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SourceFileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      SourceFileSystemRegion: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_12,
      ),
      SourceFileSystemArn: Schema.String,
      OriginalSourceFileSystemArn: Schema.String,
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Destinations: Schema.Array(Destination),
      SourceFileSystemOwnerId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(14).annotate({
              expected: "a string with at most 14 code points",
            }),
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
    Schema.Struct({
      SourceFileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      SourceFileSystemRegion: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_12,
      ),
      SourceFileSystemArn: Schema.String,
      OriginalSourceFileSystemArn: Schema.String,
      CreationTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Destinations: Schema.Array(Destination),
      SourceFileSystemOwnerId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(14).annotate({
              expected: "a string with at most 14 code points",
            }),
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
    Schema.Struct({
      ResourceIdPreference: Schema.optionalKey(
        optionalRestJsonMember(ResourceIdPreference),
      ),
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      ResourceIdPreference: Schema.optionalKey(
        optionalRestJsonMember(ResourceIdPreference),
      ),
    }),
  );

export type PutAccountPreferencesResponseContent =
  typeof PutAccountPreferencesResponseContent.Type;

export const DescribeBackupPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BackupPolicy: Schema.optionalKey(optionalRestJsonMember(BackupPolicy)),
    }),
  );

export type DescribeBackupPolicyResponseContent =
  typeof DescribeBackupPolicyResponseContent.Type;

export const PutBackupPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FileSystemId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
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
    Schema.Struct({
      LifecyclePolicies: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(LifecyclePolicy).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(3).annotate({
              expected: "a value with a length of at most 3",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeLifecycleConfigurationResponseContent =
  typeof DescribeLifecycleConfigurationResponseContent.Type;

export const PutLifecycleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FileSystemId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_2,
      ),
      LifecyclePolicies: Schema.Array(LifecyclePolicy).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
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
    Schema.Struct({
      Marker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      FileSystems: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FileSystemDescription)),
      ),
      NextMarker: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      AccessPoints: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AccessPointDescription)),
      ),
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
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
    Schema.Struct({
      Replications: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(ReplicationConfigurationDescription),
        ),
      ),
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeReplicationConfigurationsResponseContent =
  typeof DescribeReplicationConfigurationsResponseContent.Type;
