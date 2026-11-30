// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import type {
  AwsQueryOperation,
  AwsServiceDefinition,
} from "@nomoss/aws/model";
import { Effect, Schema } from "effect";

export const ReplacementValueEntry = Schema.StructWithRest(
  Schema.Struct({
    Values: Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ReplacementValueEntry" });

export type ReplacementValueEntry = typeof ReplacementValueEntry.Type;

export const MapStringReplacementValueEntry = Schema.Record(
  Schema.String,
  ReplacementValueEntry,
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "mapStringReplacementValueEntry",
    }),
  );

export type MapStringReplacementValueEntry =
  typeof MapStringReplacementValueEntry.Type;

export const PermissionsBoundaryAttachmentType = Schema.Literal(
  "PermissionsBoundaryPolicy",
).annotate({ identifier: "PermissionsBoundaryAttachmentType" });

export type PermissionsBoundaryAttachmentType =
  typeof PermissionsBoundaryAttachmentType.Type;

export const AttachedPermissionsBoundary = Schema.StructWithRest(
  Schema.Struct({
    PermissionsBoundaryType: Schema.optionalKey(
      PermissionsBoundaryAttachmentType,
    ),
    PermissionsBoundaryArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AttachedPermissionsBoundary" });

export type AttachedPermissionsBoundary =
  typeof AttachedPermissionsBoundary.Type;

export const Tag = Schema.StructWithRest(
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
        }),
      ),
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Tag" });

export type Tag = typeof Tag.Type;

export const RoleLastUsed = Schema.StructWithRest(
  Schema.Struct({
    LastUsedDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Region: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RoleLastUsed" });

export type RoleLastUsed = typeof RoleLastUsed.Type;

export const SourceRoleTemplate = Schema.StructWithRest(
  Schema.Struct({
    TemplateArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    TemplateMinorVersion: Schema.Finite,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SourceRoleTemplate" });

export type SourceRoleTemplate = typeof SourceRoleTemplate.Type;

export const Role = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
        }),
      ),
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    RoleId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    AssumeRolePolicyDocument: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    RoleLastUsed: Schema.optionalKey(RoleLastUsed),
    SourceRoleTemplate: Schema.optionalKey(SourceRoleTemplate),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Role" });

export type Role = typeof Role.Type;

export const StatusType = Schema.Literals([
  "Active",
  "Inactive",
  "Expired",
]).annotate({ identifier: "statusType" });

export type StatusType = typeof StatusType.Type;

export const AccessKey = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    AccessKeyId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Status: StatusType,
    SecretAccessKey: Schema.String.annotate({ format: "password" }),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AccessKey" });

export type AccessKey = typeof AccessKey.Type;

export const PolicyParameterTypeEnum = Schema.Literals([
  "string",
  "stringList",
]).annotate({ identifier: "PolicyParameterTypeEnum" });

export type PolicyParameterTypeEnum = typeof PolicyParameterTypeEnum.Type;

export const PolicyParameter = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[ -~]+$",
          }),
        ),
    ),
    Values: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[ -~]+$",
          }),
        ),
      ),
    ),
    Type: Schema.optionalKey(PolicyParameterTypeEnum),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyParameter" });

export type PolicyParameter = typeof PolicyParameter.Type;

export const DelegationPermission = Schema.StructWithRest(
  Schema.Struct({
    PolicyTemplateArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Parameters: Schema.optionalKey(
      Schema.Array(PolicyParameter)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DelegationPermission" });

export type DelegationPermission = typeof DelegationPermission.Type;

export const Group = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
        }),
      ),
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    GroupId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    CreateDate: Schema.String.annotate({ format: "date-time" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Group" });

export type Group = typeof Group.Type;

export const InstanceProfile = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
        }),
      ),
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    InstanceProfileId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    Roles: Schema.Array(Role),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "InstanceProfile" });

export type InstanceProfile = typeof InstanceProfile.Type;

export const LoginProfile = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    PasswordResetRequired: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "LoginProfile" });

export type LoginProfile = typeof LoginProfile.Type;

export const Policy = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    PolicyId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    DefaultVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$",
        }),
      ),
    ),
    AttachmentCount: Schema.optionalKey(Schema.Finite),
    PermissionsBoundaryUsageCount: Schema.optionalKey(Schema.Finite),
    IsAttachable: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    UpdateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Policy" });

export type Policy = typeof Policy.Type;

export const PolicyVersion = Schema.StructWithRest(
  Schema.Struct({
    Document: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$",
        }),
      ),
    ),
    IsDefaultVersion: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyVersion" });

export type PolicyVersion = typeof PolicyVersion.Type;

export const AssertionEncryptionModeType = Schema.Literals([
  "Required",
  "Allowed",
]).annotate({ identifier: "assertionEncryptionModeType" });

export type AssertionEncryptionModeType =
  typeof AssertionEncryptionModeType.Type;

export const ServiceSpecificCredential = Schema.StructWithRest(
  Schema.Struct({
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    ExpirationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceName: Schema.String,
    ServiceUserName: Schema.optionalKey(
      Schema.String.annotate({ default: "" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
          }),
        ),
    ),
    ServicePassword: Schema.optionalKey(
      Schema.String.annotate({ default: "", format: "password" }),
    ),
    ServiceCredentialAlias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    ServiceCredentialSecret: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    ServiceSpecificCredentialId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Status: StatusType,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServiceSpecificCredential" });

export type ServiceSpecificCredential = typeof ServiceSpecificCredential.Type;

export const User = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
        }),
      ),
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    UserId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    PasswordLastUsed: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "User" });

export type User = typeof User.Type;

export const VirtualMFADevice = Schema.StructWithRest(
  Schema.Struct({
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    Base32StringSeed: Schema.optionalKey(
      Schema.String.annotate({ contentEncoding: "byte" }),
    ),
    QRCodePNG: Schema.optionalKey(
      Schema.String.annotate({ contentEncoding: "byte" }),
    ),
    User: Schema.optionalKey(User),
    EnableDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "VirtualMFADevice" });

export type VirtualMFADevice = typeof VirtualMFADevice.Type;

export const FeatureType = Schema.Literals([
  "RootCredentialsManagement",
  "RootSessions",
]).annotate({ identifier: "FeatureType" });

export type FeatureType = typeof FeatureType.Type;

export const ReportStateType = Schema.Literals([
  "STARTED",
  "INPROGRESS",
  "COMPLETE",
]).annotate({ identifier: "ReportStateType" });

export type ReportStateType = typeof ReportStateType.Type;

export const AccessAdvisorUsageGranularityType = Schema.Literals([
  "SERVICE_LEVEL",
  "ACTION_LEVEL",
]).annotate({ identifier: "AccessAdvisorUsageGranularityType" });

export type AccessAdvisorUsageGranularityType =
  typeof AccessAdvisorUsageGranularityType.Type;

export const AccessKeyLastUsed = Schema.StructWithRest(
  Schema.Struct({
    LastUsedDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceName: Schema.String,
    Region: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AccessKeyLastUsed" });

export type AccessKeyLastUsed = typeof AccessKeyLastUsed.Type;

export const EntityType = Schema.Literals([
  "User",
  "Role",
  "Group",
  "LocalManagedPolicy",
  "AWSManagedPolicy",
]).annotate({ identifier: "EntityType" });

export type EntityType = typeof EntityType.Type;

export const PolicyDetail = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    PolicyDocument: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyDetail" });

export type PolicyDetail = typeof PolicyDetail.Type;

export const AttachedPolicy = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    PolicyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AttachedPolicy" });

export type AttachedPolicy = typeof AttachedPolicy.Type;

export const UserDetail = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    UserPolicyList: Schema.optionalKey(Schema.Array(PolicyDetail)),
    GroupList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
            }),
          ),
      ),
    ),
    AttachedManagedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "UserDetail" });

export type UserDetail = typeof UserDetail.Type;

export const GroupDetail = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    GroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    GroupId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    GroupPolicyList: Schema.optionalKey(Schema.Array(PolicyDetail)),
    AttachedManagedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GroupDetail" });

export type GroupDetail = typeof GroupDetail.Type;

export const RoleDetail = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    RoleName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    RoleId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AssumeRolePolicyDocument: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    InstanceProfileList: Schema.optionalKey(Schema.Array(InstanceProfile)),
    RolePolicyList: Schema.optionalKey(Schema.Array(PolicyDetail)),
    AttachedManagedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    RoleLastUsed: Schema.optionalKey(RoleLastUsed),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RoleDetail" });

export type RoleDetail = typeof RoleDetail.Type;

export const ManagedPolicyDetail = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    PolicyId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    DefaultVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$",
        }),
      ),
    ),
    AttachmentCount: Schema.optionalKey(Schema.Finite),
    PermissionsBoundaryUsageCount: Schema.optionalKey(Schema.Finite),
    IsAttachable: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    UpdateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PolicyVersionList: Schema.optionalKey(Schema.Array(PolicyVersion)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ManagedPolicyDetail" });

export type ManagedPolicyDetail = typeof ManagedPolicyDetail.Type;

export const PasswordPolicy = Schema.StructWithRest(
  Schema.Struct({
    MinimumPasswordLength: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    RequireSymbols: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireNumbers: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireUppercaseCharacters: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireLowercaseCharacters: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    AllowUsersToChangePassword: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    ExpirePasswords: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    MaxPasswordAge: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1095).annotate({
          expected: "a value less than or equal to 1095",
        }),
      ),
    ),
    PasswordReusePrevention: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    HardExpiry: Schema.optionalKey(Schema.Boolean),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PasswordPolicy" });

export type PasswordPolicy = typeof PasswordPolicy.Type;

export const AccountPropertiesMapType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z][A-Za-z0-9/_-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z][A-Za-z0-9/_-]*$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "accountPropertiesMapType",
  }),
);

export type AccountPropertiesMapType = typeof AccountPropertiesMapType.Type;

export const SummaryMapType = Schema.Record(Schema.String, Schema.Finite).check(
  Schema.isPropertyNames(
    Schema.Literals([
      "Users",
      "UsersQuota",
      "Groups",
      "GroupsQuota",
      "ServerCertificates",
      "ServerCertificatesQuota",
      "UserPolicySizeQuota",
      "GroupPolicySizeQuota",
      "GroupsPerUserQuota",
      "SigningCertificatesPerUserQuota",
      "AccessKeysPerUserQuota",
      "MFADevices",
      "MFADevicesInUse",
      "AccountMFAEnabled",
      "AccountAccessKeysPresent",
      "AccountPasswordPresent",
      "AccountSigningCertificatesPresent",
      "AttachedPoliciesPerGroupQuota",
      "AttachedPoliciesPerRoleQuota",
      "AttachedPoliciesPerUserQuota",
      "Policies",
      "PoliciesQuota",
      "PolicySizeQuota",
      "PolicyVersionsInUse",
      "PolicyVersionsInUseQuota",
      "VersionsPerPolicyQuota",
      "GlobalEndpointTokenVersion",
      "AssumeRolePolicySizeQuota",
      "InstanceProfiles",
      "InstanceProfilesQuota",
      "Providers",
      "RolePolicySizeQuota",
      "Roles",
      "RolesQuota",
    ]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "summaryMapType",
  }),
);

export type SummaryMapType = typeof SummaryMapType.Type;

export const ReportFormatType = Schema.Literal("text/csv").annotate({
  identifier: "ReportFormatType",
});

export type ReportFormatType = typeof ReportFormatType.Type;

export const StateType = Schema.Literals([
  "UNASSIGNED",
  "ASSIGNED",
  "PENDING_APPROVAL",
  "FINALIZED",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
]).annotate({ identifier: "stateType" });

export type StateType = typeof StateType.Type;

export const DelegationRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]+$",
          }),
        ),
    ),
    OwnerAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    RequestMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    Permissions: Schema.optionalKey(DelegationPermission),
    PermissionPolicy: Schema.optionalKey(Schema.String),
    RolePermissionRestrictionArns: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    OwnerId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9:/+=,.@_-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9:/+=,.@_-]+$",
          }),
        ),
    ),
    ApproverId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    State: Schema.optionalKey(StateType),
    ExpirationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    RequestorId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    RequestorName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    SessionDuration: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(300).annotate({
          expected: "a value greater than or equal to 300",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    RedirectUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^http(s?):\\/\\/[a-zA-Z0-9._/-]*(\\?[a-zA-Z0-9._=&-]*)?(#[a-zA-Z0-9._/-]*)?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^http(s?):\\/\\/[a-zA-Z0-9._/-]*(\\?[a-zA-Z0-9._=&-]*)?(#[a-zA-Z0-9._/-]*)?$",
          }),
        ),
    ),
    Notes: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    RejectionReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    OnlySendByOwner: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    UpdatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DelegationRequest" });

export type DelegationRequest = typeof DelegationRequest.Type;

export const PermissionCheckStatusType = Schema.Literals([
  "COMPLETE",
  "IN_PROGRESS",
  "FAILED",
]).annotate({ identifier: "permissionCheckStatusType" });

export type PermissionCheckStatusType = typeof PermissionCheckStatusType.Type;

export const PermissionCheckResultType = Schema.Literals([
  "ALLOWED",
  "DENIED",
  "UNSURE",
]).annotate({ identifier: "permissionCheckResultType" });

export type PermissionCheckResultType = typeof PermissionCheckResultType.Type;

export const SummaryStateType = Schema.Literals([
  "AVAILABLE",
  "NOT_AVAILABLE",
  "NOT_SUPPORTED",
  "FAILED",
]).annotate({ identifier: "summaryStateType" });

export type SummaryStateType = typeof SummaryStateType.Type;

export const CertificationMapType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "CertificationMapType",
  }),
);

export type CertificationMapType = typeof CertificationMapType.Type;

export const SortKeyType = Schema.Literals([
  "SERVICE_NAMESPACE_ASCENDING",
  "SERVICE_NAMESPACE_DESCENDING",
  "LAST_AUTHENTICATED_TIME_ASCENDING",
  "LAST_AUTHENTICATED_TIME_DESCENDING",
]).annotate({ identifier: "sortKeyType" });

export type SortKeyType = typeof SortKeyType.Type;

export const JobStatusType = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
]).annotate({ identifier: "jobStatusType" });

export type JobStatusType = typeof JobStatusType.Type;

export const AccessDetail = Schema.StructWithRest(
  Schema.Struct({
    ServiceName: Schema.String,
    ServiceNamespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]*$",
        }),
      ),
    Region: Schema.optionalKey(Schema.String),
    EntityPath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(19).annotate({
          expected: "a string with at least 19 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(427).annotate({
            expected: "a string with at most 427 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*$",
          }),
        ),
    ),
    LastAuthenticatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TotalAuthenticatedEntities: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AccessDetail" });

export type AccessDetail = typeof AccessDetail.Type;

export const ErrorDetails = Schema.StructWithRest(
  Schema.Struct({ Message: Schema.String, Code: Schema.String }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ErrorDetails" });

export type ErrorDetails = typeof ErrorDetails.Type;

export const ManagedByTypeType = Schema.Literal("Service").annotate({
  identifier: "managedByTypeType",
});

export type ManagedByTypeType = typeof ManagedByTypeType.Type;

export const InlinePolicy = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "InlinePolicy" });

export type InlinePolicy = typeof InlinePolicy.Type;

export const ParameterTypeType = Schema.Literals([
  "String",
  "StringList",
  "Number",
  "NumberList",
  "Arn",
  "ArnList",
]).annotate({ identifier: "parameterTypeType" });

export type ParameterTypeType = typeof ParameterTypeType.Type;

export const ParameterDefinition = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    Type: ParameterTypeType,
    SubType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    IsRequired: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    DefaultValue: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    Immutable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ParameterDefinition" });

export type ParameterDefinition = typeof ParameterDefinition.Type;

export const TagTemplate = Schema.StructWithRest(
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]+$",
        }),
      ),
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]*$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "TagTemplate" });

export type TagTemplate = typeof TagTemplate.Type;

export const RoleTemplateVersion = Schema.StructWithRest(
  Schema.Struct({
    TemplateArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    TemplateName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.\\-]+$",
          }),
        ),
    ),
    TemplateVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    MajorVersion: Schema.optionalKey(Schema.Finite),
    DefaultMinorVersion: Schema.optionalKey(Schema.Finite),
    ManagedByType: Schema.optionalKey(ManagedByTypeType),
    ManagedByValue: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    MinorVersion: Schema.optionalKey(Schema.Finite),
    RoleNamePattern: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    RolePathPattern: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\/[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*\\/$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\/[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*\\/$",
          }),
        ),
    ),
    RoleDescriptionPattern: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
    AssumeRolePolicyDocumentTemplate: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    InlinePolicyTemplates: Schema.optionalKey(Schema.Array(InlinePolicy)),
    ManagedPolicyArns: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    PermissionBoundaryArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    ParametersDefinition: Schema.optionalKey(Schema.Array(ParameterDefinition)),
    RoleTagsTemplate: Schema.optionalKey(
      Schema.Array(TagTemplate)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    VersionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CreateTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    UpdateTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RoleTemplateVersion" });

export type RoleTemplateVersion = typeof RoleTemplateVersion.Type;

export const SAMLPrivateKey = Schema.StructWithRest(
  Schema.Struct({
    KeyId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(22).annotate({
          expected: "a string with at least 22 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[A-Z0-9]+$",
          }),
        ),
    ),
    Timestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SAMLPrivateKey" });

export type SAMLPrivateKey = typeof SAMLPrivateKey.Type;

export const EncodingType = Schema.Literals(["SSH", "PEM"]).annotate({
  identifier: "encodingType",
});

export type EncodingType = typeof EncodingType.Type;

export const SSHPublicKey = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SSHPublicKeyId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Fingerprint: Schema.String.check(
      Schema.isMinCodePoints(48).annotate({
        expected: "a string with at least 48 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(48).annotate({
          expected: "a string with at most 48 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[:\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[:\\w]+$",
        }),
      ),
    SSHPublicKeyBody: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    Status: StatusType,
    UploadDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SSHPublicKey" });

export type SSHPublicKey = typeof SSHPublicKey.Type;

export const ServerCertificateMetadata = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
        }),
      ),
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    ServerCertificateId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    UploadDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Expiration: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServerCertificateMetadata" });

export type ServerCertificateMetadata = typeof ServerCertificateMetadata.Type;

export const ServerCertificate = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateMetadata: ServerCertificateMetadata,
    CertificateBody: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    CertificateChain: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2097152).annotate({
            expected: "a string with at most 2097152 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServerCertificate" });

export type ServerCertificate = typeof ServerCertificate.Type;

export const TrackedActionLastAccessed = Schema.StructWithRest(
  Schema.Struct({
    ActionName: Schema.optionalKey(Schema.String),
    LastAccessedEntity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    LastAccessedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastAccessedRegion: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "TrackedActionLastAccessed" });

export type TrackedActionLastAccessed = typeof TrackedActionLastAccessed.Type;

export const ServiceLastAccessed = Schema.StructWithRest(
  Schema.Struct({
    ServiceName: Schema.String,
    LastAuthenticated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceNamespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]*$",
        }),
      ),
    LastAuthenticatedEntity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    LastAuthenticatedRegion: Schema.optionalKey(Schema.String),
    TotalAuthenticatedEntities: Schema.optionalKey(Schema.Finite),
    TrackedActionsLastAccessed: Schema.optionalKey(
      Schema.Array(TrackedActionLastAccessed),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServiceLastAccessed" });

export type ServiceLastAccessed = typeof ServiceLastAccessed.Type;

export const PolicyOwnerEntityType = Schema.Literals([
  "USER",
  "ROLE",
  "GROUP",
]).annotate({ identifier: "policyOwnerEntityType" });

export type PolicyOwnerEntityType = typeof PolicyOwnerEntityType.Type;

export const EntityInfo = Schema.StructWithRest(
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Type: PolicyOwnerEntityType,
    Id: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "EntityInfo" });

export type EntityInfo = typeof EntityInfo.Type;

export const EntityDetails = Schema.StructWithRest(
  Schema.Struct({
    EntityInfo: EntityInfo,
    LastAuthenticated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "EntityDetails" });

export type EntityDetails = typeof EntityDetails.Type;

export const DeletionTaskStatusType = Schema.Literals([
  "SUCCEEDED",
  "IN_PROGRESS",
  "FAILED",
  "NOT_STARTED",
]).annotate({ identifier: "DeletionTaskStatusType" });

export type DeletionTaskStatusType = typeof DeletionTaskStatusType.Type;

export const RoleUsageType = Schema.StructWithRest(
  Schema.Struct({
    Region: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ),
    Resources: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "RoleUsageType" });

export type RoleUsageType = typeof RoleUsageType.Type;

export const DeletionTaskFailureReasonType = Schema.StructWithRest(
  Schema.Struct({
    Reason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    RoleUsageList: Schema.optionalKey(Schema.Array(RoleUsageType)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DeletionTaskFailureReasonType" });

export type DeletionTaskFailureReasonType =
  typeof DeletionTaskFailureReasonType.Type;

export const AccessKeyMetadata = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    AccessKeyId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
    Status: Schema.optionalKey(StatusType),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AccessKeyMetadata" });

export type AccessKeyMetadata = typeof AccessKeyMetadata.Type;

export const PolicyUsageType = Schema.Literals([
  "PermissionsPolicy",
  "PermissionsBoundary",
]).annotate({ identifier: "PolicyUsageType" });

export type PolicyUsageType = typeof PolicyUsageType.Type;

export const PolicyGroup = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    GroupId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyGroup" });

export type PolicyGroup = typeof PolicyGroup.Type;

export const PolicyUser = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    UserId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyUser" });

export type PolicyUser = typeof PolicyUser.Type;

export const PolicyRole = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    RoleId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyRole" });

export type PolicyRole = typeof PolicyRole.Type;

export const MFADevice = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    EnableDate: Schema.String.annotate({ format: "date-time" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MFADevice" });

export type MFADevice = typeof MFADevice.Type;

export const OpenIDConnectProviderListEntry = Schema.StructWithRest(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "OpenIDConnectProviderListEntry" });

export type OpenIDConnectProviderListEntry =
  typeof OpenIDConnectProviderListEntry.Type;

export const PolicyScopeType = Schema.Literals([
  "All",
  "AWS",
  "Local",
]).annotate({ identifier: "policyScopeType" });

export type PolicyScopeType = typeof PolicyScopeType.Type;

export const PolicyType = Schema.Literals(["INLINE", "MANAGED"]).annotate({
  identifier: "policyType",
});

export type PolicyType = typeof PolicyType.Type;

export const PolicyGrantingServiceAccess = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyType: PolicyType,
    PolicyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    EntityType: Schema.optionalKey(PolicyOwnerEntityType),
    EntityName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PolicyGrantingServiceAccess" });

export type PolicyGrantingServiceAccess =
  typeof PolicyGrantingServiceAccess.Type;

export const ListPoliciesGrantingServiceAccessEntry = Schema.StructWithRest(
  Schema.Struct({
    ServiceNamespace: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]*$",
          }),
        ),
    ),
    Policies: Schema.optionalKey(Schema.Array(PolicyGrantingServiceAccess)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ListPoliciesGrantingServiceAccessEntry" });

export type ListPoliciesGrantingServiceAccessEntry =
  typeof ListPoliciesGrantingServiceAccessEntry.Type;

export const SAMLProviderListEntry = Schema.StructWithRest(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    ValidUntil: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SAMLProviderListEntry" });

export type SAMLProviderListEntry = typeof SAMLProviderListEntry.Type;

export const SSHPublicKeyMetadata = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SSHPublicKeyId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Status: StatusType,
    UploadDate: Schema.String.annotate({ format: "date-time" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SSHPublicKeyMetadata" });

export type SSHPublicKeyMetadata = typeof SSHPublicKeyMetadata.Type;

export const ServiceSpecificCredentialMetadata = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Status: StatusType,
    ServiceUserName: Schema.optionalKey(
      Schema.String.annotate({ default: "" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
          }),
        ),
    ),
    ServiceCredentialAlias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    ExpirationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceSpecificCredentialId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    ServiceName: Schema.String,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ServiceSpecificCredentialMetadata" });

export type ServiceSpecificCredentialMetadata =
  typeof ServiceSpecificCredentialMetadata.Type;

export const SigningCertificate = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    CertificateId: Schema.String.check(
      Schema.isMinCodePoints(24).annotate({
        expected: "a string with at least 24 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    CertificateBody: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    Status: StatusType,
    UploadDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SigningCertificate" });

export type SigningCertificate = typeof SigningCertificate.Type;

export const AssignmentStatusType = Schema.Literals([
  "Assigned",
  "Unassigned",
  "Any",
]).annotate({ identifier: "assignmentStatusType" });

export type AssignmentStatusType = typeof AssignmentStatusType.Type;

export const GlobalEndpointTokenVersion = Schema.Literals([
  "v1Token",
  "v2Token",
]).annotate({ identifier: "globalEndpointTokenVersion" });

export type GlobalEndpointTokenVersion = typeof GlobalEndpointTokenVersion.Type;

export const OrderedOrganizationPolicyType = Schema.StructWithRest(
  Schema.Struct({
    ServiceControlPolicyInputList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(131072).annotate({
              expected: "a string with at most 131072 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            }),
          ),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "OrderedOrganizationPolicyType" });

export type OrderedOrganizationPolicyType =
  typeof OrderedOrganizationPolicyType.Type;

export const ContextKeyTypeEnum = Schema.Literals([
  "string",
  "stringList",
  "numeric",
  "numericList",
  "boolean",
  "booleanList",
  "ip",
  "ipList",
  "binary",
  "binaryList",
  "date",
  "dateList",
]).annotate({ identifier: "ContextKeyTypeEnum" });

export type ContextKeyTypeEnum = typeof ContextKeyTypeEnum.Type;

export const ContextEntry = Schema.StructWithRest(
  Schema.Struct({
    ContextKeyName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    ContextKeyValues: Schema.optionalKey(Schema.Array(Schema.String)),
    ContextKeyType: Schema.optionalKey(ContextKeyTypeEnum),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ContextEntry" });

export type ContextEntry = typeof ContextEntry.Type;

export const PolicyEvaluationDecisionType = Schema.Literals([
  "allowed",
  "explicitDeny",
  "implicitDeny",
]).annotate({ identifier: "PolicyEvaluationDecisionType" });

export type PolicyEvaluationDecisionType =
  typeof PolicyEvaluationDecisionType.Type;

export const PolicySourceType = Schema.Literals([
  "user",
  "group",
  "role",
  "aws-managed",
  "user-managed",
  "resource",
  "none",
]).annotate({ identifier: "PolicySourceType" });

export type PolicySourceType = typeof PolicySourceType.Type;

export const Position = Schema.StructWithRest(
  Schema.Struct({
    Line: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Column: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Position" });

export type Position = typeof Position.Type;

export const Statement = Schema.StructWithRest(
  Schema.Struct({
    SourcePolicyId: Schema.optionalKey(Schema.String),
    SourcePolicyType: Schema.optionalKey(PolicySourceType),
    StartPosition: Schema.optionalKey(Position),
    EndPosition: Schema.optionalKey(Position),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "Statement" });

export type Statement = typeof Statement.Type;

export const OrganizationsDecisionDetail = Schema.StructWithRest(
  Schema.Struct({
    AllowedByOrganizations: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "OrganizationsDecisionDetail" });

export type OrganizationsDecisionDetail =
  typeof OrganizationsDecisionDetail.Type;

export const PermissionsBoundaryDecisionDetail = Schema.StructWithRest(
  Schema.Struct({
    AllowedByPermissionsBoundary: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PermissionsBoundaryDecisionDetail" });

export type PermissionsBoundaryDecisionDetail =
  typeof PermissionsBoundaryDecisionDetail.Type;

export const EvalDecisionDetailsType = Schema.Record(
  Schema.String,
  PolicyEvaluationDecisionType,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "EvalDecisionDetailsType",
  }),
);

export type EvalDecisionDetailsType = typeof EvalDecisionDetailsType.Type;

export const ResourceSpecificResult = Schema.StructWithRest(
  Schema.Struct({
    EvalResourceName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    EvalResourceDecision: PolicyEvaluationDecisionType,
    MatchedStatements: Schema.optionalKey(Schema.Array(Statement)),
    MissingContextValues: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    EvalDecisionDetails: Schema.optionalKey(EvalDecisionDetailsType),
    PermissionsBoundaryDecisionDetail: Schema.optionalKey(
      PermissionsBoundaryDecisionDetail,
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ResourceSpecificResult" });

export type ResourceSpecificResult = typeof ResourceSpecificResult.Type;

export const EvaluationResult = Schema.StructWithRest(
  Schema.Struct({
    EvalActionName: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    EvalResourceName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    EvalDecision: PolicyEvaluationDecisionType,
    MatchedStatements: Schema.optionalKey(Schema.Array(Statement)),
    MissingContextValues: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    OrganizationsDecisionDetail: Schema.optionalKey(
      OrganizationsDecisionDetail,
    ),
    PermissionsBoundaryDecisionDetail: Schema.optionalKey(
      PermissionsBoundaryDecisionDetail,
    ),
    EvalDecisionDetails: Schema.optionalKey(EvalDecisionDetailsType),
    ResourceSpecificResults: Schema.optionalKey(
      Schema.Array(ResourceSpecificResult),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "EvaluationResult" });

export type EvaluationResult = typeof EvaluationResult.Type;

export const PolicyIdentifierPolicyType = Schema.Literals([
  "inline",
  "aws-managed",
  "user-managed",
  "permission-boundary",
  "scp",
  "rcp",
]).annotate({ identifier: "PolicyIdentifierPolicyType" });

export type PolicyIdentifierPolicyType = typeof PolicyIdentifierPolicyType.Type;

export const AttachmentType = Schema.Literals([
  "user",
  "group",
  "role",
]).annotate({ identifier: "AttachmentType" });

export type AttachmentType = typeof AttachmentType.Type;

export const InlinePolicyIdentifierType = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    AttachmentType: AttachmentType,
    AttachmentName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "InlinePolicyIdentifierType" });

export type InlinePolicyIdentifierType = typeof InlinePolicyIdentifierType.Type;

export const PolicyIdentifier = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({ PolicyType: PolicyIdentifierPolicyType }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "PolicyType" }),
    Schema.StructWithRest(
      Schema.Struct({
        PolicyArn: Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "PolicyArn" }),
    Schema.StructWithRest(
      Schema.Struct({ InlinePolicyIdentifier: InlinePolicyIdentifierType }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "InlinePolicyIdentifier" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyIdentifier" });

export type PolicyIdentifier = typeof PolicyIdentifier.Type;

export const AcceptDelegationRequestRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AcceptDelegationRequestRequest =
  typeof AcceptDelegationRequestRequest.Type;

export const ConcurrentModificationException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const NoSuchEntityException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type NoSuchEntityException = typeof NoSuchEntityException.Type;

export const ServiceFailureException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const AcquireRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    TemplateArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    TemplateMinorVersion: Schema.optionalKey(Schema.Finite),
    ReplacementValues: Schema.optionalKey(MapStringReplacementValueEntry),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AcquireRoleRequest = typeof AcquireRoleRequest.Type;

export const AcquireRoleResponse = Schema.StructWithRest(
  Schema.Struct({ Role: Role }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AcquireRoleResponse = typeof AcquireRoleResponse.Type;

export const EntityAlreadyExistsException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type EntityAlreadyExistsException =
  typeof EntityAlreadyExistsException.Type;

export const InvalidInputException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const LimitExceededException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const MalformedPolicyDocumentException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const NameConflictException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type NameConflictException = typeof NameConflictException.Type;

export const RoleModifiedException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type RoleModifiedException = typeof RoleModifiedException.Type;

export const RoleTemplateDisabledException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type RoleTemplateDisabledException =
  typeof RoleTemplateDisabledException.Type;

export const AddClientIDToOpenIDConnectProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    ClientID: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AddClientIDToOpenIDConnectProviderRequest =
  typeof AddClientIDToOpenIDConnectProviderRequest.Type;

export const AddRoleToInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AddRoleToInstanceProfileRequest =
  typeof AddRoleToInstanceProfileRequest.Type;

export const UnmodifiableEntityException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UnmodifiableEntityException =
  typeof UnmodifiableEntityException.Type;

export const AddUserToGroupRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AddUserToGroupRequest = typeof AddUserToGroupRequest.Type;

export const AssociateDelegationRequestRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AssociateDelegationRequestRequest =
  typeof AssociateDelegationRequestRequest.Type;

export const AttachGroupPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AttachGroupPolicyRequest = typeof AttachGroupPolicyRequest.Type;

export const PolicyNotAttachableException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PolicyNotAttachableException =
  typeof PolicyNotAttachableException.Type;

export const AttachRolePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AttachRolePolicyRequest = typeof AttachRolePolicyRequest.Type;

export const AttachUserPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type AttachUserPolicyRequest = typeof AttachUserPolicyRequest.Type;

export const ChangePasswordRequest = Schema.StructWithRest(
  Schema.Struct({
    OldPassword: Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    NewPassword: Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ChangePasswordRequest = typeof ChangePasswordRequest.Type;

export const EntityTemporarilyUnmodifiableException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type EntityTemporarilyUnmodifiableException =
  typeof EntityTemporarilyUnmodifiableException.Type;

export const InvalidUserTypeException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidUserTypeException = typeof InvalidUserTypeException.Type;

export const PasswordPolicyViolationException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PasswordPolicyViolationException =
  typeof PasswordPolicyViolationException.Type;

export const CreateAccessKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateAccessKeyRequest = typeof CreateAccessKeyRequest.Type;

export const CreateAccessKeyResponse = Schema.StructWithRest(
  Schema.Struct({ AccessKey: AccessKey }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateAccessKeyResponse = typeof CreateAccessKeyResponse.Type;

export const CreateAccountAliasRequest = Schema.StructWithRest(
  Schema.Struct({
    AccountAlias: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateAccountAliasRequest = typeof CreateAccountAliasRequest.Type;

export const CreateDelegationRequestRequest = Schema.StructWithRest(
  Schema.Struct({
    OwnerAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    Description: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
        }),
      ),
    Permissions: DelegationPermission,
    RequestMessage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    RequestorWorkflowId: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(400).annotate({
          expected: "a string with at most 400 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
        }),
      ),
    RedirectUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^http(s?):\\/\\/[a-zA-Z0-9._/-]*(\\?[a-zA-Z0-9._=&-]*)?(#[a-zA-Z0-9._/-]*)?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^http(s?):\\/\\/[a-zA-Z0-9._/-]*(\\?[a-zA-Z0-9._=&-]*)?(#[a-zA-Z0-9._/-]*)?$",
          }),
        ),
    ),
    NotificationChannel: Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(400).annotate({
          expected: "a string with at most 400 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:_.-]+$",
        }),
      ),
    SessionDuration: Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(300).annotate({
        expected: "a value greater than or equal to 300",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(43200).annotate({
        expected: "a value less than or equal to 43200",
      }),
    ),
    OnlySendByOwner: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateDelegationRequestRequest =
  typeof CreateDelegationRequestRequest.Type;

export const CreateDelegationRequestResponse = Schema.StructWithRest(
  Schema.Struct({
    ConsoleDeepLink: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    DelegationRequestId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateDelegationRequestResponse =
  typeof CreateDelegationRequestResponse.Type;

export const CreateGroupRequest = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const CreateGroupResponse = Schema.StructWithRest(
  Schema.Struct({ Group: Group }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const CreateInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateInstanceProfileRequest =
  typeof CreateInstanceProfileRequest.Type;

export const CreateInstanceProfileResponse = Schema.StructWithRest(
  Schema.Struct({ InstanceProfile: InstanceProfile }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateInstanceProfileResponse =
  typeof CreateInstanceProfileResponse.Type;

export const CreateLoginProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    Password: Schema.optionalKey(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    PasswordResetRequired: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateLoginProfileRequest = typeof CreateLoginProfileRequest.Type;

export const CreateLoginProfileResponse = Schema.StructWithRest(
  Schema.Struct({ LoginProfile: LoginProfile }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateLoginProfileResponse = typeof CreateLoginProfileResponse.Type;

export const CreateOpenIDConnectProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    Url: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    ClientIDList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    ThumbprintList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(40).annotate({
            expected: "a string with at least 40 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        ),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateOpenIDConnectProviderRequest =
  typeof CreateOpenIDConnectProviderRequest.Type;

export const CreateOpenIDConnectProviderResponse = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateOpenIDConnectProviderResponse =
  typeof CreateOpenIDConnectProviderResponse.Type;

export const OpenIdIdpCommunicationErrorException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type OpenIdIdpCommunicationErrorException =
  typeof OpenIdIdpCommunicationErrorException.Type;

export const CreatePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreatePolicyRequest = typeof CreatePolicyRequest.Type;

export const CreatePolicyResponse = Schema.StructWithRest(
  Schema.Struct({ Policy: Schema.optionalKey(Policy) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreatePolicyResponse = typeof CreatePolicyResponse.Type;

export const CreatePolicyVersionRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    SetAsDefault: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequest.Type;

export const CreatePolicyVersionResponse = Schema.StructWithRest(
  Schema.Struct({ PolicyVersion: Schema.optionalKey(PolicyVersion) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreatePolicyVersionResponse =
  typeof CreatePolicyVersionResponse.Type;

export const CreateRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    AssumeRolePolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    PermissionsBoundary: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateRoleRequest = typeof CreateRoleRequest.Type;

export const CreateRoleResponse = Schema.StructWithRest(
  Schema.Struct({ Role: Role }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateRoleResponse = typeof CreateRoleResponse.Type;

export const CreateSAMLProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLMetadataDocument: Schema.String.check(
      Schema.isMinCodePoints(1000).annotate({
        expected: "a string with at least 1000 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10000000).annotate({
        expected: "a string with at most 10000000 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w._-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w._-]+$",
        }),
      ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
    AddPrivateKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(16384).annotate({
            expected: "a string with at most 16384 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateSAMLProviderRequest = typeof CreateSAMLProviderRequest.Type;

export const CreateSAMLProviderResponse = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateSAMLProviderResponse = typeof CreateSAMLProviderResponse.Type;

export const CreateServiceLinkedRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    AWSServiceName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    CustomSuffix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateServiceLinkedRoleRequest =
  typeof CreateServiceLinkedRoleRequest.Type;

export const CreateServiceLinkedRoleResponse = Schema.StructWithRest(
  Schema.Struct({ Role: Schema.optionalKey(Role) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateServiceLinkedRoleResponse =
  typeof CreateServiceLinkedRoleResponse.Type;

export const CreateServiceSpecificCredentialRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    ServiceName: Schema.String,
    CredentialAgeDays: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(36600).annotate({
          expected: "a value less than or equal to 36600",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateServiceSpecificCredentialRequest =
  typeof CreateServiceSpecificCredentialRequest.Type;

export const CreateServiceSpecificCredentialResponse = Schema.StructWithRest(
  Schema.Struct({
    ServiceSpecificCredential: Schema.optionalKey(ServiceSpecificCredential),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateServiceSpecificCredentialResponse =
  typeof CreateServiceSpecificCredentialResponse.Type;

export const ServiceNotSupportedException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ServiceNotSupportedException =
  typeof ServiceNotSupportedException.Type;

export const CreateUserRequest = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PermissionsBoundary: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const CreateUserResponse = Schema.StructWithRest(
  Schema.Struct({ User: Schema.optionalKey(User) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const CreateVirtualMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    VirtualMFADeviceName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateVirtualMFADeviceRequest =
  typeof CreateVirtualMFADeviceRequest.Type;

export const CreateVirtualMFADeviceResponse = Schema.StructWithRest(
  Schema.Struct({ VirtualMFADevice: VirtualMFADevice }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CreateVirtualMFADeviceResponse =
  typeof CreateVirtualMFADeviceResponse.Type;

export const DeactivateMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeactivateMFADeviceRequest = typeof DeactivateMFADeviceRequest.Type;

export const DeleteAccessKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    AccessKeyId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteAccessKeyRequest = typeof DeleteAccessKeyRequest.Type;

export const DeleteAccountAliasRequest = Schema.StructWithRest(
  Schema.Struct({
    AccountAlias: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteAccountAliasRequest = typeof DeleteAccountAliasRequest.Type;

export const Unit = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type Unit = typeof Unit.Type;

export const DeleteGroupRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DeleteConflictException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteConflictException = typeof DeleteConflictException.Type;

export const DeleteGroupPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteGroupPolicyRequest = typeof DeleteGroupPolicyRequest.Type;

export const DeleteInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteInstanceProfileRequest =
  typeof DeleteInstanceProfileRequest.Type;

export const DeleteLoginProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteLoginProfileRequest = typeof DeleteLoginProfileRequest.Type;

export const DeleteOpenIDConnectProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteOpenIDConnectProviderRequest =
  typeof DeleteOpenIDConnectProviderRequest.Type;

export const DeletePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeletePolicyVersionRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    VersionId: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeletePolicyVersionRequest = typeof DeletePolicyVersionRequest.Type;

export const DeleteRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteRoleRequest = typeof DeleteRoleRequest.Type;

export const DeleteRolePermissionsBoundaryRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteRolePermissionsBoundaryRequest =
  typeof DeleteRolePermissionsBoundaryRequest.Type;

export const DeleteRolePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteRolePolicyRequest = typeof DeleteRolePolicyRequest.Type;

export const DeleteSAMLProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteSAMLProviderRequest = typeof DeleteSAMLProviderRequest.Type;

export const DeleteSSHPublicKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SSHPublicKeyId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteSSHPublicKeyRequest = typeof DeleteSSHPublicKeyRequest.Type;

export const DeleteServerCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteServerCertificateRequest =
  typeof DeleteServerCertificateRequest.Type;

export const DeleteServiceLinkedRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteServiceLinkedRoleRequest =
  typeof DeleteServiceLinkedRoleRequest.Type;

export const DeleteServiceLinkedRoleResponse = Schema.StructWithRest(
  Schema.Struct({
    DeletionTaskId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteServiceLinkedRoleResponse =
  typeof DeleteServiceLinkedRoleResponse.Type;

export const DeleteServiceSpecificCredentialRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    ServiceSpecificCredentialId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteServiceSpecificCredentialRequest =
  typeof DeleteServiceSpecificCredentialRequest.Type;

export const DeleteSigningCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    CertificateId: Schema.String.check(
      Schema.isMinCodePoints(24).annotate({
        expected: "a string with at least 24 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteSigningCertificateRequest =
  typeof DeleteSigningCertificateRequest.Type;

export const DeleteUserRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const DeleteUserPermissionsBoundaryRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteUserPermissionsBoundaryRequest =
  typeof DeleteUserPermissionsBoundaryRequest.Type;

export const DeleteUserPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteUserPolicyRequest = typeof DeleteUserPolicyRequest.Type;

export const DeleteVirtualMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteVirtualMFADeviceRequest =
  typeof DeleteVirtualMFADeviceRequest.Type;

export const DetachGroupPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DetachGroupPolicyRequest = typeof DetachGroupPolicyRequest.Type;

export const DetachRolePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DetachRolePolicyRequest = typeof DetachRolePolicyRequest.Type;

export const DetachUserPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DetachUserPolicyRequest = typeof DetachUserPolicyRequest.Type;

export const DisableOrganizationsRootCredentialsManagementRequest =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  );

export type DisableOrganizationsRootCredentialsManagementRequest =
  typeof DisableOrganizationsRootCredentialsManagementRequest.Type;

export const DisableOrganizationsRootCredentialsManagementResponse =
  Schema.StructWithRest(
    Schema.Struct({
      OrganizationId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
          .check(
            Schema.isMaxCodePoints(34).annotate({
              expected: "a string with at most 34 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
            }),
          ),
      ),
      EnabledFeatures: Schema.optionalKey(Schema.Array(FeatureType)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type DisableOrganizationsRootCredentialsManagementResponse =
  typeof DisableOrganizationsRootCredentialsManagementResponse.Type;

export const AccountNotManagementOrDelegatedAdministratorException =
  Schema.StructWithRest(
    Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type AccountNotManagementOrDelegatedAdministratorException =
  typeof AccountNotManagementOrDelegatedAdministratorException.Type;

export const OrganizationNotFoundException = Schema.StructWithRest(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type OrganizationNotFoundException =
  typeof OrganizationNotFoundException.Type;

export const OrganizationNotInAllFeaturesModeException = Schema.StructWithRest(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeException.Type;

export const ServiceAccessNotEnabledException = Schema.StructWithRest(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ServiceAccessNotEnabledException =
  typeof ServiceAccessNotEnabledException.Type;

export const DisableOrganizationsRootSessionsRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DisableOrganizationsRootSessionsRequest =
  typeof DisableOrganizationsRootSessionsRequest.Type;

export const DisableOrganizationsRootSessionsResponse = Schema.StructWithRest(
  Schema.Struct({
    OrganizationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
    EnabledFeatures: Schema.optionalKey(Schema.Array(FeatureType)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DisableOrganizationsRootSessionsResponse =
  typeof DisableOrganizationsRootSessionsResponse.Type;

export const FeatureDisabledException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type FeatureDisabledException = typeof FeatureDisabledException.Type;

export const EnableMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    AuthenticationCode1: Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(6).annotate({
          expected: "a string with at most 6 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\d]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\d]+$",
        }),
      ),
    AuthenticationCode2: Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(6).annotate({
          expected: "a string with at most 6 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\d]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\d]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type EnableMFADeviceRequest = typeof EnableMFADeviceRequest.Type;

export const InvalidAuthenticationCodeException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidAuthenticationCodeException =
  typeof InvalidAuthenticationCodeException.Type;

export const EnableOrganizationsRootCredentialsManagementRequest =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  );

export type EnableOrganizationsRootCredentialsManagementRequest =
  typeof EnableOrganizationsRootCredentialsManagementRequest.Type;

export const EnableOrganizationsRootCredentialsManagementResponse =
  Schema.StructWithRest(
    Schema.Struct({
      OrganizationId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
          .check(
            Schema.isMaxCodePoints(34).annotate({
              expected: "a string with at most 34 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
            }),
          ),
      ),
      EnabledFeatures: Schema.optionalKey(Schema.Array(FeatureType)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type EnableOrganizationsRootCredentialsManagementResponse =
  typeof EnableOrganizationsRootCredentialsManagementResponse.Type;

export const CallerIsNotManagementAccountException = Schema.StructWithRest(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CallerIsNotManagementAccountException =
  typeof CallerIsNotManagementAccountException.Type;

export const EnableOrganizationsRootSessionsRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type EnableOrganizationsRootSessionsRequest =
  typeof EnableOrganizationsRootSessionsRequest.Type;

export const EnableOrganizationsRootSessionsResponse = Schema.StructWithRest(
  Schema.Struct({
    OrganizationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
    EnabledFeatures: Schema.optionalKey(Schema.Array(FeatureType)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type EnableOrganizationsRootSessionsResponse =
  typeof EnableOrganizationsRootSessionsResponse.Type;

export const EnableOutboundWebIdentityFederationResponse =
  Schema.StructWithRest(
    Schema.Struct({ IssuerIdentifier: Schema.optionalKey(Schema.String) }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type EnableOutboundWebIdentityFederationResponse =
  typeof EnableOutboundWebIdentityFederationResponse.Type;

export const FeatureEnabledException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type FeatureEnabledException = typeof FeatureEnabledException.Type;

export const GenerateCredentialReportResponse = Schema.StructWithRest(
  Schema.Struct({
    State: Schema.optionalKey(ReportStateType),
    Description: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GenerateCredentialReportResponse =
  typeof GenerateCredentialReportResponse.Type;

export const GenerateOrganizationsAccessReportRequest = Schema.StructWithRest(
  Schema.Struct({
    EntityPath: Schema.String.check(
      Schema.isMinCodePoints(19).annotate({
        expected: "a string with at least 19 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(427).annotate({
          expected: "a string with at most 427 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*$",
        }),
      ),
    OrganizationsPolicyId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^p-[0-9a-zA-Z_]{8,128}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GenerateOrganizationsAccessReportRequest =
  typeof GenerateOrganizationsAccessReportRequest.Type;

export const GenerateOrganizationsAccessReportResponse = Schema.StructWithRest(
  Schema.Struct({
    JobId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GenerateOrganizationsAccessReportResponse =
  typeof GenerateOrganizationsAccessReportResponse.Type;

export const ReportGenerationLimitExceededException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ReportGenerationLimitExceededException =
  typeof ReportGenerationLimitExceededException.Type;

export const GenerateServiceLastAccessedDetailsRequest = Schema.StructWithRest(
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Granularity: Schema.optionalKey(AccessAdvisorUsageGranularityType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GenerateServiceLastAccessedDetailsRequest =
  typeof GenerateServiceLastAccessedDetailsRequest.Type;

export const GenerateServiceLastAccessedDetailsResponse = Schema.StructWithRest(
  Schema.Struct({
    JobId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GenerateServiceLastAccessedDetailsResponse =
  typeof GenerateServiceLastAccessedDetailsResponse.Type;

export const GetAccessKeyLastUsedRequest = Schema.StructWithRest(
  Schema.Struct({
    AccessKeyId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccessKeyLastUsedRequest =
  typeof GetAccessKeyLastUsedRequest.Type;

export const GetAccessKeyLastUsedResponse = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    AccessKeyLastUsed: Schema.optionalKey(AccessKeyLastUsed),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccessKeyLastUsedResponse =
  typeof GetAccessKeyLastUsedResponse.Type;

export const GetAccountAuthorizationDetailsRequest = Schema.StructWithRest(
  Schema.Struct({
    Filter: Schema.optionalKey(Schema.Array(EntityType)),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountAuthorizationDetailsRequest =
  typeof GetAccountAuthorizationDetailsRequest.Type;

export const GetAccountAuthorizationDetailsResponse = Schema.StructWithRest(
  Schema.Struct({
    UserDetailList: Schema.optionalKey(Schema.Array(UserDetail)),
    GroupDetailList: Schema.optionalKey(Schema.Array(GroupDetail)),
    RoleDetailList: Schema.optionalKey(Schema.Array(RoleDetail)),
    Policies: Schema.optionalKey(Schema.Array(ManagedPolicyDetail)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountAuthorizationDetailsResponse =
  typeof GetAccountAuthorizationDetailsResponse.Type;

export const GetAccountPasswordPolicyResponse = Schema.StructWithRest(
  Schema.Struct({ PasswordPolicy: PasswordPolicy }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountPasswordPolicyResponse =
  typeof GetAccountPasswordPolicyResponse.Type;

export const GetAccountPropertiesRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type GetAccountPropertiesRequest =
  typeof GetAccountPropertiesRequest.Type;

export const GetAccountPropertiesResponse = Schema.StructWithRest(
  Schema.Struct({ Properties: Schema.optionalKey(AccountPropertiesMapType) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountPropertiesResponse =
  typeof GetAccountPropertiesResponse.Type;

export const GetAccountSummaryResponse = Schema.StructWithRest(
  Schema.Struct({ SummaryMap: Schema.optionalKey(SummaryMapType) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountSummaryResponse = typeof GetAccountSummaryResponse.Type;

export const GetContextKeysForCustomPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyInputList: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetContextKeysForCustomPolicyRequest =
  typeof GetContextKeysForCustomPolicyRequest.Type;

export const GetContextKeysForPolicyResponse = Schema.StructWithRest(
  Schema.Struct({
    ContextKeyNames: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetContextKeysForPolicyResponse =
  typeof GetContextKeysForPolicyResponse.Type;

export const GetContextKeysForPrincipalPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicySourceArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    PolicyInputList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(131072).annotate({
              expected: "a string with at most 131072 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            }),
          ),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetContextKeysForPrincipalPolicyRequest =
  typeof GetContextKeysForPrincipalPolicyRequest.Type;

export const GetCredentialReportResponse = Schema.StructWithRest(
  Schema.Struct({
    Content: Schema.optionalKey(
      Schema.String.annotate({ contentEncoding: "byte" }),
    ),
    ReportFormat: Schema.optionalKey(ReportFormatType),
    GeneratedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetCredentialReportResponse =
  typeof GetCredentialReportResponse.Type;

export const CredentialReportExpiredException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CredentialReportExpiredException =
  typeof CredentialReportExpiredException.Type;

export const CredentialReportNotPresentException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CredentialReportNotPresentException =
  typeof CredentialReportNotPresentException.Type;

export const CredentialReportNotReadyException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type CredentialReportNotReadyException =
  typeof CredentialReportNotReadyException.Type;

export const GetDelegationRequestRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]+$",
        }),
      ),
    DelegationPermissionCheck: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetDelegationRequestRequest =
  typeof GetDelegationRequestRequest.Type;

export const GetDelegationRequestResponse = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequest: Schema.optionalKey(DelegationRequest),
    PermissionCheckStatus: Schema.optionalKey(PermissionCheckStatusType),
    PermissionCheckResult: Schema.optionalKey(PermissionCheckResultType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetDelegationRequestResponse =
  typeof GetDelegationRequestResponse.Type;

export const GetGroupRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const GetGroupResponse = Schema.StructWithRest(
  Schema.Struct({
    Group: Group,
    Users: Schema.Array(User),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetGroupResponse = typeof GetGroupResponse.Type;

export const GetGroupPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetGroupPolicyRequest = typeof GetGroupPolicyRequest.Type;

export const GetGroupPolicyResponse = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetGroupPolicyResponse = typeof GetGroupPolicyResponse.Type;

export const GetHumanReadableSummaryRequest = Schema.StructWithRest(
  Schema.Struct({
    EntityArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Locale: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetHumanReadableSummaryRequest =
  typeof GetHumanReadableSummaryRequest.Type;

export const GetHumanReadableSummaryResponse = Schema.StructWithRest(
  Schema.Struct({
    SummaryContent: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(10000).annotate({
          expected: "a string with at most 10000 code points",
        }),
      ),
    ),
    Locale: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      ),
    ),
    SummaryState: Schema.optionalKey(SummaryStateType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetHumanReadableSummaryResponse =
  typeof GetHumanReadableSummaryResponse.Type;

export const GetInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstanceProfileRequest = typeof GetInstanceProfileRequest.Type;

export const GetInstanceProfileResponse = Schema.StructWithRest(
  Schema.Struct({ InstanceProfile: InstanceProfile }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetInstanceProfileResponse = typeof GetInstanceProfileResponse.Type;

export const GetLoginProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLoginProfileRequest = typeof GetLoginProfileRequest.Type;

export const GetLoginProfileResponse = Schema.StructWithRest(
  Schema.Struct({ LoginProfile: LoginProfile }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetLoginProfileResponse = typeof GetLoginProfileResponse.Type;

export const GetMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMFADeviceRequest = typeof GetMFADeviceRequest.Type;

export const GetMFADeviceResponse = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    EnableDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Certifications: Schema.optionalKey(CertificationMapType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMFADeviceResponse = typeof GetMFADeviceResponse.Type;

export const GetOpenIDConnectProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOpenIDConnectProviderRequest =
  typeof GetOpenIDConnectProviderRequest.Type;

export const GetOpenIDConnectProviderResponse = Schema.StructWithRest(
  Schema.Struct({
    Url: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    ClientIDList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    ThumbprintList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(40).annotate({
            expected: "a string with at least 40 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        ),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOpenIDConnectProviderResponse =
  typeof GetOpenIDConnectProviderResponse.Type;

export const GetOrganizationsAccessReportRequest = Schema.StructWithRest(
  Schema.Struct({
    JobId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    SortKey: Schema.optionalKey(SortKeyType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOrganizationsAccessReportRequest =
  typeof GetOrganizationsAccessReportRequest.Type;

export const GetOrganizationsAccessReportResponse = Schema.StructWithRest(
  Schema.Struct({
    JobStatus: JobStatusType,
    JobCreationDate: Schema.String.annotate({ format: "date-time" }),
    JobCompletionDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    NumberOfServicesAccessible: Schema.optionalKey(Schema.Finite),
    NumberOfServicesNotAccessed: Schema.optionalKey(Schema.Finite),
    AccessDetails: Schema.optionalKey(Schema.Array(AccessDetail)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    ErrorDetails: Schema.optionalKey(ErrorDetails),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetOrganizationsAccessReportResponse =
  typeof GetOrganizationsAccessReportResponse.Type;

export const GetOutboundWebIdentityFederationInfoResponse =
  Schema.StructWithRest(
    Schema.Struct({
      IssuerIdentifier: Schema.optionalKey(Schema.String),
      JwtVendingEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetOutboundWebIdentityFederationInfoResponse =
  typeof GetOutboundWebIdentityFederationInfoResponse.Type;

export const GetPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetPolicyResponse = Schema.StructWithRest(
  Schema.Struct({ Policy: Schema.optionalKey(Policy) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPolicyResponse = typeof GetPolicyResponse.Type;

export const GetPolicyVersionRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    VersionId: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequest.Type;

export const GetPolicyVersionResponse = Schema.StructWithRest(
  Schema.Struct({ PolicyVersion: Schema.optionalKey(PolicyVersion) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPolicyVersionResponse = typeof GetPolicyVersionResponse.Type;

export const GetRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRoleRequest = typeof GetRoleRequest.Type;

export const GetRoleResponse = Schema.StructWithRest(
  Schema.Struct({ Role: Role }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRoleResponse = typeof GetRoleResponse.Type;

export const GetRolePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRolePolicyRequest = typeof GetRolePolicyRequest.Type;

export const GetRolePolicyResponse = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRolePolicyResponse = typeof GetRolePolicyResponse.Type;

export const GetRoleTemplateVersionRequest = Schema.StructWithRest(
  Schema.Struct({
    TemplateArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    MinorVersion: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRoleTemplateVersionRequest =
  typeof GetRoleTemplateVersionRequest.Type;

export const GetRoleTemplateVersionResponse = Schema.StructWithRest(
  Schema.Struct({ RoleTemplateVersion: RoleTemplateVersion }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetRoleTemplateVersionResponse =
  typeof GetRoleTemplateVersionResponse.Type;

export const GetSAMLProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSAMLProviderRequest = typeof GetSAMLProviderRequest.Type;

export const GetSAMLProviderResponse = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderUUID: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(22).annotate({
          expected: "a string with at least 22 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[A-Z0-9]+$",
          }),
        ),
    ),
    SAMLMetadataDocument: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(1000).annotate({
          expected: "a string with at least 1000 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(10000000).annotate({
          expected: "a string with at most 10000000 code points",
        }),
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ValidUntil: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
    AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
    PrivateKeyList: Schema.optionalKey(
      Schema.Array(SAMLPrivateKey)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSAMLProviderResponse = typeof GetSAMLProviderResponse.Type;

export const GetSSHPublicKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SSHPublicKeyId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Encoding: EncodingType,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSSHPublicKeyRequest = typeof GetSSHPublicKeyRequest.Type;

export const GetSSHPublicKeyResponse = Schema.StructWithRest(
  Schema.Struct({ SSHPublicKey: Schema.optionalKey(SSHPublicKey) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetSSHPublicKeyResponse = typeof GetSSHPublicKeyResponse.Type;

export const UnrecognizedPublicKeyEncodingException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UnrecognizedPublicKeyEncodingException =
  typeof UnrecognizedPublicKeyEncodingException.Type;

export const GetServerCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetServerCertificateRequest =
  typeof GetServerCertificateRequest.Type;

export const GetServerCertificateResponse = Schema.StructWithRest(
  Schema.Struct({ ServerCertificate: ServerCertificate }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetServerCertificateResponse =
  typeof GetServerCertificateResponse.Type;

export const GetServiceLastAccessedDetailsRequest = Schema.StructWithRest(
  Schema.Struct({
    JobId: Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetServiceLastAccessedDetailsRequest =
  typeof GetServiceLastAccessedDetailsRequest.Type;

export const GetServiceLastAccessedDetailsResponse = Schema.StructWithRest(
  Schema.Struct({
    JobStatus: JobStatusType,
    JobType: Schema.optionalKey(AccessAdvisorUsageGranularityType),
    JobCreationDate: Schema.String.annotate({ format: "date-time" }),
    ServicesLastAccessed: Schema.Array(ServiceLastAccessed),
    JobCompletionDate: Schema.String.annotate({ format: "date-time" }),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
    Error: Schema.optionalKey(ErrorDetails),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetServiceLastAccessedDetailsResponse =
  typeof GetServiceLastAccessedDetailsResponse.Type;

export const GetServiceLastAccessedDetailsWithEntitiesRequest =
  Schema.StructWithRest(
    Schema.Struct({
      JobId: Schema.String.check(
        Schema.isMinCodePoints(36).annotate({
          expected: "a string with at least 36 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
      ServiceNamespace: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]*$",
          }),
        ),
      MaxItems: Schema.optionalKey(
        Schema.Finite.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(320).annotate({
              expected: "a string with at most 320 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
            }),
          ),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetServiceLastAccessedDetailsWithEntitiesRequest =
  typeof GetServiceLastAccessedDetailsWithEntitiesRequest.Type;

export const GetServiceLastAccessedDetailsWithEntitiesResponse =
  Schema.StructWithRest(
    Schema.Struct({
      JobStatus: JobStatusType,
      JobCreationDate: Schema.String.annotate({ format: "date-time" }),
      JobCompletionDate: Schema.String.annotate({ format: "date-time" }),
      EntityDetailsList: Schema.Array(EntityDetails),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
      Error: Schema.optionalKey(ErrorDetails),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetServiceLastAccessedDetailsWithEntitiesResponse =
  typeof GetServiceLastAccessedDetailsWithEntitiesResponse.Type;

export const GetServiceLinkedRoleDeletionStatusRequest = Schema.StructWithRest(
  Schema.Struct({
    DeletionTaskId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetServiceLinkedRoleDeletionStatusRequest =
  typeof GetServiceLinkedRoleDeletionStatusRequest.Type;

export const GetServiceLinkedRoleDeletionStatusResponse = Schema.StructWithRest(
  Schema.Struct({
    Status: DeletionTaskStatusType,
    Reason: Schema.optionalKey(DeletionTaskFailureReasonType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetServiceLinkedRoleDeletionStatusResponse =
  typeof GetServiceLinkedRoleDeletionStatusResponse.Type;

export const GetUserRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetUserRequest = typeof GetUserRequest.Type;

export const GetUserResponse = Schema.StructWithRest(
  Schema.Struct({ User: User }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetUserResponse = typeof GetUserResponse.Type;

export const GetUserPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetUserPolicyRequest = typeof GetUserPolicyRequest.Type;

export const GetUserPolicyResponse = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetUserPolicyResponse = typeof GetUserPolicyResponse.Type;

export const ListAccessKeysRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAccessKeysRequest = typeof ListAccessKeysRequest.Type;

export const ListAccessKeysResponse = Schema.StructWithRest(
  Schema.Struct({
    AccessKeyMetadata: Schema.Array(AccessKeyMetadata),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAccessKeysResponse = typeof ListAccessKeysResponse.Type;

export const ListAccountAliasesRequest = Schema.StructWithRest(
  Schema.Struct({
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAccountAliasesRequest = typeof ListAccountAliasesRequest.Type;

export const ListAccountAliasesResponse = Schema.StructWithRest(
  Schema.Struct({
    AccountAliases: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
          }),
        ),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAccountAliasesResponse = typeof ListAccountAliasesResponse.Type;

export const ListAttachedGroupPoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAttachedGroupPoliciesRequest =
  typeof ListAttachedGroupPoliciesRequest.Type;

export const ListAttachedGroupPoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    AttachedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAttachedGroupPoliciesResponse =
  typeof ListAttachedGroupPoliciesResponse.Type;

export const ListAttachedRolePoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAttachedRolePoliciesRequest =
  typeof ListAttachedRolePoliciesRequest.Type;

export const ListAttachedRolePoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    AttachedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAttachedRolePoliciesResponse =
  typeof ListAttachedRolePoliciesResponse.Type;

export const ListAttachedUserPoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAttachedUserPoliciesRequest =
  typeof ListAttachedUserPoliciesRequest.Type;

export const ListAttachedUserPoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    AttachedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListAttachedUserPoliciesResponse =
  typeof ListAttachedUserPoliciesResponse.Type;

export const ListDelegationRequestsRequest = Schema.StructWithRest(
  Schema.Struct({
    OwnerId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9:/+=,.@_-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9:/+=,.@_-]+$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListDelegationRequestsRequest =
  typeof ListDelegationRequestsRequest.Type;

export const ListDelegationRequestsResponse = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequests: Schema.optionalKey(Schema.Array(DelegationRequest)),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    isTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListDelegationRequestsResponse =
  typeof ListDelegationRequestsResponse.Type;

export const ListEntitiesForPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    EntityFilter: Schema.optionalKey(EntityType),
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    PolicyUsageFilter: Schema.optionalKey(PolicyUsageType),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListEntitiesForPolicyRequest =
  typeof ListEntitiesForPolicyRequest.Type;

export const ListEntitiesForPolicyResponse = Schema.StructWithRest(
  Schema.Struct({
    PolicyGroups: Schema.optionalKey(Schema.Array(PolicyGroup)),
    PolicyUsers: Schema.optionalKey(Schema.Array(PolicyUser)),
    PolicyRoles: Schema.optionalKey(Schema.Array(PolicyRole)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListEntitiesForPolicyResponse =
  typeof ListEntitiesForPolicyResponse.Type;

export const ListGroupPoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListGroupPoliciesRequest = typeof ListGroupPoliciesRequest.Type;

export const ListGroupPoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    PolicyNames: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListGroupPoliciesResponse = typeof ListGroupPoliciesResponse.Type;

export const ListGroupsRequest = Schema.StructWithRest(
  Schema.Struct({
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListGroupsResponse = Schema.StructWithRest(
  Schema.Struct({
    Groups: Schema.Array(Group),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListGroupsForUserRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListGroupsForUserRequest = typeof ListGroupsForUserRequest.Type;

export const ListGroupsForUserResponse = Schema.StructWithRest(
  Schema.Struct({
    Groups: Schema.Array(Group),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListGroupsForUserResponse = typeof ListGroupsForUserResponse.Type;

export const ListInstanceProfileTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListInstanceProfileTagsRequest =
  typeof ListInstanceProfileTagsRequest.Type;

export const ListInstanceProfileTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListInstanceProfileTagsResponse =
  typeof ListInstanceProfileTagsResponse.Type;

export const ListInstanceProfilesRequest = Schema.StructWithRest(
  Schema.Struct({
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListInstanceProfilesRequest =
  typeof ListInstanceProfilesRequest.Type;

export const ListInstanceProfilesResponse = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfiles: Schema.Array(InstanceProfile),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListInstanceProfilesResponse =
  typeof ListInstanceProfilesResponse.Type;

export const ListInstanceProfilesForRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListInstanceProfilesForRoleRequest =
  typeof ListInstanceProfilesForRoleRequest.Type;

export const ListInstanceProfilesForRoleResponse = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfiles: Schema.Array(InstanceProfile),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListInstanceProfilesForRoleResponse =
  typeof ListInstanceProfilesForRoleResponse.Type;

export const ListMFADeviceTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListMFADeviceTagsRequest = typeof ListMFADeviceTagsRequest.Type;

export const ListMFADeviceTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListMFADeviceTagsResponse = typeof ListMFADeviceTagsResponse.Type;

export const ListMFADevicesRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListMFADevicesRequest = typeof ListMFADevicesRequest.Type;

export const ListMFADevicesResponse = Schema.StructWithRest(
  Schema.Struct({
    MFADevices: Schema.Array(MFADevice),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListMFADevicesResponse = typeof ListMFADevicesResponse.Type;

export const ListOpenIDConnectProviderTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListOpenIDConnectProviderTagsRequest =
  typeof ListOpenIDConnectProviderTagsRequest.Type;

export const ListOpenIDConnectProviderTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListOpenIDConnectProviderTagsResponse =
  typeof ListOpenIDConnectProviderTagsResponse.Type;

export const ListOpenIDConnectProvidersRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ListOpenIDConnectProvidersRequest =
  typeof ListOpenIDConnectProvidersRequest.Type;

export const ListOpenIDConnectProvidersResponse = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderList: Schema.optionalKey(
      Schema.Array(OpenIDConnectProviderListEntry),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListOpenIDConnectProvidersResponse =
  typeof ListOpenIDConnectProvidersResponse.Type;

export const ListOrganizationsFeaturesRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ListOrganizationsFeaturesRequest =
  typeof ListOrganizationsFeaturesRequest.Type;

export const ListOrganizationsFeaturesResponse = Schema.StructWithRest(
  Schema.Struct({
    OrganizationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
    EnabledFeatures: Schema.optionalKey(Schema.Array(FeatureType)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListOrganizationsFeaturesResponse =
  typeof ListOrganizationsFeaturesResponse.Type;

export const ListPoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    Scope: Schema.optionalKey(PolicyScopeType),
    OnlyAttached: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$",
          }),
        ),
    ),
    PolicyUsageFilter: Schema.optionalKey(PolicyUsageType),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListPoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    Policies: Schema.optionalKey(Schema.Array(Policy)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPoliciesResponse = typeof ListPoliciesResponse.Type;

export const ListPoliciesGrantingServiceAccessRequest = Schema.StructWithRest(
  Schema.Struct({
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    Arn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    ServiceNamespaces: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPoliciesGrantingServiceAccessRequest =
  typeof ListPoliciesGrantingServiceAccessRequest.Type;

export const ListPoliciesGrantingServiceAccessResponse = Schema.StructWithRest(
  Schema.Struct({
    PoliciesGrantingServiceAccess: Schema.Array(
      ListPoliciesGrantingServiceAccessEntry,
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPoliciesGrantingServiceAccessResponse =
  typeof ListPoliciesGrantingServiceAccessResponse.Type;

export const ListPolicyTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPolicyTagsRequest = typeof ListPolicyTagsRequest.Type;

export const ListPolicyTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPolicyTagsResponse = typeof ListPolicyTagsResponse.Type;

export const ListPolicyVersionsRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequest.Type;

export const ListPolicyVersionsResponse = Schema.StructWithRest(
  Schema.Struct({
    Versions: Schema.optionalKey(Schema.Array(PolicyVersion)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListPolicyVersionsResponse = typeof ListPolicyVersionsResponse.Type;

export const ListRolePoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListRolePoliciesRequest = typeof ListRolePoliciesRequest.Type;

export const ListRolePoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    PolicyNames: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListRolePoliciesResponse = typeof ListRolePoliciesResponse.Type;

export const ListRoleTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListRoleTagsRequest = typeof ListRoleTagsRequest.Type;

export const ListRoleTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListRoleTagsResponse = typeof ListRoleTagsResponse.Type;

export const ListRolesRequest = Schema.StructWithRest(
  Schema.Struct({
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListRolesRequest = typeof ListRolesRequest.Type;

export const ListRolesResponse = Schema.StructWithRest(
  Schema.Struct({
    Roles: Schema.Array(Role),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListRolesResponse = typeof ListRolesResponse.Type;

export const ListSAMLProviderTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSAMLProviderTagsRequest =
  typeof ListSAMLProviderTagsRequest.Type;

export const ListSAMLProviderTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSAMLProviderTagsResponse =
  typeof ListSAMLProviderTagsResponse.Type;

export const ListSAMLProvidersRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ListSAMLProvidersRequest = typeof ListSAMLProvidersRequest.Type;

export const ListSAMLProvidersResponse = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderList: Schema.optionalKey(Schema.Array(SAMLProviderListEntry)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSAMLProvidersResponse = typeof ListSAMLProvidersResponse.Type;

export const ListSSHPublicKeysRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSSHPublicKeysRequest = typeof ListSSHPublicKeysRequest.Type;

export const ListSSHPublicKeysResponse = Schema.StructWithRest(
  Schema.Struct({
    SSHPublicKeys: Schema.optionalKey(Schema.Array(SSHPublicKeyMetadata)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSSHPublicKeysResponse = typeof ListSSHPublicKeysResponse.Type;

export const ListServerCertificateTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListServerCertificateTagsRequest =
  typeof ListServerCertificateTagsRequest.Type;

export const ListServerCertificateTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListServerCertificateTagsResponse =
  typeof ListServerCertificateTagsResponse.Type;

export const ListServerCertificatesRequest = Schema.StructWithRest(
  Schema.Struct({
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListServerCertificatesRequest =
  typeof ListServerCertificatesRequest.Type;

export const ListServerCertificatesResponse = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateMetadataList: Schema.Array(ServerCertificateMetadata),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListServerCertificatesResponse =
  typeof ListServerCertificatesResponse.Type;

export const ListServiceSpecificCredentialsRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    ServiceName: Schema.optionalKey(Schema.String),
    AllUsers: Schema.optionalKey(Schema.Boolean),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListServiceSpecificCredentialsRequest =
  typeof ListServiceSpecificCredentialsRequest.Type;

export const ListServiceSpecificCredentialsResponse = Schema.StructWithRest(
  Schema.Struct({
    ServiceSpecificCredentials: Schema.optionalKey(
      Schema.Array(ServiceSpecificCredentialMetadata),
    ),
    Marker: Schema.optionalKey(Schema.String),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListServiceSpecificCredentialsResponse =
  typeof ListServiceSpecificCredentialsResponse.Type;

export const ListSigningCertificatesRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSigningCertificatesRequest =
  typeof ListSigningCertificatesRequest.Type;

export const ListSigningCertificatesResponse = Schema.StructWithRest(
  Schema.Struct({
    Certificates: Schema.Array(SigningCertificate),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListSigningCertificatesResponse =
  typeof ListSigningCertificatesResponse.Type;

export const ListUserPoliciesRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListUserPoliciesRequest = typeof ListUserPoliciesRequest.Type;

export const ListUserPoliciesResponse = Schema.StructWithRest(
  Schema.Struct({
    PolicyNames: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListUserPoliciesResponse = typeof ListUserPoliciesResponse.Type;

export const ListUserTagsRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListUserTagsRequest = typeof ListUserTagsRequest.Type;

export const ListUserTagsResponse = Schema.StructWithRest(
  Schema.Struct({
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListUserTagsResponse = typeof ListUserTagsResponse.Type;

export const ListUsersRequest = Schema.StructWithRest(
  Schema.Struct({
    PathPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
          }),
        ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListUsersResponse = Schema.StructWithRest(
  Schema.Struct({
    Users: Schema.Array(User),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const ListVirtualMFADevicesRequest = Schema.StructWithRest(
  Schema.Struct({
    AssignmentStatus: Schema.optionalKey(AssignmentStatusType),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListVirtualMFADevicesRequest =
  typeof ListVirtualMFADevicesRequest.Type;

export const ListVirtualMFADevicesResponse = Schema.StructWithRest(
  Schema.Struct({
    VirtualMFADevices: Schema.Array(VirtualMFADevice),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ListVirtualMFADevicesResponse =
  typeof ListVirtualMFADevicesResponse.Type;

export const PutAccountPropertiesRequest = Schema.StructWithRest(
  Schema.Struct({ Properties: AccountPropertiesMapType }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutAccountPropertiesRequest =
  typeof PutAccountPropertiesRequest.Type;

export const PutAccountPropertiesResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PutAccountPropertiesResponse =
  typeof PutAccountPropertiesResponse.Type;

export const PutGroupPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutGroupPolicyRequest = typeof PutGroupPolicyRequest.Type;

export const PutRolePermissionsBoundaryRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PermissionsBoundary: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutRolePermissionsBoundaryRequest =
  typeof PutRolePermissionsBoundaryRequest.Type;

export const PutRolePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutRolePolicyRequest = typeof PutRolePolicyRequest.Type;

export const PutUserPermissionsBoundaryRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PermissionsBoundary: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutUserPermissionsBoundaryRequest =
  typeof PutUserPermissionsBoundaryRequest.Type;

export const PutUserPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutUserPolicyRequest = typeof PutUserPolicyRequest.Type;

export const RejectDelegationRequestRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]+$",
        }),
      ),
    Notes: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type RejectDelegationRequestRequest =
  typeof RejectDelegationRequestRequest.Type;

export const RemoveClientIDFromOpenIDConnectProviderRequest =
  Schema.StructWithRest(
    Schema.Struct({
      OpenIDConnectProviderArn: Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      ClientID: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type RemoveClientIDFromOpenIDConnectProviderRequest =
  typeof RemoveClientIDFromOpenIDConnectProviderRequest.Type;

export const RemoveRoleFromInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type RemoveRoleFromInstanceProfileRequest =
  typeof RemoveRoleFromInstanceProfileRequest.Type;

export const RemoveUserFromGroupRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type RemoveUserFromGroupRequest = typeof RemoveUserFromGroupRequest.Type;

export const ResetServiceSpecificCredentialRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    ServiceSpecificCredentialId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ResetServiceSpecificCredentialRequest =
  typeof ResetServiceSpecificCredentialRequest.Type;

export const ResetServiceSpecificCredentialResponse = Schema.StructWithRest(
  Schema.Struct({
    ServiceSpecificCredential: Schema.optionalKey(ServiceSpecificCredential),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ResetServiceSpecificCredentialResponse =
  typeof ResetServiceSpecificCredentialResponse.Type;

export const ResyncMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    AuthenticationCode1: Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(6).annotate({
          expected: "a string with at most 6 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\d]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\d]+$",
        }),
      ),
    AuthenticationCode2: Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(6).annotate({
          expected: "a string with at most 6 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\d]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\d]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type ResyncMFADeviceRequest = typeof ResyncMFADeviceRequest.Type;

export const SendDelegationTokenRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SendDelegationTokenRequest = typeof SendDelegationTokenRequest.Type;

export const SetDefaultPolicyVersionRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    VersionId: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SetDefaultPolicyVersionRequest =
  typeof SetDefaultPolicyVersionRequest.Type;

export const SetSecurityTokenServicePreferencesRequest = Schema.StructWithRest(
  Schema.Struct({ GlobalEndpointTokenVersion: GlobalEndpointTokenVersion }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SetSecurityTokenServicePreferencesRequest =
  typeof SetSecurityTokenServicePreferencesRequest.Type;

export const SimulateCustomPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyInputList: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    PermissionsBoundaryPolicyInputList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(131072).annotate({
              expected: "a string with at most 131072 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            }),
          ),
      ),
    ),
    OrderedOrganizationPolicyInputList: Schema.optionalKey(
      Schema.Array(OrderedOrganizationPolicyType)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(7).annotate({
            expected: "a value with a length of at most 7",
          }),
        ),
    ),
    ActionNames: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    ResourceArns: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    ResourcePolicy: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    ResourceOwner: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    CallerArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    ContextEntries: Schema.optionalKey(Schema.Array(ContextEntry)),
    ResourceHandlingOption: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SimulateCustomPolicyRequest =
  typeof SimulateCustomPolicyRequest.Type;

export const SimulatePolicyResponse = Schema.StructWithRest(
  Schema.Struct({
    EvaluationResults: Schema.optionalKey(Schema.Array(EvaluationResult)),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SimulatePolicyResponse = typeof SimulatePolicyResponse.Type;

export const PolicyEvaluationException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PolicyEvaluationException = typeof PolicyEvaluationException.Type;

export const SimulatePrincipalPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicySourceArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    PolicyInputList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(131072).annotate({
              expected: "a string with at most 131072 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            }),
          ),
      ),
    ),
    PermissionsBoundaryPolicyInputList: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(131072).annotate({
              expected: "a string with at most 131072 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            }),
          ),
      ),
    ),
    PolicyExclusionList: Schema.optionalKey(
      Schema.Array(PolicyIdentifier)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(256).annotate({
            expected: "a value with a length of at most 256",
          }),
        ),
    ),
    ActionNames: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    ResourceArns: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    ResourcePolicy: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(131072).annotate({
            expected: "a string with at most 131072 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    ResourceOwner: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    CallerArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    ContextEntries: Schema.optionalKey(Schema.Array(ContextEntry)),
    ResourceHandlingOption: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    MaxItems: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\u0020-\\u00FF]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SimulatePrincipalPolicyRequest =
  typeof SimulatePrincipalPolicyRequest.Type;

export const TagInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagInstanceProfileRequest = typeof TagInstanceProfileRequest.Type;

export const TagMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagMFADeviceRequest = typeof TagMFADeviceRequest.Type;

export const TagOpenIDConnectProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagOpenIDConnectProviderRequest =
  typeof TagOpenIDConnectProviderRequest.Type;

export const TagPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagPolicyRequest = typeof TagPolicyRequest.Type;

export const TagRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagRoleRequest = typeof TagRoleRequest.Type;

export const TagSAMLProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagSAMLProviderRequest = typeof TagSAMLProviderRequest.Type;

export const TagServerCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagServerCertificateRequest =
  typeof TagServerCertificateRequest.Type;

export const TagUserRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Tags: Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type TagUserRequest = typeof TagUserRequest.Type;

export const UntagInstanceProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    InstanceProfileName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagInstanceProfileRequest =
  typeof UntagInstanceProfileRequest.Type;

export const UntagMFADeviceRequest = Schema.StructWithRest(
  Schema.Struct({
    SerialNumber: Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$",
        }),
      ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagMFADeviceRequest = typeof UntagMFADeviceRequest.Type;

export const UntagOpenIDConnectProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    OpenIDConnectProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagOpenIDConnectProviderRequest =
  typeof UntagOpenIDConnectProviderRequest.Type;

export const UntagPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    PolicyArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagPolicyRequest = typeof UntagPolicyRequest.Type;

export const UntagRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagRoleRequest = typeof UntagRoleRequest.Type;

export const UntagSAMLProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagSAMLProviderRequest = typeof UntagSAMLProviderRequest.Type;

export const UntagServerCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagServerCertificateRequest =
  typeof UntagServerCertificateRequest.Type;

export const UntagUserRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UntagUserRequest = typeof UntagUserRequest.Type;

export const UpdateAccessKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    AccessKeyId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Status: StatusType,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateAccessKeyRequest = typeof UpdateAccessKeyRequest.Type;

export const UpdateAccountPasswordPolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    MinimumPasswordLength: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    RequireSymbols: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireNumbers: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireUppercaseCharacters: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RequireLowercaseCharacters: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    AllowUsersToChangePassword: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    MaxPasswordAge: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1095).annotate({
          expected: "a value less than or equal to 1095",
        }),
      ),
    ),
    PasswordReusePrevention: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    HardExpiry: Schema.optionalKey(Schema.Boolean),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateAccountPasswordPolicyRequest =
  typeof UpdateAccountPasswordPolicyRequest.Type;

export const UpdateAssumeRolePolicyRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    PolicyDocument: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateAssumeRolePolicyRequest =
  typeof UpdateAssumeRolePolicyRequest.Type;

export const UpdateDelegationRequestRequest = Schema.StructWithRest(
  Schema.Struct({
    DelegationRequestId: Schema.String.check(
      Schema.isMinCodePoints(16).annotate({
        expected: "a string with at least 16 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]+$",
        }),
      ),
    Notes: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateDelegationRequestRequest =
  typeof UpdateDelegationRequestRequest.Type;

export const UpdateGroupRequest = Schema.StructWithRest(
  Schema.Struct({
    GroupName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    NewPath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    NewGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateLoginProfileRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Password: Schema.optionalKey(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    PasswordResetRequired: Schema.optionalKey(Schema.Boolean),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateLoginProfileRequest = typeof UpdateLoginProfileRequest.Type;

export const UpdateOpenIDConnectProviderThumbprintRequest =
  Schema.StructWithRest(
    Schema.Struct({
      OpenIDConnectProviderArn: Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      ThumbprintList: Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(40).annotate({
            expected: "a string with at least 40 code points",
          }),
        ).check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        ),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type UpdateOpenIDConnectProviderThumbprintRequest =
  typeof UpdateOpenIDConnectProviderThumbprintRequest.Type;

export const UpdateRoleRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
          }),
        ),
    ),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateRoleRequest = typeof UpdateRoleRequest.Type;

export const UpdateRoleResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UpdateRoleResponse = typeof UpdateRoleResponse.Type;

export const UpdateRoleDescriptionRequest = Schema.StructWithRest(
  Schema.Struct({
    RoleName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    Description: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateRoleDescriptionRequest =
  typeof UpdateRoleDescriptionRequest.Type;

export const UpdateRoleDescriptionResponse = Schema.StructWithRest(
  Schema.Struct({ Role: Schema.optionalKey(Role) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateRoleDescriptionResponse =
  typeof UpdateRoleDescriptionResponse.Type;

export const UpdateSAMLProviderRequest = Schema.StructWithRest(
  Schema.Struct({
    SAMLMetadataDocument: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(1000).annotate({
          expected: "a string with at least 1000 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(10000000).annotate({
          expected: "a string with at most 10000000 code points",
        }),
      ),
    ),
    SAMLProviderArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
    AddPrivateKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(16384).annotate({
            expected: "a string with at most 16384 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    RemovePrivateKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(22).annotate({
          expected: "a string with at least 22 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[A-Z0-9]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateSAMLProviderRequest = typeof UpdateSAMLProviderRequest.Type;

export const UpdateSAMLProviderResponse = Schema.StructWithRest(
  Schema.Struct({
    SAMLProviderArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateSAMLProviderResponse = typeof UpdateSAMLProviderResponse.Type;

export const UpdateSSHPublicKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SSHPublicKeyId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Status: StatusType,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateSSHPublicKeyRequest = typeof UpdateSSHPublicKeyRequest.Type;

export const UpdateServerCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    NewPath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    NewServerCertificateName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateServerCertificateRequest =
  typeof UpdateServerCertificateRequest.Type;

export const UpdateServiceSpecificCredentialRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    ServiceSpecificCredentialId: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Status: StatusType,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateServiceSpecificCredentialRequest =
  typeof UpdateServiceSpecificCredentialRequest.Type;

export const UpdateSigningCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    CertificateId: Schema.String.check(
      Schema.isMinCodePoints(24).annotate({
        expected: "a string with at least 24 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
    Status: StatusType,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateSigningCertificateRequest =
  typeof UpdateSigningCertificateRequest.Type;

export const UpdateUserRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    NewPath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    NewUserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UploadSSHPublicKeyRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    SSHPublicKeyBody: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UploadSSHPublicKeyRequest = typeof UploadSSHPublicKeyRequest.Type;

export const UploadSSHPublicKeyResponse = Schema.StructWithRest(
  Schema.Struct({ SSHPublicKey: Schema.optionalKey(SSHPublicKey) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UploadSSHPublicKeyResponse = typeof UploadSSHPublicKeyResponse.Type;

export const DuplicateSSHPublicKeyException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DuplicateSSHPublicKeyException =
  typeof DuplicateSSHPublicKeyException.Type;

export const InvalidPublicKeyException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidPublicKeyException = typeof InvalidPublicKeyException.Type;

export const UploadServerCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
          }),
        ),
    ),
    ServerCertificateName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    CertificateBody: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    PrivateKey: Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
    CertificateChain: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2097152).annotate({
            expected: "a string with at most 2097152 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UploadServerCertificateRequest =
  typeof UploadServerCertificateRequest.Type;

export const UploadServerCertificateResponse = Schema.StructWithRest(
  Schema.Struct({
    ServerCertificateMetadata: Schema.optionalKey(ServerCertificateMetadata),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UploadServerCertificateResponse =
  typeof UploadServerCertificateResponse.Type;

export const KeyPairMismatchException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type KeyPairMismatchException = typeof KeyPairMismatchException.Type;

export const MalformedCertificateException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type MalformedCertificateException =
  typeof MalformedCertificateException.Type;

export const UploadSigningCertificateRequest = Schema.StructWithRest(
  Schema.Struct({
    UserName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
    CertificateBody: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(16384).annotate({
          expected: "a string with at most 16384 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UploadSigningCertificateRequest =
  typeof UploadSigningCertificateRequest.Type;

export const UploadSigningCertificateResponse = Schema.StructWithRest(
  Schema.Struct({ Certificate: SigningCertificate }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type UploadSigningCertificateResponse =
  typeof UploadSigningCertificateResponse.Type;

export const DuplicateCertificateException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DuplicateCertificateException =
  typeof DuplicateCertificateException.Type;

export const InvalidCertificateException = Schema.StructWithRest(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type InvalidCertificateException =
  typeof InvalidCertificateException.Type;

export const iamQueryShapes: AwsQueryOperation["query"]["shapes"] = {
  "com.amazonaws.iam#AcceptDelegationRequestRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
    },
  },
  "smithy.api#Unit": {
    type: "unit",
  },
  "com.amazonaws.iam#delegationRequestIdType": {
    type: "string",
  },
  "com.amazonaws.iam#AcquireRoleRequest": {
    type: "structure",
    members: {
      TemplateArn: {
        target: "com.amazonaws.iam#arnType",
      },
      TemplateMinorVersion: {
        target: "com.amazonaws.iam#integerType",
      },
      ReplacementValues: {
        target: "com.amazonaws.iam#mapStringReplacementValueEntry",
      },
    },
  },
  "com.amazonaws.iam#AcquireRoleResponse": {
    type: "structure",
    members: {
      Role: {
        target: "com.amazonaws.iam#Role",
      },
    },
  },
  "com.amazonaws.iam#arnType": {
    type: "string",
  },
  "com.amazonaws.iam#integerType": {
    type: "number",
  },
  "com.amazonaws.iam#mapStringReplacementValueEntry": {
    type: "map",
    key: {
      target: "com.amazonaws.iam#stringType",
    },
    value: {
      target: "com.amazonaws.iam#ReplacementValueEntry",
    },
  },
  "com.amazonaws.iam#Role": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      RoleId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      AssumeRolePolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      Description: {
        target: "com.amazonaws.iam#roleDescriptionType",
      },
      MaxSessionDuration: {
        target: "com.amazonaws.iam#roleMaxSessionDurationType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#AttachedPermissionsBoundary",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      RoleLastUsed: {
        target: "com.amazonaws.iam#RoleLastUsed",
      },
      SourceRoleTemplate: {
        target: "com.amazonaws.iam#SourceRoleTemplate",
      },
    },
  },
  "com.amazonaws.iam#stringType": {
    type: "string",
  },
  "com.amazonaws.iam#ReplacementValueEntry": {
    type: "structure",
    members: {
      Values: {
        target: "com.amazonaws.iam#replacementValueListType",
      },
    },
  },
  "com.amazonaws.iam#pathType": {
    type: "string",
  },
  "com.amazonaws.iam#roleNameType": {
    type: "string",
  },
  "com.amazonaws.iam#idType": {
    type: "string",
  },
  "com.amazonaws.iam#dateType": {
    type: "timestamp",
  },
  "com.amazonaws.iam#policyDocumentType": {
    type: "string",
  },
  "com.amazonaws.iam#roleDescriptionType": {
    type: "string",
  },
  "com.amazonaws.iam#roleMaxSessionDurationType": {
    type: "number",
  },
  "com.amazonaws.iam#AttachedPermissionsBoundary": {
    type: "structure",
    members: {
      PermissionsBoundaryType: {
        target: "com.amazonaws.iam#PermissionsBoundaryAttachmentType",
      },
      PermissionsBoundaryArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#tagListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#Tag",
    },
  },
  "com.amazonaws.iam#RoleLastUsed": {
    type: "structure",
    members: {
      LastUsedDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Region: {
        target: "com.amazonaws.iam#stringType",
      },
    },
  },
  "com.amazonaws.iam#SourceRoleTemplate": {
    type: "structure",
    members: {
      TemplateArn: {
        target: "com.amazonaws.iam#arnType",
      },
      TemplateMinorVersion: {
        target: "com.amazonaws.iam#integerType",
      },
    },
  },
  "com.amazonaws.iam#replacementValueListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#stringType",
    },
  },
  "com.amazonaws.iam#PermissionsBoundaryAttachmentType": {
    type: "string",
  },
  "com.amazonaws.iam#Tag": {
    type: "structure",
    members: {
      Key: {
        target: "com.amazonaws.iam#tagKeyType",
      },
      Value: {
        target: "com.amazonaws.iam#tagValueType",
      },
    },
  },
  "com.amazonaws.iam#tagKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#tagValueType": {
    type: "string",
  },
  "com.amazonaws.iam#AddClientIDToOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      ClientID: {
        target: "com.amazonaws.iam#clientIDType",
      },
    },
  },
  "com.amazonaws.iam#clientIDType": {
    type: "string",
  },
  "com.amazonaws.iam#AddRoleToInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
    },
  },
  "com.amazonaws.iam#instanceProfileNameType": {
    type: "string",
  },
  "com.amazonaws.iam#AddUserToGroupRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
    },
  },
  "com.amazonaws.iam#groupNameType": {
    type: "string",
  },
  "com.amazonaws.iam#existingUserNameType": {
    type: "string",
  },
  "com.amazonaws.iam#AssociateDelegationRequestRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
    },
  },
  "com.amazonaws.iam#AttachGroupPolicyRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#AttachRolePolicyRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#AttachUserPolicyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#userNameType": {
    type: "string",
  },
  "com.amazonaws.iam#ChangePasswordRequest": {
    type: "structure",
    members: {
      OldPassword: {
        target: "com.amazonaws.iam#passwordType",
      },
      NewPassword: {
        target: "com.amazonaws.iam#passwordType",
      },
    },
  },
  "com.amazonaws.iam#passwordType": {
    type: "string",
  },
  "com.amazonaws.iam#CreateAccessKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
    },
  },
  "com.amazonaws.iam#CreateAccessKeyResponse": {
    type: "structure",
    members: {
      AccessKey: {
        target: "com.amazonaws.iam#AccessKey",
      },
    },
  },
  "com.amazonaws.iam#AccessKey": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      AccessKeyId: {
        target: "com.amazonaws.iam#accessKeyIdType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
      SecretAccessKey: {
        target: "com.amazonaws.iam#accessKeySecretType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#accessKeyIdType": {
    type: "string",
  },
  "com.amazonaws.iam#statusType": {
    type: "string",
  },
  "com.amazonaws.iam#accessKeySecretType": {
    type: "string",
  },
  "com.amazonaws.iam#CreateAccountAliasRequest": {
    type: "structure",
    members: {
      AccountAlias: {
        target: "com.amazonaws.iam#accountAliasType",
      },
    },
  },
  "com.amazonaws.iam#accountAliasType": {
    type: "string",
  },
  "com.amazonaws.iam#CreateDelegationRequestRequest": {
    type: "structure",
    members: {
      OwnerAccountId: {
        target: "com.amazonaws.iam#accountIdType",
      },
      Description: {
        target: "com.amazonaws.iam#delegationRequestDescriptionType",
      },
      Permissions: {
        target: "com.amazonaws.iam#DelegationPermission",
      },
      RequestMessage: {
        target: "com.amazonaws.iam#requestMessageType",
      },
      RequestorWorkflowId: {
        target: "com.amazonaws.iam#requestorWorkflowIdType",
      },
      RedirectUrl: {
        target: "com.amazonaws.iam#redirectUrlType",
      },
      NotificationChannel: {
        target: "com.amazonaws.iam#notificationChannelType",
      },
      SessionDuration: {
        target: "com.amazonaws.iam#sessionDurationType",
      },
      OnlySendByOwner: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#CreateDelegationRequestResponse": {
    type: "structure",
    members: {
      ConsoleDeepLink: {
        target: "com.amazonaws.iam#consoleDeepLinkType",
      },
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
    },
  },
  "com.amazonaws.iam#accountIdType": {
    type: "string",
  },
  "com.amazonaws.iam#delegationRequestDescriptionType": {
    type: "string",
  },
  "com.amazonaws.iam#DelegationPermission": {
    type: "structure",
    members: {
      PolicyTemplateArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Parameters: {
        target: "com.amazonaws.iam#policyParameterListType",
      },
    },
  },
  "com.amazonaws.iam#requestMessageType": {
    type: "string",
  },
  "com.amazonaws.iam#requestorWorkflowIdType": {
    type: "string",
  },
  "com.amazonaws.iam#redirectUrlType": {
    type: "string",
  },
  "com.amazonaws.iam#notificationChannelType": {
    type: "string",
  },
  "com.amazonaws.iam#sessionDurationType": {
    type: "number",
  },
  "com.amazonaws.iam#booleanType": {
    type: "boolean",
  },
  "com.amazonaws.iam#consoleDeepLinkType": {
    type: "string",
  },
  "com.amazonaws.iam#policyParameterListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyParameter",
    },
  },
  "com.amazonaws.iam#PolicyParameter": {
    type: "structure",
    members: {
      Name: {
        target: "com.amazonaws.iam#policyParameterNameType",
      },
      Values: {
        target: "com.amazonaws.iam#policyParameterValuesListType",
      },
      Type: {
        target: "com.amazonaws.iam#PolicyParameterTypeEnum",
      },
    },
  },
  "com.amazonaws.iam#policyParameterNameType": {
    type: "string",
  },
  "com.amazonaws.iam#policyParameterValuesListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#policyParameterValueType",
    },
  },
  "com.amazonaws.iam#PolicyParameterTypeEnum": {
    type: "string",
  },
  "com.amazonaws.iam#policyParameterValueType": {
    type: "string",
  },
  "com.amazonaws.iam#CreateGroupRequest": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
    },
  },
  "com.amazonaws.iam#CreateGroupResponse": {
    type: "structure",
    members: {
      Group: {
        target: "com.amazonaws.iam#Group",
      },
    },
  },
  "com.amazonaws.iam#Group": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      GroupId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#CreateInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreateInstanceProfileResponse": {
    type: "structure",
    members: {
      InstanceProfile: {
        target: "com.amazonaws.iam#InstanceProfile",
      },
    },
  },
  "com.amazonaws.iam#InstanceProfile": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      InstanceProfileId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Roles: {
        target: "com.amazonaws.iam#roleListType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#roleListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#Role",
    },
  },
  "com.amazonaws.iam#CreateLoginProfileRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      Password: {
        target: "com.amazonaws.iam#passwordType",
      },
      PasswordResetRequired: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#CreateLoginProfileResponse": {
    type: "structure",
    members: {
      LoginProfile: {
        target: "com.amazonaws.iam#LoginProfile",
      },
    },
  },
  "com.amazonaws.iam#LoginProfile": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      PasswordResetRequired: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#CreateOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      Url: {
        target: "com.amazonaws.iam#OpenIDConnectProviderUrlType",
      },
      ClientIDList: {
        target: "com.amazonaws.iam#clientIDListType",
      },
      ThumbprintList: {
        target: "com.amazonaws.iam#thumbprintListType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreateOpenIDConnectProviderResponse": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#OpenIDConnectProviderUrlType": {
    type: "string",
  },
  "com.amazonaws.iam#clientIDListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#clientIDType",
    },
  },
  "com.amazonaws.iam#thumbprintListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#thumbprintType",
    },
  },
  "com.amazonaws.iam#thumbprintType": {
    type: "string",
  },
  "com.amazonaws.iam#CreatePolicyRequest": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      Path: {
        target: "com.amazonaws.iam#policyPathType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      Description: {
        target: "com.amazonaws.iam#policyDescriptionType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreatePolicyResponse": {
    type: "structure",
    members: {
      Policy: {
        target: "com.amazonaws.iam#Policy",
      },
    },
  },
  "com.amazonaws.iam#policyNameType": {
    type: "string",
  },
  "com.amazonaws.iam#policyPathType": {
    type: "string",
  },
  "com.amazonaws.iam#policyDescriptionType": {
    type: "string",
  },
  "com.amazonaws.iam#Policy": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      Path: {
        target: "com.amazonaws.iam#policyPathType",
      },
      DefaultVersionId: {
        target: "com.amazonaws.iam#policyVersionIdType",
      },
      AttachmentCount: {
        target: "com.amazonaws.iam#attachmentCountType",
      },
      PermissionsBoundaryUsageCount: {
        target: "com.amazonaws.iam#attachmentCountType",
      },
      IsAttachable: {
        target: "com.amazonaws.iam#booleanType",
      },
      Description: {
        target: "com.amazonaws.iam#policyDescriptionType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      UpdateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#policyVersionIdType": {
    type: "string",
  },
  "com.amazonaws.iam#attachmentCountType": {
    type: "number",
  },
  "com.amazonaws.iam#CreatePolicyVersionRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      SetAsDefault: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#CreatePolicyVersionResponse": {
    type: "structure",
    members: {
      PolicyVersion: {
        target: "com.amazonaws.iam#PolicyVersion",
      },
    },
  },
  "com.amazonaws.iam#PolicyVersion": {
    type: "structure",
    members: {
      Document: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      VersionId: {
        target: "com.amazonaws.iam#policyVersionIdType",
      },
      IsDefaultVersion: {
        target: "com.amazonaws.iam#booleanType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#CreateRoleRequest": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      AssumeRolePolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      Description: {
        target: "com.amazonaws.iam#roleDescriptionType",
      },
      MaxSessionDuration: {
        target: "com.amazonaws.iam#roleMaxSessionDurationType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreateRoleResponse": {
    type: "structure",
    members: {
      Role: {
        target: "com.amazonaws.iam#Role",
      },
    },
  },
  "com.amazonaws.iam#CreateSAMLProviderRequest": {
    type: "structure",
    members: {
      SAMLMetadataDocument: {
        target: "com.amazonaws.iam#SAMLMetadataDocumentType",
      },
      Name: {
        target: "com.amazonaws.iam#SAMLProviderNameType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      AssertionEncryptionMode: {
        target: "com.amazonaws.iam#assertionEncryptionModeType",
      },
      AddPrivateKey: {
        target: "com.amazonaws.iam#privateKeyType",
      },
    },
  },
  "com.amazonaws.iam#CreateSAMLProviderResponse": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#SAMLMetadataDocumentType": {
    type: "string",
  },
  "com.amazonaws.iam#SAMLProviderNameType": {
    type: "string",
  },
  "com.amazonaws.iam#assertionEncryptionModeType": {
    type: "string",
  },
  "com.amazonaws.iam#privateKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#CreateServiceLinkedRoleRequest": {
    type: "structure",
    members: {
      AWSServiceName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      Description: {
        target: "com.amazonaws.iam#roleDescriptionType",
      },
      CustomSuffix: {
        target: "com.amazonaws.iam#customSuffixType",
      },
    },
  },
  "com.amazonaws.iam#CreateServiceLinkedRoleResponse": {
    type: "structure",
    members: {
      Role: {
        target: "com.amazonaws.iam#Role",
      },
    },
  },
  "com.amazonaws.iam#customSuffixType": {
    type: "string",
  },
  "com.amazonaws.iam#CreateServiceSpecificCredentialRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      ServiceName: {
        target: "com.amazonaws.iam#serviceName",
      },
      CredentialAgeDays: {
        target: "com.amazonaws.iam#credentialAgeDays",
      },
    },
  },
  "com.amazonaws.iam#CreateServiceSpecificCredentialResponse": {
    type: "structure",
    members: {
      ServiceSpecificCredential: {
        target: "com.amazonaws.iam#ServiceSpecificCredential",
      },
    },
  },
  "com.amazonaws.iam#serviceName": {
    type: "string",
  },
  "com.amazonaws.iam#credentialAgeDays": {
    type: "number",
  },
  "com.amazonaws.iam#ServiceSpecificCredential": {
    type: "structure",
    members: {
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ExpirationDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ServiceName: {
        target: "com.amazonaws.iam#serviceName",
      },
      ServiceUserName: {
        target: "com.amazonaws.iam#serviceUserName",
      },
      ServicePassword: {
        target: "com.amazonaws.iam#servicePassword",
      },
      ServiceCredentialAlias: {
        target: "com.amazonaws.iam#serviceCredentialAlias",
      },
      ServiceCredentialSecret: {
        target: "com.amazonaws.iam#serviceCredentialSecret",
      },
      ServiceSpecificCredentialId: {
        target: "com.amazonaws.iam#serviceSpecificCredentialId",
      },
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
    },
  },
  "com.amazonaws.iam#serviceUserName": {
    type: "string",
  },
  "com.amazonaws.iam#servicePassword": {
    type: "string",
  },
  "com.amazonaws.iam#serviceCredentialAlias": {
    type: "string",
  },
  "com.amazonaws.iam#serviceCredentialSecret": {
    type: "string",
  },
  "com.amazonaws.iam#serviceSpecificCredentialId": {
    type: "string",
  },
  "com.amazonaws.iam#CreateUserRequest": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreateUserResponse": {
    type: "structure",
    members: {
      User: {
        target: "com.amazonaws.iam#User",
      },
    },
  },
  "com.amazonaws.iam#User": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      UserId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      PasswordLastUsed: {
        target: "com.amazonaws.iam#dateType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#AttachedPermissionsBoundary",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreateVirtualMFADeviceRequest": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      VirtualMFADeviceName: {
        target: "com.amazonaws.iam#virtualMFADeviceName",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#CreateVirtualMFADeviceResponse": {
    type: "structure",
    members: {
      VirtualMFADevice: {
        target: "com.amazonaws.iam#VirtualMFADevice",
      },
    },
  },
  "com.amazonaws.iam#virtualMFADeviceName": {
    type: "string",
  },
  "com.amazonaws.iam#VirtualMFADevice": {
    type: "structure",
    members: {
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      Base32StringSeed: {
        target: "com.amazonaws.iam#BootstrapDatum",
      },
      QRCodePNG: {
        target: "com.amazonaws.iam#BootstrapDatum",
      },
      User: {
        target: "com.amazonaws.iam#User",
      },
      EnableDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#serialNumberType": {
    type: "string",
  },
  "com.amazonaws.iam#BootstrapDatum": {
    type: "string",
  },
  "com.amazonaws.iam#DeactivateMFADeviceRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
    },
  },
  "com.amazonaws.iam#DeleteAccessKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      AccessKeyId: {
        target: "com.amazonaws.iam#accessKeyIdType",
      },
    },
  },
  "com.amazonaws.iam#DeleteAccountAliasRequest": {
    type: "structure",
    members: {
      AccountAlias: {
        target: "com.amazonaws.iam#accountAliasType",
      },
    },
  },
  "com.amazonaws.iam#DeleteGroupRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteGroupPolicyRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteLoginProfileRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#DeletePolicyRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#DeletePolicyVersionRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      VersionId: {
        target: "com.amazonaws.iam#policyVersionIdType",
      },
    },
  },
  "com.amazonaws.iam#DeleteRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteRolePermissionsBoundaryRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteRolePolicyRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteSAMLProviderRequest": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#DeleteSSHPublicKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SSHPublicKeyId: {
        target: "com.amazonaws.iam#publicKeyIdType",
      },
    },
  },
  "com.amazonaws.iam#publicKeyIdType": {
    type: "string",
  },
  "com.amazonaws.iam#DeleteServerCertificateRequest": {
    type: "structure",
    members: {
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
    },
  },
  "com.amazonaws.iam#serverCertificateNameType": {
    type: "string",
  },
  "com.amazonaws.iam#DeleteServiceLinkedRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteServiceLinkedRoleResponse": {
    type: "structure",
    members: {
      DeletionTaskId: {
        target: "com.amazonaws.iam#DeletionTaskIdType",
      },
    },
  },
  "com.amazonaws.iam#DeletionTaskIdType": {
    type: "string",
  },
  "com.amazonaws.iam#DeleteServiceSpecificCredentialRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      ServiceSpecificCredentialId: {
        target: "com.amazonaws.iam#serviceSpecificCredentialId",
      },
    },
  },
  "com.amazonaws.iam#DeleteSigningCertificateRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      CertificateId: {
        target: "com.amazonaws.iam#certificateIdType",
      },
    },
  },
  "com.amazonaws.iam#certificateIdType": {
    type: "string",
  },
  "com.amazonaws.iam#DeleteUserRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteUserPermissionsBoundaryRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteUserPolicyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
    },
  },
  "com.amazonaws.iam#DeleteVirtualMFADeviceRequest": {
    type: "structure",
    members: {
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
    },
  },
  "com.amazonaws.iam#DetachGroupPolicyRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#DetachRolePolicyRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#DetachUserPolicyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#DisableOrganizationsRootCredentialsManagementRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#DisableOrganizationsRootCredentialsManagementResponse": {
    type: "structure",
    members: {
      OrganizationId: {
        target: "com.amazonaws.iam#OrganizationIdType",
      },
      EnabledFeatures: {
        target: "com.amazonaws.iam#FeaturesListType",
      },
    },
  },
  "com.amazonaws.iam#OrganizationIdType": {
    type: "string",
  },
  "com.amazonaws.iam#FeaturesListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#FeatureType",
    },
  },
  "com.amazonaws.iam#FeatureType": {
    type: "string",
  },
  "com.amazonaws.iam#DisableOrganizationsRootSessionsRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#DisableOrganizationsRootSessionsResponse": {
    type: "structure",
    members: {
      OrganizationId: {
        target: "com.amazonaws.iam#OrganizationIdType",
      },
      EnabledFeatures: {
        target: "com.amazonaws.iam#FeaturesListType",
      },
    },
  },
  "com.amazonaws.iam#EnableMFADeviceRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      AuthenticationCode1: {
        target: "com.amazonaws.iam#authenticationCodeType",
      },
      AuthenticationCode2: {
        target: "com.amazonaws.iam#authenticationCodeType",
      },
    },
  },
  "com.amazonaws.iam#authenticationCodeType": {
    type: "string",
  },
  "com.amazonaws.iam#EnableOrganizationsRootCredentialsManagementRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#EnableOrganizationsRootCredentialsManagementResponse": {
    type: "structure",
    members: {
      OrganizationId: {
        target: "com.amazonaws.iam#OrganizationIdType",
      },
      EnabledFeatures: {
        target: "com.amazonaws.iam#FeaturesListType",
      },
    },
  },
  "com.amazonaws.iam#EnableOrganizationsRootSessionsRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#EnableOrganizationsRootSessionsResponse": {
    type: "structure",
    members: {
      OrganizationId: {
        target: "com.amazonaws.iam#OrganizationIdType",
      },
      EnabledFeatures: {
        target: "com.amazonaws.iam#FeaturesListType",
      },
    },
  },
  "com.amazonaws.iam#EnableOutboundWebIdentityFederationResponse": {
    type: "structure",
    members: {
      IssuerIdentifier: {
        target: "com.amazonaws.iam#stringType",
      },
    },
  },
  "com.amazonaws.iam#GenerateCredentialReportResponse": {
    type: "structure",
    members: {
      State: {
        target: "com.amazonaws.iam#ReportStateType",
      },
      Description: {
        target: "com.amazonaws.iam#ReportStateDescriptionType",
      },
    },
  },
  "com.amazonaws.iam#ReportStateType": {
    type: "string",
  },
  "com.amazonaws.iam#ReportStateDescriptionType": {
    type: "string",
  },
  "com.amazonaws.iam#GenerateOrganizationsAccessReportRequest": {
    type: "structure",
    members: {
      EntityPath: {
        target: "com.amazonaws.iam#organizationsEntityPathType",
      },
      OrganizationsPolicyId: {
        target: "com.amazonaws.iam#organizationsPolicyIdType",
      },
    },
  },
  "com.amazonaws.iam#GenerateOrganizationsAccessReportResponse": {
    type: "structure",
    members: {
      JobId: {
        target: "com.amazonaws.iam#jobIDType",
      },
    },
  },
  "com.amazonaws.iam#organizationsEntityPathType": {
    type: "string",
  },
  "com.amazonaws.iam#organizationsPolicyIdType": {
    type: "string",
  },
  "com.amazonaws.iam#jobIDType": {
    type: "string",
  },
  "com.amazonaws.iam#GenerateServiceLastAccessedDetailsRequest": {
    type: "structure",
    members: {
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      Granularity: {
        target: "com.amazonaws.iam#AccessAdvisorUsageGranularityType",
      },
    },
  },
  "com.amazonaws.iam#GenerateServiceLastAccessedDetailsResponse": {
    type: "structure",
    members: {
      JobId: {
        target: "com.amazonaws.iam#jobIDType",
      },
    },
  },
  "com.amazonaws.iam#AccessAdvisorUsageGranularityType": {
    type: "string",
  },
  "com.amazonaws.iam#GetAccessKeyLastUsedRequest": {
    type: "structure",
    members: {
      AccessKeyId: {
        target: "com.amazonaws.iam#accessKeyIdType",
      },
    },
  },
  "com.amazonaws.iam#GetAccessKeyLastUsedResponse": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      AccessKeyLastUsed: {
        target: "com.amazonaws.iam#AccessKeyLastUsed",
      },
    },
  },
  "com.amazonaws.iam#AccessKeyLastUsed": {
    type: "structure",
    members: {
      LastUsedDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ServiceName: {
        target: "com.amazonaws.iam#stringType",
      },
      Region: {
        target: "com.amazonaws.iam#stringType",
      },
    },
  },
  "com.amazonaws.iam#GetAccountAuthorizationDetailsRequest": {
    type: "structure",
    members: {
      Filter: {
        target: "com.amazonaws.iam#entityListType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
    },
  },
  "com.amazonaws.iam#GetAccountAuthorizationDetailsResponse": {
    type: "structure",
    members: {
      UserDetailList: {
        target: "com.amazonaws.iam#userDetailListType",
      },
      GroupDetailList: {
        target: "com.amazonaws.iam#groupDetailListType",
      },
      RoleDetailList: {
        target: "com.amazonaws.iam#roleDetailListType",
      },
      Policies: {
        target: "com.amazonaws.iam#ManagedPolicyDetailListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#entityListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#EntityType",
    },
  },
  "com.amazonaws.iam#maxItemsType": {
    type: "number",
  },
  "com.amazonaws.iam#markerType": {
    type: "string",
  },
  "com.amazonaws.iam#userDetailListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#UserDetail",
    },
  },
  "com.amazonaws.iam#groupDetailListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#GroupDetail",
    },
  },
  "com.amazonaws.iam#roleDetailListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#RoleDetail",
    },
  },
  "com.amazonaws.iam#ManagedPolicyDetailListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ManagedPolicyDetail",
    },
  },
  "com.amazonaws.iam#responseMarkerType": {
    type: "string",
  },
  "com.amazonaws.iam#EntityType": {
    type: "string",
  },
  "com.amazonaws.iam#UserDetail": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      UserId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      UserPolicyList: {
        target: "com.amazonaws.iam#policyDetailListType",
      },
      GroupList: {
        target: "com.amazonaws.iam#groupNameListType",
      },
      AttachedManagedPolicies: {
        target: "com.amazonaws.iam#attachedPoliciesListType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#AttachedPermissionsBoundary",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#GroupDetail": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      GroupId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      GroupPolicyList: {
        target: "com.amazonaws.iam#policyDetailListType",
      },
      AttachedManagedPolicies: {
        target: "com.amazonaws.iam#attachedPoliciesListType",
      },
    },
  },
  "com.amazonaws.iam#RoleDetail": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      RoleId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      AssumeRolePolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      InstanceProfileList: {
        target: "com.amazonaws.iam#instanceProfileListType",
      },
      RolePolicyList: {
        target: "com.amazonaws.iam#policyDetailListType",
      },
      AttachedManagedPolicies: {
        target: "com.amazonaws.iam#attachedPoliciesListType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#AttachedPermissionsBoundary",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      RoleLastUsed: {
        target: "com.amazonaws.iam#RoleLastUsed",
      },
    },
  },
  "com.amazonaws.iam#ManagedPolicyDetail": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      Path: {
        target: "com.amazonaws.iam#policyPathType",
      },
      DefaultVersionId: {
        target: "com.amazonaws.iam#policyVersionIdType",
      },
      AttachmentCount: {
        target: "com.amazonaws.iam#attachmentCountType",
      },
      PermissionsBoundaryUsageCount: {
        target: "com.amazonaws.iam#attachmentCountType",
      },
      IsAttachable: {
        target: "com.amazonaws.iam#booleanType",
      },
      Description: {
        target: "com.amazonaws.iam#policyDescriptionType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      UpdateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      PolicyVersionList: {
        target: "com.amazonaws.iam#policyDocumentVersionListType",
      },
    },
  },
  "com.amazonaws.iam#policyDetailListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyDetail",
    },
  },
  "com.amazonaws.iam#groupNameListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#groupNameType",
    },
  },
  "com.amazonaws.iam#attachedPoliciesListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#AttachedPolicy",
    },
  },
  "com.amazonaws.iam#instanceProfileListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#InstanceProfile",
    },
  },
  "com.amazonaws.iam#policyDocumentVersionListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyVersion",
    },
  },
  "com.amazonaws.iam#PolicyDetail": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#AttachedPolicy": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#GetAccountPasswordPolicyResponse": {
    type: "structure",
    members: {
      PasswordPolicy: {
        target: "com.amazonaws.iam#PasswordPolicy",
      },
    },
  },
  "com.amazonaws.iam#PasswordPolicy": {
    type: "structure",
    members: {
      MinimumPasswordLength: {
        target: "com.amazonaws.iam#minimumPasswordLengthType",
      },
      RequireSymbols: {
        target: "com.amazonaws.iam#booleanType",
      },
      RequireNumbers: {
        target: "com.amazonaws.iam#booleanType",
      },
      RequireUppercaseCharacters: {
        target: "com.amazonaws.iam#booleanType",
      },
      RequireLowercaseCharacters: {
        target: "com.amazonaws.iam#booleanType",
      },
      AllowUsersToChangePassword: {
        target: "com.amazonaws.iam#booleanType",
      },
      ExpirePasswords: {
        target: "com.amazonaws.iam#booleanType",
      },
      MaxPasswordAge: {
        target: "com.amazonaws.iam#maxPasswordAgeType",
      },
      PasswordReusePrevention: {
        target: "com.amazonaws.iam#passwordReusePreventionType",
      },
      HardExpiry: {
        target: "com.amazonaws.iam#booleanObjectType",
      },
    },
  },
  "com.amazonaws.iam#minimumPasswordLengthType": {
    type: "number",
  },
  "com.amazonaws.iam#maxPasswordAgeType": {
    type: "number",
  },
  "com.amazonaws.iam#passwordReusePreventionType": {
    type: "number",
  },
  "com.amazonaws.iam#booleanObjectType": {
    type: "boolean",
  },
  "com.amazonaws.iam#GetAccountPropertiesRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#GetAccountPropertiesResponse": {
    type: "structure",
    members: {
      Properties: {
        target: "com.amazonaws.iam#accountPropertiesMapType",
      },
    },
  },
  "com.amazonaws.iam#accountPropertiesMapType": {
    type: "map",
    key: {
      target: "com.amazonaws.iam#accountPropertyKeyType",
    },
    value: {
      target: "com.amazonaws.iam#accountPropertyValueType",
    },
  },
  "com.amazonaws.iam#accountPropertyKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#accountPropertyValueType": {
    type: "string",
  },
  "com.amazonaws.iam#GetAccountSummaryResponse": {
    type: "structure",
    members: {
      SummaryMap: {
        target: "com.amazonaws.iam#summaryMapType",
      },
    },
  },
  "com.amazonaws.iam#summaryMapType": {
    type: "map",
    key: {
      target: "com.amazonaws.iam#summaryKeyType",
    },
    value: {
      target: "com.amazonaws.iam#summaryValueType",
    },
  },
  "com.amazonaws.iam#summaryKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#summaryValueType": {
    type: "number",
  },
  "com.amazonaws.iam#GetContextKeysForCustomPolicyRequest": {
    type: "structure",
    members: {
      PolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
    },
  },
  "com.amazonaws.iam#GetContextKeysForPolicyResponse": {
    type: "structure",
    members: {
      ContextKeyNames: {
        target: "com.amazonaws.iam#ContextKeyNamesResultListType",
      },
    },
  },
  "com.amazonaws.iam#SimulationPolicyListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#policyDocumentType",
    },
  },
  "com.amazonaws.iam#ContextKeyNamesResultListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ContextKeyNameType",
    },
  },
  "com.amazonaws.iam#ContextKeyNameType": {
    type: "string",
  },
  "com.amazonaws.iam#GetContextKeysForPrincipalPolicyRequest": {
    type: "structure",
    members: {
      PolicySourceArn: {
        target: "com.amazonaws.iam#arnType",
      },
      PolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
    },
  },
  "com.amazonaws.iam#GetCredentialReportResponse": {
    type: "structure",
    members: {
      Content: {
        target: "com.amazonaws.iam#ReportContentType",
      },
      ReportFormat: {
        target: "com.amazonaws.iam#ReportFormatType",
      },
      GeneratedTime: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#ReportContentType": {
    type: "string",
  },
  "com.amazonaws.iam#ReportFormatType": {
    type: "string",
  },
  "com.amazonaws.iam#GetDelegationRequestRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
      DelegationPermissionCheck: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#GetDelegationRequestResponse": {
    type: "structure",
    members: {
      DelegationRequest: {
        target: "com.amazonaws.iam#DelegationRequest",
      },
      PermissionCheckStatus: {
        target: "com.amazonaws.iam#permissionCheckStatusType",
      },
      PermissionCheckResult: {
        target: "com.amazonaws.iam#permissionCheckResultType",
      },
    },
  },
  "com.amazonaws.iam#DelegationRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
      OwnerAccountId: {
        target: "com.amazonaws.iam#accountIdType",
      },
      Description: {
        target: "com.amazonaws.iam#delegationRequestDescriptionType",
      },
      RequestMessage: {
        target: "com.amazonaws.iam#requestMessageType",
      },
      Permissions: {
        target: "com.amazonaws.iam#DelegationPermission",
      },
      PermissionPolicy: {
        target: "com.amazonaws.iam#permissionType",
      },
      RolePermissionRestrictionArns: {
        target: "com.amazonaws.iam#rolePermissionRestrictionArnListType",
      },
      OwnerId: {
        target: "com.amazonaws.iam#ownerIdType",
      },
      ApproverId: {
        target: "com.amazonaws.iam#arnType",
      },
      State: {
        target: "com.amazonaws.iam#stateType",
      },
      ExpirationTime: {
        target: "com.amazonaws.iam#dateType",
      },
      RequestorId: {
        target: "com.amazonaws.iam#accountIdType",
      },
      RequestorName: {
        target: "com.amazonaws.iam#requestorNameType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      SessionDuration: {
        target: "com.amazonaws.iam#sessionDurationType",
      },
      RedirectUrl: {
        target: "com.amazonaws.iam#redirectUrlType",
      },
      Notes: {
        target: "com.amazonaws.iam#notesType",
      },
      RejectionReason: {
        target: "com.amazonaws.iam#notesType",
      },
      OnlySendByOwner: {
        target: "com.amazonaws.iam#booleanType",
      },
      UpdatedTime: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#permissionCheckStatusType": {
    type: "string",
  },
  "com.amazonaws.iam#permissionCheckResultType": {
    type: "string",
  },
  "com.amazonaws.iam#permissionType": {
    type: "string",
  },
  "com.amazonaws.iam#rolePermissionRestrictionArnListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#arnType",
    },
  },
  "com.amazonaws.iam#ownerIdType": {
    type: "string",
  },
  "com.amazonaws.iam#stateType": {
    type: "string",
  },
  "com.amazonaws.iam#requestorNameType": {
    type: "string",
  },
  "com.amazonaws.iam#notesType": {
    type: "string",
  },
  "com.amazonaws.iam#GetGroupRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#GetGroupResponse": {
    type: "structure",
    members: {
      Group: {
        target: "com.amazonaws.iam#Group",
      },
      Users: {
        target: "com.amazonaws.iam#userListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#userListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#User",
    },
  },
  "com.amazonaws.iam#GetGroupPolicyRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
    },
  },
  "com.amazonaws.iam#GetGroupPolicyResponse": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#GetHumanReadableSummaryRequest": {
    type: "structure",
    members: {
      EntityArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Locale: {
        target: "com.amazonaws.iam#localeType",
      },
    },
  },
  "com.amazonaws.iam#GetHumanReadableSummaryResponse": {
    type: "structure",
    members: {
      SummaryContent: {
        target: "com.amazonaws.iam#summaryContentType",
      },
      Locale: {
        target: "com.amazonaws.iam#localeType",
      },
      SummaryState: {
        target: "com.amazonaws.iam#summaryStateType",
      },
    },
  },
  "com.amazonaws.iam#localeType": {
    type: "string",
  },
  "com.amazonaws.iam#summaryContentType": {
    type: "string",
  },
  "com.amazonaws.iam#summaryStateType": {
    type: "string",
  },
  "com.amazonaws.iam#GetInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
    },
  },
  "com.amazonaws.iam#GetInstanceProfileResponse": {
    type: "structure",
    members: {
      InstanceProfile: {
        target: "com.amazonaws.iam#InstanceProfile",
      },
    },
  },
  "com.amazonaws.iam#GetLoginProfileRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
    },
  },
  "com.amazonaws.iam#GetLoginProfileResponse": {
    type: "structure",
    members: {
      LoginProfile: {
        target: "com.amazonaws.iam#LoginProfile",
      },
    },
  },
  "com.amazonaws.iam#GetMFADeviceRequest": {
    type: "structure",
    members: {
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
    },
  },
  "com.amazonaws.iam#GetMFADeviceResponse": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      EnableDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Certifications: {
        target: "com.amazonaws.iam#CertificationMapType",
      },
    },
  },
  "com.amazonaws.iam#CertificationMapType": {
    type: "map",
    key: {
      target: "com.amazonaws.iam#CertificationKeyType",
    },
    value: {
      target: "com.amazonaws.iam#CertificationValueType",
    },
  },
  "com.amazonaws.iam#CertificationKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#CertificationValueType": {
    type: "string",
  },
  "com.amazonaws.iam#GetOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#GetOpenIDConnectProviderResponse": {
    type: "structure",
    members: {
      Url: {
        target: "com.amazonaws.iam#OpenIDConnectProviderUrlType",
      },
      ClientIDList: {
        target: "com.amazonaws.iam#clientIDListType",
      },
      ThumbprintList: {
        target: "com.amazonaws.iam#thumbprintListType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#GetOrganizationsAccessReportRequest": {
    type: "structure",
    members: {
      JobId: {
        target: "com.amazonaws.iam#jobIDType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      SortKey: {
        target: "com.amazonaws.iam#sortKeyType",
      },
    },
  },
  "com.amazonaws.iam#GetOrganizationsAccessReportResponse": {
    type: "structure",
    members: {
      JobStatus: {
        target: "com.amazonaws.iam#jobStatusType",
      },
      JobCreationDate: {
        target: "com.amazonaws.iam#dateType",
      },
      JobCompletionDate: {
        target: "com.amazonaws.iam#dateType",
      },
      NumberOfServicesAccessible: {
        target: "com.amazonaws.iam#integerType",
      },
      NumberOfServicesNotAccessed: {
        target: "com.amazonaws.iam#integerType",
      },
      AccessDetails: {
        target: "com.amazonaws.iam#AccessDetails",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      ErrorDetails: {
        target: "com.amazonaws.iam#ErrorDetails",
      },
    },
  },
  "com.amazonaws.iam#sortKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#jobStatusType": {
    type: "string",
  },
  "com.amazonaws.iam#AccessDetails": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#AccessDetail",
    },
  },
  "com.amazonaws.iam#ErrorDetails": {
    type: "structure",
    members: {
      Message: {
        target: "com.amazonaws.iam#stringType",
      },
      Code: {
        target: "com.amazonaws.iam#stringType",
      },
    },
  },
  "com.amazonaws.iam#AccessDetail": {
    type: "structure",
    members: {
      ServiceName: {
        target: "com.amazonaws.iam#serviceNameType",
      },
      ServiceNamespace: {
        target: "com.amazonaws.iam#serviceNamespaceType",
      },
      Region: {
        target: "com.amazonaws.iam#stringType",
      },
      EntityPath: {
        target: "com.amazonaws.iam#organizationsEntityPathType",
      },
      LastAuthenticatedTime: {
        target: "com.amazonaws.iam#dateType",
      },
      TotalAuthenticatedEntities: {
        target: "com.amazonaws.iam#integerType",
      },
    },
  },
  "com.amazonaws.iam#serviceNameType": {
    type: "string",
  },
  "com.amazonaws.iam#serviceNamespaceType": {
    type: "string",
  },
  "com.amazonaws.iam#GetOutboundWebIdentityFederationInfoResponse": {
    type: "structure",
    members: {
      IssuerIdentifier: {
        target: "com.amazonaws.iam#stringType",
      },
      JwtVendingEnabled: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#GetPolicyRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#GetPolicyResponse": {
    type: "structure",
    members: {
      Policy: {
        target: "com.amazonaws.iam#Policy",
      },
    },
  },
  "com.amazonaws.iam#GetPolicyVersionRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      VersionId: {
        target: "com.amazonaws.iam#policyVersionIdType",
      },
    },
  },
  "com.amazonaws.iam#GetPolicyVersionResponse": {
    type: "structure",
    members: {
      PolicyVersion: {
        target: "com.amazonaws.iam#PolicyVersion",
      },
    },
  },
  "com.amazonaws.iam#GetRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
    },
  },
  "com.amazonaws.iam#GetRoleResponse": {
    type: "structure",
    members: {
      Role: {
        target: "com.amazonaws.iam#Role",
      },
    },
  },
  "com.amazonaws.iam#GetRolePolicyRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
    },
  },
  "com.amazonaws.iam#GetRolePolicyResponse": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#GetRoleTemplateVersionRequest": {
    type: "structure",
    members: {
      TemplateArn: {
        target: "com.amazonaws.iam#arnType",
      },
      MinorVersion: {
        target: "com.amazonaws.iam#minorVersionType",
      },
    },
  },
  "com.amazonaws.iam#GetRoleTemplateVersionResponse": {
    type: "structure",
    members: {
      RoleTemplateVersion: {
        target: "com.amazonaws.iam#RoleTemplateVersion",
      },
    },
  },
  "com.amazonaws.iam#minorVersionType": {
    type: "number",
  },
  "com.amazonaws.iam#RoleTemplateVersion": {
    type: "structure",
    members: {
      TemplateArn: {
        target: "com.amazonaws.iam#arnType",
      },
      TemplateName: {
        target: "com.amazonaws.iam#roleTemplateNameType",
      },
      TemplateVersionId: {
        target: "com.amazonaws.iam#idType",
      },
      Description: {
        target: "com.amazonaws.iam#roleTemplateDescriptionType",
      },
      MajorVersion: {
        target: "com.amazonaws.iam#integerType",
      },
      DefaultMinorVersion: {
        target: "com.amazonaws.iam#minorVersionType",
      },
      ManagedByType: {
        target: "com.amazonaws.iam#managedByTypeType",
      },
      ManagedByValue: {
        target: "com.amazonaws.iam#managedByValueType",
      },
      Enabled: {
        target: "com.amazonaws.iam#booleanType",
      },
      MinorVersion: {
        target: "com.amazonaws.iam#minorVersionType",
      },
      RoleNamePattern: {
        target: "com.amazonaws.iam#roleNamePatternType",
      },
      RolePathPattern: {
        target: "com.amazonaws.iam#rolePathPatternType",
      },
      RoleDescriptionPattern: {
        target: "com.amazonaws.iam#roleDescriptionPatternType",
      },
      AssumeRolePolicyDocumentTemplate: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      InlinePolicyTemplates: {
        target: "com.amazonaws.iam#inlinePolicyTemplateListType",
      },
      ManagedPolicyArns: {
        target: "com.amazonaws.iam#managedPolicyArnListType",
      },
      PermissionBoundaryArn: {
        target: "com.amazonaws.iam#arnType",
      },
      ParametersDefinition: {
        target: "com.amazonaws.iam#parametersDefinitionListType",
      },
      RoleTagsTemplate: {
        target: "com.amazonaws.iam#tagTemplateListType",
      },
      MaxSessionDuration: {
        target: "com.amazonaws.iam#roleMaxSessionDurationType",
      },
      VersionEnabled: {
        target: "com.amazonaws.iam#booleanType",
      },
      CreateTimestamp: {
        target: "com.amazonaws.iam#dateType",
      },
      UpdateTimestamp: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#roleTemplateNameType": {
    type: "string",
  },
  "com.amazonaws.iam#roleTemplateDescriptionType": {
    type: "string",
  },
  "com.amazonaws.iam#managedByTypeType": {
    type: "string",
  },
  "com.amazonaws.iam#managedByValueType": {
    type: "string",
  },
  "com.amazonaws.iam#roleNamePatternType": {
    type: "string",
  },
  "com.amazonaws.iam#rolePathPatternType": {
    type: "string",
  },
  "com.amazonaws.iam#roleDescriptionPatternType": {
    type: "string",
  },
  "com.amazonaws.iam#inlinePolicyTemplateListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#InlinePolicy",
    },
  },
  "com.amazonaws.iam#managedPolicyArnListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#arnType",
    },
  },
  "com.amazonaws.iam#parametersDefinitionListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ParameterDefinition",
    },
  },
  "com.amazonaws.iam#tagTemplateListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#TagTemplate",
    },
  },
  "com.amazonaws.iam#InlinePolicy": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#ParameterDefinition": {
    type: "structure",
    members: {
      Name: {
        target: "com.amazonaws.iam#parameterNameType",
      },
      Type: {
        target: "com.amazonaws.iam#parameterTypeType",
      },
      SubType: {
        target: "com.amazonaws.iam#parameterSubTypeType",
      },
      Description: {
        target: "com.amazonaws.iam#parameterDescriptionType",
      },
      IsRequired: {
        target: "com.amazonaws.iam#booleanType",
      },
      DefaultValue: {
        target: "com.amazonaws.iam#parameterDefaultValueType",
      },
      Immutable: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#TagTemplate": {
    type: "structure",
    members: {
      Key: {
        target: "com.amazonaws.iam#tagTemplateKeyType",
      },
      Value: {
        target: "com.amazonaws.iam#tagTemplateValueType",
      },
    },
  },
  "com.amazonaws.iam#parameterNameType": {
    type: "string",
  },
  "com.amazonaws.iam#parameterTypeType": {
    type: "string",
  },
  "com.amazonaws.iam#parameterSubTypeType": {
    type: "string",
  },
  "com.amazonaws.iam#parameterDescriptionType": {
    type: "string",
  },
  "com.amazonaws.iam#parameterDefaultValueType": {
    type: "string",
  },
  "com.amazonaws.iam#tagTemplateKeyType": {
    type: "string",
  },
  "com.amazonaws.iam#tagTemplateValueType": {
    type: "string",
  },
  "com.amazonaws.iam#GetSAMLProviderRequest": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#GetSAMLProviderResponse": {
    type: "structure",
    members: {
      SAMLProviderUUID: {
        target: "com.amazonaws.iam#privateKeyIdType",
      },
      SAMLMetadataDocument: {
        target: "com.amazonaws.iam#SAMLMetadataDocumentType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ValidUntil: {
        target: "com.amazonaws.iam#dateType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      AssertionEncryptionMode: {
        target: "com.amazonaws.iam#assertionEncryptionModeType",
      },
      PrivateKeyList: {
        target: "com.amazonaws.iam#privateKeyList",
      },
    },
  },
  "com.amazonaws.iam#privateKeyIdType": {
    type: "string",
  },
  "com.amazonaws.iam#privateKeyList": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#SAMLPrivateKey",
    },
  },
  "com.amazonaws.iam#SAMLPrivateKey": {
    type: "structure",
    members: {
      KeyId: {
        target: "com.amazonaws.iam#privateKeyIdType",
      },
      Timestamp: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#GetSSHPublicKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SSHPublicKeyId: {
        target: "com.amazonaws.iam#publicKeyIdType",
      },
      Encoding: {
        target: "com.amazonaws.iam#encodingType",
      },
    },
  },
  "com.amazonaws.iam#GetSSHPublicKeyResponse": {
    type: "structure",
    members: {
      SSHPublicKey: {
        target: "com.amazonaws.iam#SSHPublicKey",
      },
    },
  },
  "com.amazonaws.iam#encodingType": {
    type: "string",
  },
  "com.amazonaws.iam#SSHPublicKey": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SSHPublicKeyId: {
        target: "com.amazonaws.iam#publicKeyIdType",
      },
      Fingerprint: {
        target: "com.amazonaws.iam#publicKeyFingerprintType",
      },
      SSHPublicKeyBody: {
        target: "com.amazonaws.iam#publicKeyMaterialType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
      UploadDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#publicKeyFingerprintType": {
    type: "string",
  },
  "com.amazonaws.iam#publicKeyMaterialType": {
    type: "string",
  },
  "com.amazonaws.iam#GetServerCertificateRequest": {
    type: "structure",
    members: {
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
    },
  },
  "com.amazonaws.iam#GetServerCertificateResponse": {
    type: "structure",
    members: {
      ServerCertificate: {
        target: "com.amazonaws.iam#ServerCertificate",
      },
    },
  },
  "com.amazonaws.iam#ServerCertificate": {
    type: "structure",
    members: {
      ServerCertificateMetadata: {
        target: "com.amazonaws.iam#ServerCertificateMetadata",
      },
      CertificateBody: {
        target: "com.amazonaws.iam#certificateBodyType",
      },
      CertificateChain: {
        target: "com.amazonaws.iam#certificateChainType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#ServerCertificateMetadata": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
      ServerCertificateId: {
        target: "com.amazonaws.iam#idType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      UploadDate: {
        target: "com.amazonaws.iam#dateType",
      },
      Expiration: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#certificateBodyType": {
    type: "string",
  },
  "com.amazonaws.iam#certificateChainType": {
    type: "string",
  },
  "com.amazonaws.iam#GetServiceLastAccessedDetailsRequest": {
    type: "structure",
    members: {
      JobId: {
        target: "com.amazonaws.iam#jobIDType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
    },
  },
  "com.amazonaws.iam#GetServiceLastAccessedDetailsResponse": {
    type: "structure",
    members: {
      JobStatus: {
        target: "com.amazonaws.iam#jobStatusType",
      },
      JobType: {
        target: "com.amazonaws.iam#AccessAdvisorUsageGranularityType",
      },
      JobCreationDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ServicesLastAccessed: {
        target: "com.amazonaws.iam#ServicesLastAccessed",
      },
      JobCompletionDate: {
        target: "com.amazonaws.iam#dateType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
      Error: {
        target: "com.amazonaws.iam#ErrorDetails",
      },
    },
  },
  "com.amazonaws.iam#ServicesLastAccessed": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ServiceLastAccessed",
    },
  },
  "com.amazonaws.iam#ServiceLastAccessed": {
    type: "structure",
    members: {
      ServiceName: {
        target: "com.amazonaws.iam#serviceNameType",
      },
      LastAuthenticated: {
        target: "com.amazonaws.iam#dateType",
      },
      ServiceNamespace: {
        target: "com.amazonaws.iam#serviceNamespaceType",
      },
      LastAuthenticatedEntity: {
        target: "com.amazonaws.iam#arnType",
      },
      LastAuthenticatedRegion: {
        target: "com.amazonaws.iam#stringType",
      },
      TotalAuthenticatedEntities: {
        target: "com.amazonaws.iam#integerType",
      },
      TrackedActionsLastAccessed: {
        target: "com.amazonaws.iam#TrackedActionsLastAccessed",
      },
    },
  },
  "com.amazonaws.iam#TrackedActionsLastAccessed": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#TrackedActionLastAccessed",
    },
  },
  "com.amazonaws.iam#TrackedActionLastAccessed": {
    type: "structure",
    members: {
      ActionName: {
        target: "com.amazonaws.iam#stringType",
      },
      LastAccessedEntity: {
        target: "com.amazonaws.iam#arnType",
      },
      LastAccessedTime: {
        target: "com.amazonaws.iam#dateType",
      },
      LastAccessedRegion: {
        target: "com.amazonaws.iam#stringType",
      },
    },
  },
  "com.amazonaws.iam#GetServiceLastAccessedDetailsWithEntitiesRequest": {
    type: "structure",
    members: {
      JobId: {
        target: "com.amazonaws.iam#jobIDType",
      },
      ServiceNamespace: {
        target: "com.amazonaws.iam#serviceNamespaceType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
    },
  },
  "com.amazonaws.iam#GetServiceLastAccessedDetailsWithEntitiesResponse": {
    type: "structure",
    members: {
      JobStatus: {
        target: "com.amazonaws.iam#jobStatusType",
      },
      JobCreationDate: {
        target: "com.amazonaws.iam#dateType",
      },
      JobCompletionDate: {
        target: "com.amazonaws.iam#dateType",
      },
      EntityDetailsList: {
        target: "com.amazonaws.iam#entityDetailsListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
      Error: {
        target: "com.amazonaws.iam#ErrorDetails",
      },
    },
  },
  "com.amazonaws.iam#entityDetailsListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#EntityDetails",
    },
  },
  "com.amazonaws.iam#EntityDetails": {
    type: "structure",
    members: {
      EntityInfo: {
        target: "com.amazonaws.iam#EntityInfo",
      },
      LastAuthenticated: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#EntityInfo": {
    type: "structure",
    members: {
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      Name: {
        target: "com.amazonaws.iam#userNameType",
      },
      Type: {
        target: "com.amazonaws.iam#policyOwnerEntityType",
      },
      Id: {
        target: "com.amazonaws.iam#idType",
      },
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
    },
  },
  "com.amazonaws.iam#policyOwnerEntityType": {
    type: "string",
  },
  "com.amazonaws.iam#GetServiceLinkedRoleDeletionStatusRequest": {
    type: "structure",
    members: {
      DeletionTaskId: {
        target: "com.amazonaws.iam#DeletionTaskIdType",
      },
    },
  },
  "com.amazonaws.iam#GetServiceLinkedRoleDeletionStatusResponse": {
    type: "structure",
    members: {
      Status: {
        target: "com.amazonaws.iam#DeletionTaskStatusType",
      },
      Reason: {
        target: "com.amazonaws.iam#DeletionTaskFailureReasonType",
      },
    },
  },
  "com.amazonaws.iam#DeletionTaskStatusType": {
    type: "string",
  },
  "com.amazonaws.iam#DeletionTaskFailureReasonType": {
    type: "structure",
    members: {
      Reason: {
        target: "com.amazonaws.iam#ReasonType",
      },
      RoleUsageList: {
        target: "com.amazonaws.iam#RoleUsageListType",
      },
    },
  },
  "com.amazonaws.iam#ReasonType": {
    type: "string",
  },
  "com.amazonaws.iam#RoleUsageListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#RoleUsageType",
    },
  },
  "com.amazonaws.iam#RoleUsageType": {
    type: "structure",
    members: {
      Region: {
        target: "com.amazonaws.iam#RegionNameType",
      },
      Resources: {
        target: "com.amazonaws.iam#ArnListType",
      },
    },
  },
  "com.amazonaws.iam#RegionNameType": {
    type: "string",
  },
  "com.amazonaws.iam#ArnListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#arnType",
    },
  },
  "com.amazonaws.iam#GetUserRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
    },
  },
  "com.amazonaws.iam#GetUserResponse": {
    type: "structure",
    members: {
      User: {
        target: "com.amazonaws.iam#User",
      },
    },
  },
  "com.amazonaws.iam#GetUserPolicyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
    },
  },
  "com.amazonaws.iam#GetUserPolicyResponse": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#ListAccessKeysRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListAccessKeysResponse": {
    type: "structure",
    members: {
      AccessKeyMetadata: {
        target: "com.amazonaws.iam#accessKeyMetadataListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#accessKeyMetadataListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#AccessKeyMetadata",
    },
  },
  "com.amazonaws.iam#AccessKeyMetadata": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      AccessKeyId: {
        target: "com.amazonaws.iam#accessKeyIdType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#ListAccountAliasesRequest": {
    type: "structure",
    members: {
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListAccountAliasesResponse": {
    type: "structure",
    members: {
      AccountAliases: {
        target: "com.amazonaws.iam#accountAliasListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#accountAliasListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#accountAliasType",
    },
  },
  "com.amazonaws.iam#ListAttachedGroupPoliciesRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PathPrefix: {
        target: "com.amazonaws.iam#policyPathType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListAttachedGroupPoliciesResponse": {
    type: "structure",
    members: {
      AttachedPolicies: {
        target: "com.amazonaws.iam#attachedPoliciesListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListAttachedRolePoliciesRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PathPrefix: {
        target: "com.amazonaws.iam#policyPathType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListAttachedRolePoliciesResponse": {
    type: "structure",
    members: {
      AttachedPolicies: {
        target: "com.amazonaws.iam#attachedPoliciesListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListAttachedUserPoliciesRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      PathPrefix: {
        target: "com.amazonaws.iam#policyPathType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListAttachedUserPoliciesResponse": {
    type: "structure",
    members: {
      AttachedPolicies: {
        target: "com.amazonaws.iam#attachedPoliciesListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListDelegationRequestsRequest": {
    type: "structure",
    members: {
      OwnerId: {
        target: "com.amazonaws.iam#ownerIdType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListDelegationRequestsResponse": {
    type: "structure",
    members: {
      DelegationRequests: {
        target: "com.amazonaws.iam#delegationRequestsListType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      isTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#delegationRequestsListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#DelegationRequest",
    },
  },
  "com.amazonaws.iam#ListEntitiesForPolicyRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      EntityFilter: {
        target: "com.amazonaws.iam#EntityType",
      },
      PathPrefix: {
        target: "com.amazonaws.iam#pathType",
      },
      PolicyUsageFilter: {
        target: "com.amazonaws.iam#PolicyUsageType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListEntitiesForPolicyResponse": {
    type: "structure",
    members: {
      PolicyGroups: {
        target: "com.amazonaws.iam#PolicyGroupListType",
      },
      PolicyUsers: {
        target: "com.amazonaws.iam#PolicyUserListType",
      },
      PolicyRoles: {
        target: "com.amazonaws.iam#PolicyRoleListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#PolicyUsageType": {
    type: "string",
  },
  "com.amazonaws.iam#PolicyGroupListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyGroup",
    },
  },
  "com.amazonaws.iam#PolicyUserListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyUser",
    },
  },
  "com.amazonaws.iam#PolicyRoleListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyRole",
    },
  },
  "com.amazonaws.iam#PolicyGroup": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      GroupId: {
        target: "com.amazonaws.iam#idType",
      },
    },
  },
  "com.amazonaws.iam#PolicyUser": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      UserId: {
        target: "com.amazonaws.iam#idType",
      },
    },
  },
  "com.amazonaws.iam#PolicyRole": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      RoleId: {
        target: "com.amazonaws.iam#idType",
      },
    },
  },
  "com.amazonaws.iam#ListGroupPoliciesRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListGroupPoliciesResponse": {
    type: "structure",
    members: {
      PolicyNames: {
        target: "com.amazonaws.iam#policyNameListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#policyNameListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#policyNameType",
    },
  },
  "com.amazonaws.iam#ListGroupsRequest": {
    type: "structure",
    members: {
      PathPrefix: {
        target: "com.amazonaws.iam#pathPrefixType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListGroupsResponse": {
    type: "structure",
    members: {
      Groups: {
        target: "com.amazonaws.iam#groupListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#pathPrefixType": {
    type: "string",
  },
  "com.amazonaws.iam#groupListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#Group",
    },
  },
  "com.amazonaws.iam#ListGroupsForUserRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListGroupsForUserResponse": {
    type: "structure",
    members: {
      Groups: {
        target: "com.amazonaws.iam#groupListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListInstanceProfileTagsRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListInstanceProfileTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListInstanceProfilesRequest": {
    type: "structure",
    members: {
      PathPrefix: {
        target: "com.amazonaws.iam#pathPrefixType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListInstanceProfilesResponse": {
    type: "structure",
    members: {
      InstanceProfiles: {
        target: "com.amazonaws.iam#instanceProfileListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListInstanceProfilesForRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListInstanceProfilesForRoleResponse": {
    type: "structure",
    members: {
      InstanceProfiles: {
        target: "com.amazonaws.iam#instanceProfileListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListMFADeviceTagsRequest": {
    type: "structure",
    members: {
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListMFADeviceTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListMFADevicesRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListMFADevicesResponse": {
    type: "structure",
    members: {
      MFADevices: {
        target: "com.amazonaws.iam#mfaDeviceListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#mfaDeviceListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#MFADevice",
    },
  },
  "com.amazonaws.iam#MFADevice": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      EnableDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#ListOpenIDConnectProviderTagsRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListOpenIDConnectProviderTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListOpenIDConnectProvidersRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#ListOpenIDConnectProvidersResponse": {
    type: "structure",
    members: {
      OpenIDConnectProviderList: {
        target: "com.amazonaws.iam#OpenIDConnectProviderListType",
      },
    },
  },
  "com.amazonaws.iam#OpenIDConnectProviderListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#OpenIDConnectProviderListEntry",
    },
  },
  "com.amazonaws.iam#OpenIDConnectProviderListEntry": {
    type: "structure",
    members: {
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#ListOrganizationsFeaturesRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#ListOrganizationsFeaturesResponse": {
    type: "structure",
    members: {
      OrganizationId: {
        target: "com.amazonaws.iam#OrganizationIdType",
      },
      EnabledFeatures: {
        target: "com.amazonaws.iam#FeaturesListType",
      },
    },
  },
  "com.amazonaws.iam#ListPoliciesRequest": {
    type: "structure",
    members: {
      Scope: {
        target: "com.amazonaws.iam#policyScopeType",
      },
      OnlyAttached: {
        target: "com.amazonaws.iam#booleanType",
      },
      PathPrefix: {
        target: "com.amazonaws.iam#policyPathType",
      },
      PolicyUsageFilter: {
        target: "com.amazonaws.iam#PolicyUsageType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListPoliciesResponse": {
    type: "structure",
    members: {
      Policies: {
        target: "com.amazonaws.iam#policyListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#policyScopeType": {
    type: "string",
  },
  "com.amazonaws.iam#policyListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#Policy",
    },
  },
  "com.amazonaws.iam#ListPoliciesGrantingServiceAccessRequest": {
    type: "structure",
    members: {
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      ServiceNamespaces: {
        target: "com.amazonaws.iam#serviceNamespaceListType",
      },
    },
  },
  "com.amazonaws.iam#ListPoliciesGrantingServiceAccessResponse": {
    type: "structure",
    members: {
      PoliciesGrantingServiceAccess: {
        target:
          "com.amazonaws.iam#listPolicyGrantingServiceAccessResponseListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#serviceNamespaceListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#serviceNamespaceType",
    },
  },
  "com.amazonaws.iam#listPolicyGrantingServiceAccessResponseListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ListPoliciesGrantingServiceAccessEntry",
    },
  },
  "com.amazonaws.iam#ListPoliciesGrantingServiceAccessEntry": {
    type: "structure",
    members: {
      ServiceNamespace: {
        target: "com.amazonaws.iam#serviceNamespaceType",
      },
      Policies: {
        target: "com.amazonaws.iam#policyGrantingServiceAccessListType",
      },
    },
  },
  "com.amazonaws.iam#policyGrantingServiceAccessListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyGrantingServiceAccess",
    },
  },
  "com.amazonaws.iam#PolicyGrantingServiceAccess": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyType: {
        target: "com.amazonaws.iam#policyType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      EntityType: {
        target: "com.amazonaws.iam#policyOwnerEntityType",
      },
      EntityName: {
        target: "com.amazonaws.iam#entityNameType",
      },
    },
  },
  "com.amazonaws.iam#policyType": {
    type: "string",
  },
  "com.amazonaws.iam#entityNameType": {
    type: "string",
  },
  "com.amazonaws.iam#ListPolicyTagsRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListPolicyTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListPolicyVersionsRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListPolicyVersionsResponse": {
    type: "structure",
    members: {
      Versions: {
        target: "com.amazonaws.iam#policyDocumentVersionListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListRolePoliciesRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListRolePoliciesResponse": {
    type: "structure",
    members: {
      PolicyNames: {
        target: "com.amazonaws.iam#policyNameListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListRoleTagsRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListRoleTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListRolesRequest": {
    type: "structure",
    members: {
      PathPrefix: {
        target: "com.amazonaws.iam#pathPrefixType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListRolesResponse": {
    type: "structure",
    members: {
      Roles: {
        target: "com.amazonaws.iam#roleListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListSAMLProviderTagsRequest": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListSAMLProviderTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListSAMLProvidersRequest": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#ListSAMLProvidersResponse": {
    type: "structure",
    members: {
      SAMLProviderList: {
        target: "com.amazonaws.iam#SAMLProviderListType",
      },
    },
  },
  "com.amazonaws.iam#SAMLProviderListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#SAMLProviderListEntry",
    },
  },
  "com.amazonaws.iam#SAMLProviderListEntry": {
    type: "structure",
    members: {
      Arn: {
        target: "com.amazonaws.iam#arnType",
      },
      ValidUntil: {
        target: "com.amazonaws.iam#dateType",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#ListSSHPublicKeysRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListSSHPublicKeysResponse": {
    type: "structure",
    members: {
      SSHPublicKeys: {
        target: "com.amazonaws.iam#SSHPublicKeyListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#SSHPublicKeyListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#SSHPublicKeyMetadata",
    },
  },
  "com.amazonaws.iam#SSHPublicKeyMetadata": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SSHPublicKeyId: {
        target: "com.amazonaws.iam#publicKeyIdType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
      UploadDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#ListServerCertificateTagsRequest": {
    type: "structure",
    members: {
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListServerCertificateTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListServerCertificatesRequest": {
    type: "structure",
    members: {
      PathPrefix: {
        target: "com.amazonaws.iam#pathPrefixType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListServerCertificatesResponse": {
    type: "structure",
    members: {
      ServerCertificateMetadataList: {
        target: "com.amazonaws.iam#serverCertificateMetadataListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#serverCertificateMetadataListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ServerCertificateMetadata",
    },
  },
  "com.amazonaws.iam#ListServiceSpecificCredentialsRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      ServiceName: {
        target: "com.amazonaws.iam#serviceName",
      },
      AllUsers: {
        target: "com.amazonaws.iam#allUsers",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListServiceSpecificCredentialsResponse": {
    type: "structure",
    members: {
      ServiceSpecificCredentials: {
        target: "com.amazonaws.iam#ServiceSpecificCredentialsListType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#allUsers": {
    type: "boolean",
  },
  "com.amazonaws.iam#ServiceSpecificCredentialsListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ServiceSpecificCredentialMetadata",
    },
  },
  "com.amazonaws.iam#ServiceSpecificCredentialMetadata": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
      ServiceUserName: {
        target: "com.amazonaws.iam#serviceUserName",
      },
      ServiceCredentialAlias: {
        target: "com.amazonaws.iam#serviceCredentialAlias",
      },
      CreateDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ExpirationDate: {
        target: "com.amazonaws.iam#dateType",
      },
      ServiceSpecificCredentialId: {
        target: "com.amazonaws.iam#serviceSpecificCredentialId",
      },
      ServiceName: {
        target: "com.amazonaws.iam#serviceName",
      },
    },
  },
  "com.amazonaws.iam#ListSigningCertificatesRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListSigningCertificatesResponse": {
    type: "structure",
    members: {
      Certificates: {
        target: "com.amazonaws.iam#certificateListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#certificateListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#SigningCertificate",
    },
  },
  "com.amazonaws.iam#SigningCertificate": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      CertificateId: {
        target: "com.amazonaws.iam#certificateIdType",
      },
      CertificateBody: {
        target: "com.amazonaws.iam#certificateBodyType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
      UploadDate: {
        target: "com.amazonaws.iam#dateType",
      },
    },
  },
  "com.amazonaws.iam#ListUserPoliciesRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListUserPoliciesResponse": {
    type: "structure",
    members: {
      PolicyNames: {
        target: "com.amazonaws.iam#policyNameListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListUserTagsRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListUserTagsResponse": {
    type: "structure",
    members: {
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListUsersRequest": {
    type: "structure",
    members: {
      PathPrefix: {
        target: "com.amazonaws.iam#pathPrefixType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListUsersResponse": {
    type: "structure",
    members: {
      Users: {
        target: "com.amazonaws.iam#userListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#ListVirtualMFADevicesRequest": {
    type: "structure",
    members: {
      AssignmentStatus: {
        target: "com.amazonaws.iam#assignmentStatusType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
    },
  },
  "com.amazonaws.iam#ListVirtualMFADevicesResponse": {
    type: "structure",
    members: {
      VirtualMFADevices: {
        target: "com.amazonaws.iam#virtualMFADeviceListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#assignmentStatusType": {
    type: "string",
  },
  "com.amazonaws.iam#virtualMFADeviceListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#VirtualMFADevice",
    },
  },
  "com.amazonaws.iam#PutAccountPropertiesRequest": {
    type: "structure",
    members: {
      Properties: {
        target: "com.amazonaws.iam#accountPropertiesMapType",
      },
    },
  },
  "com.amazonaws.iam#PutAccountPropertiesResponse": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#PutGroupPolicyRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#PutRolePermissionsBoundaryRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#PutRolePolicyRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#PutUserPermissionsBoundaryRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      PermissionsBoundary: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#PutUserPolicyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#RejectDelegationRequestRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
      Notes: {
        target: "com.amazonaws.iam#notesType",
      },
    },
  },
  "com.amazonaws.iam#RemoveClientIDFromOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      ClientID: {
        target: "com.amazonaws.iam#clientIDType",
      },
    },
  },
  "com.amazonaws.iam#RemoveRoleFromInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
    },
  },
  "com.amazonaws.iam#RemoveUserFromGroupRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
    },
  },
  "com.amazonaws.iam#ResetServiceSpecificCredentialRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      ServiceSpecificCredentialId: {
        target: "com.amazonaws.iam#serviceSpecificCredentialId",
      },
    },
  },
  "com.amazonaws.iam#ResetServiceSpecificCredentialResponse": {
    type: "structure",
    members: {
      ServiceSpecificCredential: {
        target: "com.amazonaws.iam#ServiceSpecificCredential",
      },
    },
  },
  "com.amazonaws.iam#ResyncMFADeviceRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      AuthenticationCode1: {
        target: "com.amazonaws.iam#authenticationCodeType",
      },
      AuthenticationCode2: {
        target: "com.amazonaws.iam#authenticationCodeType",
      },
    },
  },
  "com.amazonaws.iam#SendDelegationTokenRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
    },
  },
  "com.amazonaws.iam#SetDefaultPolicyVersionRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      VersionId: {
        target: "com.amazonaws.iam#policyVersionIdType",
      },
    },
  },
  "com.amazonaws.iam#SetSecurityTokenServicePreferencesRequest": {
    type: "structure",
    members: {
      GlobalEndpointTokenVersion: {
        target: "com.amazonaws.iam#globalEndpointTokenVersion",
      },
    },
  },
  "com.amazonaws.iam#globalEndpointTokenVersion": {
    type: "string",
  },
  "com.amazonaws.iam#SimulateCustomPolicyRequest": {
    type: "structure",
    members: {
      PolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
      PermissionsBoundaryPolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
      OrderedOrganizationPolicyInputList: {
        target: "com.amazonaws.iam#OrganizationPolicyListType",
      },
      ActionNames: {
        target: "com.amazonaws.iam#ActionNameListType",
      },
      ResourceArns: {
        target: "com.amazonaws.iam#ResourceNameListType",
      },
      ResourcePolicy: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      ResourceOwner: {
        target: "com.amazonaws.iam#ResourceNameType",
      },
      CallerArn: {
        target: "com.amazonaws.iam#ResourceNameType",
      },
      ContextEntries: {
        target: "com.amazonaws.iam#ContextEntryListType",
      },
      ResourceHandlingOption: {
        target: "com.amazonaws.iam#ResourceHandlingOptionType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
    },
  },
  "com.amazonaws.iam#SimulatePolicyResponse": {
    type: "structure",
    members: {
      EvaluationResults: {
        target: "com.amazonaws.iam#EvaluationResultsListType",
      },
      IsTruncated: {
        target: "com.amazonaws.iam#booleanType",
      },
      Marker: {
        target: "com.amazonaws.iam#responseMarkerType",
      },
    },
  },
  "com.amazonaws.iam#OrganizationPolicyListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#OrderedOrganizationPolicyType",
    },
  },
  "com.amazonaws.iam#ActionNameListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ActionNameType",
    },
  },
  "com.amazonaws.iam#ResourceNameListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ResourceNameType",
    },
  },
  "com.amazonaws.iam#ResourceNameType": {
    type: "string",
  },
  "com.amazonaws.iam#ContextEntryListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ContextEntry",
    },
  },
  "com.amazonaws.iam#ResourceHandlingOptionType": {
    type: "string",
  },
  "com.amazonaws.iam#EvaluationResultsListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#EvaluationResult",
    },
  },
  "com.amazonaws.iam#OrderedOrganizationPolicyType": {
    type: "structure",
    members: {
      ServiceControlPolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
    },
  },
  "com.amazonaws.iam#ActionNameType": {
    type: "string",
  },
  "com.amazonaws.iam#ContextEntry": {
    type: "structure",
    members: {
      ContextKeyName: {
        target: "com.amazonaws.iam#ContextKeyNameType",
      },
      ContextKeyValues: {
        target: "com.amazonaws.iam#ContextKeyValueListType",
      },
      ContextKeyType: {
        target: "com.amazonaws.iam#ContextKeyTypeEnum",
      },
    },
  },
  "com.amazonaws.iam#EvaluationResult": {
    type: "structure",
    members: {
      EvalActionName: {
        target: "com.amazonaws.iam#ActionNameType",
      },
      EvalResourceName: {
        target: "com.amazonaws.iam#ResourceNameType",
      },
      EvalDecision: {
        target: "com.amazonaws.iam#PolicyEvaluationDecisionType",
      },
      MatchedStatements: {
        target: "com.amazonaws.iam#StatementListType",
      },
      MissingContextValues: {
        target: "com.amazonaws.iam#ContextKeyNamesResultListType",
      },
      OrganizationsDecisionDetail: {
        target: "com.amazonaws.iam#OrganizationsDecisionDetail",
      },
      PermissionsBoundaryDecisionDetail: {
        target: "com.amazonaws.iam#PermissionsBoundaryDecisionDetail",
      },
      EvalDecisionDetails: {
        target: "com.amazonaws.iam#EvalDecisionDetailsType",
      },
      ResourceSpecificResults: {
        target: "com.amazonaws.iam#ResourceSpecificResultListType",
      },
    },
  },
  "com.amazonaws.iam#ContextKeyValueListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ContextKeyValueType",
    },
  },
  "com.amazonaws.iam#ContextKeyTypeEnum": {
    type: "string",
  },
  "com.amazonaws.iam#PolicyEvaluationDecisionType": {
    type: "string",
  },
  "com.amazonaws.iam#StatementListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#Statement",
    },
  },
  "com.amazonaws.iam#OrganizationsDecisionDetail": {
    type: "structure",
    members: {
      AllowedByOrganizations: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#PermissionsBoundaryDecisionDetail": {
    type: "structure",
    members: {
      AllowedByPermissionsBoundary: {
        target: "com.amazonaws.iam#booleanType",
      },
    },
  },
  "com.amazonaws.iam#EvalDecisionDetailsType": {
    type: "map",
    key: {
      target: "com.amazonaws.iam#EvalDecisionSourceType",
    },
    value: {
      target: "com.amazonaws.iam#PolicyEvaluationDecisionType",
    },
  },
  "com.amazonaws.iam#ResourceSpecificResultListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#ResourceSpecificResult",
    },
  },
  "com.amazonaws.iam#ContextKeyValueType": {
    type: "string",
  },
  "com.amazonaws.iam#Statement": {
    type: "structure",
    members: {
      SourcePolicyId: {
        target: "com.amazonaws.iam#PolicyIdentifierType",
      },
      SourcePolicyType: {
        target: "com.amazonaws.iam#PolicySourceType",
      },
      StartPosition: {
        target: "com.amazonaws.iam#Position",
      },
      EndPosition: {
        target: "com.amazonaws.iam#Position",
      },
    },
  },
  "com.amazonaws.iam#EvalDecisionSourceType": {
    type: "string",
  },
  "com.amazonaws.iam#ResourceSpecificResult": {
    type: "structure",
    members: {
      EvalResourceName: {
        target: "com.amazonaws.iam#ResourceNameType",
      },
      EvalResourceDecision: {
        target: "com.amazonaws.iam#PolicyEvaluationDecisionType",
      },
      MatchedStatements: {
        target: "com.amazonaws.iam#StatementListType",
      },
      MissingContextValues: {
        target: "com.amazonaws.iam#ContextKeyNamesResultListType",
      },
      EvalDecisionDetails: {
        target: "com.amazonaws.iam#EvalDecisionDetailsType",
      },
      PermissionsBoundaryDecisionDetail: {
        target: "com.amazonaws.iam#PermissionsBoundaryDecisionDetail",
      },
    },
  },
  "com.amazonaws.iam#PolicyIdentifierType": {
    type: "string",
  },
  "com.amazonaws.iam#PolicySourceType": {
    type: "string",
  },
  "com.amazonaws.iam#Position": {
    type: "structure",
    members: {
      Line: {
        target: "com.amazonaws.iam#LineNumber",
      },
      Column: {
        target: "com.amazonaws.iam#ColumnNumber",
      },
    },
  },
  "com.amazonaws.iam#LineNumber": {
    type: "number",
  },
  "com.amazonaws.iam#ColumnNumber": {
    type: "number",
  },
  "com.amazonaws.iam#SimulatePrincipalPolicyRequest": {
    type: "structure",
    members: {
      PolicySourceArn: {
        target: "com.amazonaws.iam#arnType",
      },
      PolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
      PermissionsBoundaryPolicyInputList: {
        target: "com.amazonaws.iam#SimulationPolicyListType",
      },
      PolicyExclusionList: {
        target: "com.amazonaws.iam#PolicyExclusionsListType",
      },
      ActionNames: {
        target: "com.amazonaws.iam#ActionNameListType",
      },
      ResourceArns: {
        target: "com.amazonaws.iam#ResourceNameListType",
      },
      ResourcePolicy: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
      ResourceOwner: {
        target: "com.amazonaws.iam#ResourceNameType",
      },
      CallerArn: {
        target: "com.amazonaws.iam#ResourceNameType",
      },
      ContextEntries: {
        target: "com.amazonaws.iam#ContextEntryListType",
      },
      ResourceHandlingOption: {
        target: "com.amazonaws.iam#ResourceHandlingOptionType",
      },
      MaxItems: {
        target: "com.amazonaws.iam#maxItemsType",
      },
      Marker: {
        target: "com.amazonaws.iam#markerType",
      },
    },
  },
  "com.amazonaws.iam#PolicyExclusionsListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#PolicyIdentifier",
    },
  },
  "com.amazonaws.iam#PolicyIdentifier": {
    type: "structure",
    members: {
      PolicyType: {
        target: "com.amazonaws.iam#PolicyIdentifierPolicyType",
      },
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      InlinePolicyIdentifier: {
        target: "com.amazonaws.iam#InlinePolicyIdentifierType",
      },
    },
  },
  "com.amazonaws.iam#PolicyIdentifierPolicyType": {
    type: "string",
  },
  "com.amazonaws.iam#InlinePolicyIdentifierType": {
    type: "structure",
    members: {
      PolicyName: {
        target: "com.amazonaws.iam#policyNameType",
      },
      AttachmentType: {
        target: "com.amazonaws.iam#AttachmentType",
      },
      AttachmentName: {
        target: "com.amazonaws.iam#AttachmentName",
      },
    },
  },
  "com.amazonaws.iam#AttachmentType": {
    type: "string",
  },
  "com.amazonaws.iam#AttachmentName": {
    type: "string",
  },
  "com.amazonaws.iam#TagInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagMFADeviceRequest": {
    type: "structure",
    members: {
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagPolicyRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagSAMLProviderRequest": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagServerCertificateRequest": {
    type: "structure",
    members: {
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#TagUserRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#UntagInstanceProfileRequest": {
    type: "structure",
    members: {
      InstanceProfileName: {
        target: "com.amazonaws.iam#instanceProfileNameType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#tagKeyListType": {
    type: "list",
    member: {
      target: "com.amazonaws.iam#tagKeyType",
    },
  },
  "com.amazonaws.iam#UntagMFADeviceRequest": {
    type: "structure",
    members: {
      SerialNumber: {
        target: "com.amazonaws.iam#serialNumberType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UntagOpenIDConnectProviderRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UntagPolicyRequest": {
    type: "structure",
    members: {
      PolicyArn: {
        target: "com.amazonaws.iam#arnType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UntagRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UntagSAMLProviderRequest": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UntagServerCertificateRequest": {
    type: "structure",
    members: {
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UntagUserRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      TagKeys: {
        target: "com.amazonaws.iam#tagKeyListType",
      },
    },
  },
  "com.amazonaws.iam#UpdateAccessKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      AccessKeyId: {
        target: "com.amazonaws.iam#accessKeyIdType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
    },
  },
  "com.amazonaws.iam#UpdateAccountPasswordPolicyRequest": {
    type: "structure",
    members: {
      MinimumPasswordLength: {
        target: "com.amazonaws.iam#minimumPasswordLengthType",
      },
      RequireSymbols: {
        target: "com.amazonaws.iam#booleanType",
      },
      RequireNumbers: {
        target: "com.amazonaws.iam#booleanType",
      },
      RequireUppercaseCharacters: {
        target: "com.amazonaws.iam#booleanType",
      },
      RequireLowercaseCharacters: {
        target: "com.amazonaws.iam#booleanType",
      },
      AllowUsersToChangePassword: {
        target: "com.amazonaws.iam#booleanType",
      },
      MaxPasswordAge: {
        target: "com.amazonaws.iam#maxPasswordAgeType",
      },
      PasswordReusePrevention: {
        target: "com.amazonaws.iam#passwordReusePreventionType",
      },
      HardExpiry: {
        target: "com.amazonaws.iam#booleanObjectType",
      },
    },
  },
  "com.amazonaws.iam#UpdateAssumeRolePolicyRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      PolicyDocument: {
        target: "com.amazonaws.iam#policyDocumentType",
      },
    },
  },
  "com.amazonaws.iam#UpdateDelegationRequestRequest": {
    type: "structure",
    members: {
      DelegationRequestId: {
        target: "com.amazonaws.iam#delegationRequestIdType",
      },
      Notes: {
        target: "com.amazonaws.iam#notesType",
      },
    },
  },
  "com.amazonaws.iam#UpdateGroupRequest": {
    type: "structure",
    members: {
      GroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
      NewPath: {
        target: "com.amazonaws.iam#pathType",
      },
      NewGroupName: {
        target: "com.amazonaws.iam#groupNameType",
      },
    },
  },
  "com.amazonaws.iam#UpdateLoginProfileRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      Password: {
        target: "com.amazonaws.iam#passwordType",
      },
      PasswordResetRequired: {
        target: "com.amazonaws.iam#booleanObjectType",
      },
    },
  },
  "com.amazonaws.iam#UpdateOpenIDConnectProviderThumbprintRequest": {
    type: "structure",
    members: {
      OpenIDConnectProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      ThumbprintList: {
        target: "com.amazonaws.iam#thumbprintListType",
      },
    },
  },
  "com.amazonaws.iam#UpdateRoleRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      Description: {
        target: "com.amazonaws.iam#roleDescriptionType",
      },
      MaxSessionDuration: {
        target: "com.amazonaws.iam#roleMaxSessionDurationType",
      },
    },
  },
  "com.amazonaws.iam#UpdateRoleResponse": {
    type: "structure",
    members: {},
  },
  "com.amazonaws.iam#UpdateRoleDescriptionRequest": {
    type: "structure",
    members: {
      RoleName: {
        target: "com.amazonaws.iam#roleNameType",
      },
      Description: {
        target: "com.amazonaws.iam#roleDescriptionType",
      },
    },
  },
  "com.amazonaws.iam#UpdateRoleDescriptionResponse": {
    type: "structure",
    members: {
      Role: {
        target: "com.amazonaws.iam#Role",
      },
    },
  },
  "com.amazonaws.iam#UpdateSAMLProviderRequest": {
    type: "structure",
    members: {
      SAMLMetadataDocument: {
        target: "com.amazonaws.iam#SAMLMetadataDocumentType",
      },
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
      AssertionEncryptionMode: {
        target: "com.amazonaws.iam#assertionEncryptionModeType",
      },
      AddPrivateKey: {
        target: "com.amazonaws.iam#privateKeyType",
      },
      RemovePrivateKey: {
        target: "com.amazonaws.iam#privateKeyIdType",
      },
    },
  },
  "com.amazonaws.iam#UpdateSAMLProviderResponse": {
    type: "structure",
    members: {
      SAMLProviderArn: {
        target: "com.amazonaws.iam#arnType",
      },
    },
  },
  "com.amazonaws.iam#UpdateSSHPublicKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SSHPublicKeyId: {
        target: "com.amazonaws.iam#publicKeyIdType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
    },
  },
  "com.amazonaws.iam#UpdateServerCertificateRequest": {
    type: "structure",
    members: {
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
      NewPath: {
        target: "com.amazonaws.iam#pathType",
      },
      NewServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
    },
  },
  "com.amazonaws.iam#UpdateServiceSpecificCredentialRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      ServiceSpecificCredentialId: {
        target: "com.amazonaws.iam#serviceSpecificCredentialId",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
    },
  },
  "com.amazonaws.iam#UpdateSigningCertificateRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      CertificateId: {
        target: "com.amazonaws.iam#certificateIdType",
      },
      Status: {
        target: "com.amazonaws.iam#statusType",
      },
    },
  },
  "com.amazonaws.iam#UpdateUserRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      NewPath: {
        target: "com.amazonaws.iam#pathType",
      },
      NewUserName: {
        target: "com.amazonaws.iam#userNameType",
      },
    },
  },
  "com.amazonaws.iam#UploadSSHPublicKeyRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#userNameType",
      },
      SSHPublicKeyBody: {
        target: "com.amazonaws.iam#publicKeyMaterialType",
      },
    },
  },
  "com.amazonaws.iam#UploadSSHPublicKeyResponse": {
    type: "structure",
    members: {
      SSHPublicKey: {
        target: "com.amazonaws.iam#SSHPublicKey",
      },
    },
  },
  "com.amazonaws.iam#UploadServerCertificateRequest": {
    type: "structure",
    members: {
      Path: {
        target: "com.amazonaws.iam#pathType",
      },
      ServerCertificateName: {
        target: "com.amazonaws.iam#serverCertificateNameType",
      },
      CertificateBody: {
        target: "com.amazonaws.iam#certificateBodyType",
      },
      PrivateKey: {
        target: "com.amazonaws.iam#privateKeyType",
      },
      CertificateChain: {
        target: "com.amazonaws.iam#certificateChainType",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#UploadServerCertificateResponse": {
    type: "structure",
    members: {
      ServerCertificateMetadata: {
        target: "com.amazonaws.iam#ServerCertificateMetadata",
      },
      Tags: {
        target: "com.amazonaws.iam#tagListType",
      },
    },
  },
  "com.amazonaws.iam#UploadSigningCertificateRequest": {
    type: "structure",
    members: {
      UserName: {
        target: "com.amazonaws.iam#existingUserNameType",
      },
      CertificateBody: {
        target: "com.amazonaws.iam#certificateBodyType",
      },
    },
  },
  "com.amazonaws.iam#UploadSigningCertificateResponse": {
    type: "structure",
    members: {
      Certificate: {
        target: "com.amazonaws.iam#SigningCertificate",
      },
    },
  },
};

export const iamErrors = {
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "ConcurrentModification",
    schema: ConcurrentModificationException,
  },
  NoSuchEntityException: {
    name: "NoSuchEntityException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    code: "NoSuchEntity",
    schema: NoSuchEntityException,
  },
  ServiceFailureException: {
    name: "ServiceFailureException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    code: "ServiceFailure",
    schema: ServiceFailureException,
  },
  EntityAlreadyExistsException: {
    name: "EntityAlreadyExistsException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "EntityAlreadyExists",
    schema: EntityAlreadyExistsException,
  },
  InvalidInputException: {
    name: "InvalidInputException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "InvalidInput",
    schema: InvalidInputException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "LimitExceeded",
    schema: LimitExceededException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "MalformedPolicyDocument",
    schema: MalformedPolicyDocumentException,
  },
  NameConflictException: {
    name: "NameConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "NameConflict",
    schema: NameConflictException,
  },
  RoleModifiedException: {
    name: "RoleModifiedException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "RoleModified",
    schema: RoleModifiedException,
  },
  RoleTemplateDisabledException: {
    name: "RoleTemplateDisabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "RoleTemplateDisabled",
    schema: RoleTemplateDisabledException,
  },
  UnmodifiableEntityException: {
    name: "UnmodifiableEntityException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "UnmodifiableEntity",
    schema: UnmodifiableEntityException,
  },
  PolicyNotAttachableException: {
    name: "PolicyNotAttachableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "PolicyNotAttachable",
    schema: PolicyNotAttachableException,
  },
  EntityTemporarilyUnmodifiableException: {
    name: "EntityTemporarilyUnmodifiableException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "EntityTemporarilyUnmodifiable",
    schema: EntityTemporarilyUnmodifiableException,
  },
  InvalidUserTypeException: {
    name: "InvalidUserTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "InvalidUserType",
    schema: InvalidUserTypeException,
  },
  PasswordPolicyViolationException: {
    name: "PasswordPolicyViolationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "PasswordPolicyViolation",
    schema: PasswordPolicyViolationException,
  },
  OpenIdIdpCommunicationErrorException: {
    name: "OpenIdIdpCommunicationErrorException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "OpenIdIdpCommunicationError",
    schema: OpenIdIdpCommunicationErrorException,
  },
  ServiceNotSupportedException: {
    name: "ServiceNotSupportedException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    code: "NotSupportedService",
    schema: ServiceNotSupportedException,
  },
  DeleteConflictException: {
    name: "DeleteConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "DeleteConflict",
    schema: DeleteConflictException,
  },
  AccountNotManagementOrDelegatedAdministratorException: {
    name: "AccountNotManagementOrDelegatedAdministratorException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountNotManagementOrDelegatedAdministratorException,
  },
  OrganizationNotFoundException: {
    name: "OrganizationNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationNotFoundException,
  },
  OrganizationNotInAllFeaturesModeException: {
    name: "OrganizationNotInAllFeaturesModeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationNotInAllFeaturesModeException,
  },
  ServiceAccessNotEnabledException: {
    name: "ServiceAccessNotEnabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceAccessNotEnabledException,
  },
  FeatureDisabledException: {
    name: "FeatureDisabledException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    code: "FeatureDisabled",
    schema: FeatureDisabledException,
  },
  InvalidAuthenticationCodeException: {
    name: "InvalidAuthenticationCodeException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    code: "InvalidAuthenticationCode",
    schema: InvalidAuthenticationCodeException,
  },
  CallerIsNotManagementAccountException: {
    name: "CallerIsNotManagementAccountException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CallerIsNotManagementAccountException,
  },
  FeatureEnabledException: {
    name: "FeatureEnabledException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "FeatureEnabled",
    schema: FeatureEnabledException,
  },
  ReportGenerationLimitExceededException: {
    name: "ReportGenerationLimitExceededException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "ReportGenerationLimitExceeded",
    schema: ReportGenerationLimitExceededException,
  },
  CredentialReportExpiredException: {
    name: "CredentialReportExpiredException",
    fault: "client",
    httpStatus: 410,
    retryable: null,
    code: "ReportExpired",
    schema: CredentialReportExpiredException,
  },
  CredentialReportNotPresentException: {
    name: "CredentialReportNotPresentException",
    fault: "client",
    httpStatus: 410,
    retryable: null,
    code: "ReportNotPresent",
    schema: CredentialReportNotPresentException,
  },
  CredentialReportNotReadyException: {
    name: "CredentialReportNotReadyException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    code: "ReportInProgress",
    schema: CredentialReportNotReadyException,
  },
  UnrecognizedPublicKeyEncodingException: {
    name: "UnrecognizedPublicKeyEncodingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "UnrecognizedPublicKeyEncoding",
    schema: UnrecognizedPublicKeyEncodingException,
  },
  PolicyEvaluationException: {
    name: "PolicyEvaluationException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    code: "PolicyEvaluation",
    schema: PolicyEvaluationException,
  },
  DuplicateSSHPublicKeyException: {
    name: "DuplicateSSHPublicKeyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "DuplicateSSHPublicKey",
    schema: DuplicateSSHPublicKeyException,
  },
  InvalidPublicKeyException: {
    name: "InvalidPublicKeyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "InvalidPublicKey",
    schema: InvalidPublicKeyException,
  },
  KeyPairMismatchException: {
    name: "KeyPairMismatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "KeyPairMismatch",
    schema: KeyPairMismatchException,
  },
  MalformedCertificateException: {
    name: "MalformedCertificateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "MalformedCertificate",
    schema: MalformedCertificateException,
  },
  DuplicateCertificateException: {
    name: "DuplicateCertificateException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    code: "DuplicateCertificate",
    schema: DuplicateCertificateException,
  },
  InvalidCertificateException: {
    name: "InvalidCertificateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    code: "InvalidCertificate",
    schema: InvalidCertificateException,
  },
};

export const acceptDelegationRequestErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const acquireRoleErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.MalformedPolicyDocumentException,
  iamErrors.NameConflictException,
  iamErrors.NoSuchEntityException,
  iamErrors.RoleModifiedException,
  iamErrors.RoleTemplateDisabledException,
  iamErrors.ServiceFailureException,
];

export const addClientIDToOpenIDConnectProviderErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const addRoleToInstanceProfileErrors = [
  iamErrors.EntityAlreadyExistsException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const addUserToGroupErrors = [
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const associateDelegationRequestErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.InvalidInputException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const attachGroupPolicyErrors = [
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.PolicyNotAttachableException,
  iamErrors.ServiceFailureException,
];

export const attachRolePolicyErrors = [
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.PolicyNotAttachableException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const changePasswordErrors = [
  iamErrors.EntityTemporarilyUnmodifiableException,
  iamErrors.InvalidUserTypeException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.PasswordPolicyViolationException,
  iamErrors.ServiceFailureException,
];

export const createAccountAliasErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.LimitExceededException,
  iamErrors.ServiceFailureException,
];

export const createDelegationRequestErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.ServiceFailureException,
];

export const createGroupErrors = [
  iamErrors.EntityAlreadyExistsException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const createLoginProfileErrors = [
  iamErrors.EntityAlreadyExistsException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.PasswordPolicyViolationException,
  iamErrors.ServiceFailureException,
];

export const createOpenIDConnectProviderErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.OpenIdIdpCommunicationErrorException,
  iamErrors.ServiceFailureException,
];

export const createPolicyErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.MalformedPolicyDocumentException,
  iamErrors.ServiceFailureException,
];

export const createPolicyVersionErrors = [
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.MalformedPolicyDocumentException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const createServiceLinkedRoleErrors = [
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const createServiceSpecificCredentialErrors = [
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceNotSupportedException,
];

export const createUserErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deactivateMFADeviceErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityTemporarilyUnmodifiableException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deleteAccountAliasErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deleteGroupErrors = [
  iamErrors.DeleteConflictException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deleteLoginProfileErrors = [
  iamErrors.EntityTemporarilyUnmodifiableException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deleteOpenIDConnectProviderErrors = [
  iamErrors.InvalidInputException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deletePolicyErrors = [
  iamErrors.DeleteConflictException,
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deleteRoleErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.DeleteConflictException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const deleteRolePermissionsBoundaryErrors = [
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const deleteRolePolicyErrors = [
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const deleteSSHPublicKeyErrors = [iamErrors.NoSuchEntityException];

export const deleteUserErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.DeleteConflictException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const deleteUserPermissionsBoundaryErrors = [
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const detachRolePolicyErrors = [
  iamErrors.InvalidInputException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const disableOrganizationsRootCredentialsManagementErrors = [
  iamErrors.AccountNotManagementOrDelegatedAdministratorException,
  iamErrors.OrganizationNotFoundException,
  iamErrors.OrganizationNotInAllFeaturesModeException,
  iamErrors.ServiceAccessNotEnabledException,
];

export const disableOutboundWebIdentityFederationErrors = [
  iamErrors.FeatureDisabledException,
];

export const enableMFADeviceErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.EntityTemporarilyUnmodifiableException,
  iamErrors.InvalidAuthenticationCodeException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const enableOrganizationsRootCredentialsManagementErrors = [
  iamErrors.AccountNotManagementOrDelegatedAdministratorException,
  iamErrors.CallerIsNotManagementAccountException,
  iamErrors.OrganizationNotFoundException,
  iamErrors.OrganizationNotInAllFeaturesModeException,
  iamErrors.ServiceAccessNotEnabledException,
];

export const enableOutboundWebIdentityFederationErrors = [
  iamErrors.FeatureEnabledException,
];

export const generateCredentialReportErrors = [
  iamErrors.LimitExceededException,
  iamErrors.ServiceFailureException,
];

export const generateOrganizationsAccessReportErrors = [
  iamErrors.ReportGenerationLimitExceededException,
];

export const generateServiceLastAccessedDetailsErrors = [
  iamErrors.InvalidInputException,
  iamErrors.NoSuchEntityException,
];

export const getAccessKeyLastUsedErrors = [];

export const getAccountAuthorizationDetailsErrors = [
  iamErrors.ServiceFailureException,
];

export const getAccountPropertiesErrors = [
  iamErrors.InvalidInputException,
  iamErrors.ServiceFailureException,
];

export const getContextKeysForCustomPolicyErrors = [
  iamErrors.InvalidInputException,
];

export const getCredentialReportErrors = [
  iamErrors.CredentialReportExpiredException,
  iamErrors.CredentialReportNotPresentException,
  iamErrors.CredentialReportNotReadyException,
  iamErrors.ServiceFailureException,
];

export const getSSHPublicKeyErrors = [
  iamErrors.NoSuchEntityException,
  iamErrors.UnrecognizedPublicKeyEncodingException,
];

export const listServiceSpecificCredentialsErrors = [
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceNotSupportedException,
];

export const putAccountPropertiesErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.InvalidInputException,
  iamErrors.ServiceFailureException,
];

export const putGroupPolicyErrors = [
  iamErrors.LimitExceededException,
  iamErrors.MalformedPolicyDocumentException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const putRolePermissionsBoundaryErrors = [
  iamErrors.InvalidInputException,
  iamErrors.NoSuchEntityException,
  iamErrors.PolicyNotAttachableException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const putRolePolicyErrors = [
  iamErrors.LimitExceededException,
  iamErrors.MalformedPolicyDocumentException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
  iamErrors.UnmodifiableEntityException,
];

export const putUserPermissionsBoundaryErrors = [
  iamErrors.InvalidInputException,
  iamErrors.NoSuchEntityException,
  iamErrors.PolicyNotAttachableException,
  iamErrors.ServiceFailureException,
];

export const resyncMFADeviceErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.InvalidAuthenticationCodeException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const simulateCustomPolicyErrors = [
  iamErrors.InvalidInputException,
  iamErrors.PolicyEvaluationException,
];

export const simulatePrincipalPolicyErrors = [
  iamErrors.InvalidInputException,
  iamErrors.NoSuchEntityException,
  iamErrors.PolicyEvaluationException,
];

export const updateLoginProfileErrors = [
  iamErrors.EntityTemporarilyUnmodifiableException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.PasswordPolicyViolationException,
  iamErrors.ServiceFailureException,
];

export const updateUserErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.EntityTemporarilyUnmodifiableException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const uploadSSHPublicKeyErrors = [
  iamErrors.DuplicateSSHPublicKeyException,
  iamErrors.InvalidPublicKeyException,
  iamErrors.LimitExceededException,
  iamErrors.NoSuchEntityException,
  iamErrors.UnrecognizedPublicKeyEncodingException,
];

export const uploadServerCertificateErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidInputException,
  iamErrors.KeyPairMismatchException,
  iamErrors.LimitExceededException,
  iamErrors.MalformedCertificateException,
  iamErrors.ServiceFailureException,
];

export const uploadSigningCertificateErrors = [
  iamErrors.ConcurrentModificationException,
  iamErrors.DuplicateCertificateException,
  iamErrors.EntityAlreadyExistsException,
  iamErrors.InvalidCertificateException,
  iamErrors.LimitExceededException,
  iamErrors.MalformedCertificateException,
  iamErrors.NoSuchEntityException,
  iamErrors.ServiceFailureException,
];

export const AcceptDelegationRequestOutput = Schema.Void;

export const acceptDelegationRequestOperation: AwsQueryOperation & {
  readonly input: typeof AcceptDelegationRequestRequest;
  readonly output: typeof AcceptDelegationRequestOutput;
} = {
  name: "AcceptDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AcceptDelegationRequestRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AcceptDelegationRequestRequest,
  output: AcceptDelegationRequestOutput,
  errors: acceptDelegationRequestErrors,
};

export const acquireRoleOperation: AwsQueryOperation & {
  readonly input: typeof AcquireRoleRequest;
  readonly output: typeof AcquireRoleResponse;
} = {
  name: "AcquireRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AcquireRoleRequest",
    output: "com.amazonaws.iam#AcquireRoleResponse",
    shapes: iamQueryShapes,
  },
  input: AcquireRoleRequest,
  output: AcquireRoleResponse,
  errors: acquireRoleErrors,
};

export const AddClientIDToOpenIDConnectProviderOutput = Schema.Void;

export const addClientIDToOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof AddClientIDToOpenIDConnectProviderRequest;
  readonly output: typeof AddClientIDToOpenIDConnectProviderOutput;
} = {
  name: "AddClientIDToOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AddClientIDToOpenIDConnectProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AddClientIDToOpenIDConnectProviderRequest,
  output: AddClientIDToOpenIDConnectProviderOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const AddRoleToInstanceProfileOutput = Schema.Void;

export const addRoleToInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof AddRoleToInstanceProfileRequest;
  readonly output: typeof AddRoleToInstanceProfileOutput;
} = {
  name: "AddRoleToInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AddRoleToInstanceProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AddRoleToInstanceProfileRequest,
  output: AddRoleToInstanceProfileOutput,
  errors: addRoleToInstanceProfileErrors,
};

export const AddUserToGroupOutput = Schema.Void;

export const addUserToGroupOperation: AwsQueryOperation & {
  readonly input: typeof AddUserToGroupRequest;
  readonly output: typeof AddUserToGroupOutput;
} = {
  name: "AddUserToGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AddUserToGroupRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AddUserToGroupRequest,
  output: AddUserToGroupOutput,
  errors: addUserToGroupErrors,
};

export const AssociateDelegationRequestOutput = Schema.Void;

export const associateDelegationRequestOperation: AwsQueryOperation & {
  readonly input: typeof AssociateDelegationRequestRequest;
  readonly output: typeof AssociateDelegationRequestOutput;
} = {
  name: "AssociateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AssociateDelegationRequestRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AssociateDelegationRequestRequest,
  output: AssociateDelegationRequestOutput,
  errors: associateDelegationRequestErrors,
};

export const AttachGroupPolicyOutput = Schema.Void;

export const attachGroupPolicyOperation: AwsQueryOperation & {
  readonly input: typeof AttachGroupPolicyRequest;
  readonly output: typeof AttachGroupPolicyOutput;
} = {
  name: "AttachGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AttachGroupPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AttachGroupPolicyRequest,
  output: AttachGroupPolicyOutput,
  errors: attachGroupPolicyErrors,
};

export const AttachRolePolicyOutput = Schema.Void;

export const attachRolePolicyOperation: AwsQueryOperation & {
  readonly input: typeof AttachRolePolicyRequest;
  readonly output: typeof AttachRolePolicyOutput;
} = {
  name: "AttachRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AttachRolePolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AttachRolePolicyRequest,
  output: AttachRolePolicyOutput,
  errors: attachRolePolicyErrors,
};

export const AttachUserPolicyOutput = Schema.Void;

export const attachUserPolicyOperation: AwsQueryOperation & {
  readonly input: typeof AttachUserPolicyRequest;
  readonly output: typeof AttachUserPolicyOutput;
} = {
  name: "AttachUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#AttachUserPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: AttachUserPolicyRequest,
  output: AttachUserPolicyOutput,
  errors: attachGroupPolicyErrors,
};

export const ChangePasswordOutput = Schema.Void;

export const changePasswordOperation: AwsQueryOperation & {
  readonly input: typeof ChangePasswordRequest;
  readonly output: typeof ChangePasswordOutput;
} = {
  name: "ChangePassword",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ChangePasswordRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: ChangePasswordRequest,
  output: ChangePasswordOutput,
  errors: changePasswordErrors,
};

export const createAccessKeyOperation: AwsQueryOperation & {
  readonly input: typeof CreateAccessKeyRequest;
  readonly output: typeof CreateAccessKeyResponse;
} = {
  name: "CreateAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateAccessKeyRequest",
    output: "com.amazonaws.iam#CreateAccessKeyResponse",
    shapes: iamQueryShapes,
  },
  input: CreateAccessKeyRequest,
  output: CreateAccessKeyResponse,
  errors: addUserToGroupErrors,
};

export const CreateAccountAliasOutput = Schema.Void;

export const createAccountAliasOperation: AwsQueryOperation & {
  readonly input: typeof CreateAccountAliasRequest;
  readonly output: typeof CreateAccountAliasOutput;
} = {
  name: "CreateAccountAlias",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateAccountAliasRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: CreateAccountAliasRequest,
  output: CreateAccountAliasOutput,
  errors: createAccountAliasErrors,
};

export const createDelegationRequestOperation: AwsQueryOperation & {
  readonly input: typeof CreateDelegationRequestRequest;
  readonly output: typeof CreateDelegationRequestResponse;
} = {
  name: "CreateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateDelegationRequestRequest",
    output: "com.amazonaws.iam#CreateDelegationRequestResponse",
    shapes: iamQueryShapes,
  },
  input: CreateDelegationRequestRequest,
  output: CreateDelegationRequestResponse,
  errors: createDelegationRequestErrors,
};

export const createGroupOperation: AwsQueryOperation & {
  readonly input: typeof CreateGroupRequest;
  readonly output: typeof CreateGroupResponse;
} = {
  name: "CreateGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateGroupRequest",
    output: "com.amazonaws.iam#CreateGroupResponse",
    shapes: iamQueryShapes,
  },
  input: CreateGroupRequest,
  output: CreateGroupResponse,
  errors: createGroupErrors,
};

export const createInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof CreateInstanceProfileRequest;
  readonly output: typeof CreateInstanceProfileResponse;
} = {
  name: "CreateInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateInstanceProfileRequest",
    output: "com.amazonaws.iam#CreateInstanceProfileResponse",
    shapes: iamQueryShapes,
  },
  input: CreateInstanceProfileRequest,
  output: CreateInstanceProfileResponse,
  errors: createDelegationRequestErrors,
};

export const createLoginProfileOperation: AwsQueryOperation & {
  readonly input: typeof CreateLoginProfileRequest;
  readonly output: typeof CreateLoginProfileResponse;
} = {
  name: "CreateLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateLoginProfileRequest",
    output: "com.amazonaws.iam#CreateLoginProfileResponse",
    shapes: iamQueryShapes,
  },
  input: CreateLoginProfileRequest,
  output: CreateLoginProfileResponse,
  errors: createLoginProfileErrors,
};

export const createOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof CreateOpenIDConnectProviderRequest;
  readonly output: typeof CreateOpenIDConnectProviderResponse;
} = {
  name: "CreateOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateOpenIDConnectProviderRequest",
    output: "com.amazonaws.iam#CreateOpenIDConnectProviderResponse",
    shapes: iamQueryShapes,
  },
  input: CreateOpenIDConnectProviderRequest,
  output: CreateOpenIDConnectProviderResponse,
  errors: createOpenIDConnectProviderErrors,
};

export const createPolicyOperation: AwsQueryOperation & {
  readonly input: typeof CreatePolicyRequest;
  readonly output: typeof CreatePolicyResponse;
} = {
  name: "CreatePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreatePolicyRequest",
    output: "com.amazonaws.iam#CreatePolicyResponse",
    shapes: iamQueryShapes,
  },
  input: CreatePolicyRequest,
  output: CreatePolicyResponse,
  errors: createPolicyErrors,
};

export const createPolicyVersionOperation: AwsQueryOperation & {
  readonly input: typeof CreatePolicyVersionRequest;
  readonly output: typeof CreatePolicyVersionResponse;
} = {
  name: "CreatePolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreatePolicyVersionRequest",
    output: "com.amazonaws.iam#CreatePolicyVersionResponse",
    shapes: iamQueryShapes,
  },
  input: CreatePolicyVersionRequest,
  output: CreatePolicyVersionResponse,
  errors: createPolicyVersionErrors,
};

export const createRoleOperation: AwsQueryOperation & {
  readonly input: typeof CreateRoleRequest;
  readonly output: typeof CreateRoleResponse;
} = {
  name: "CreateRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateRoleRequest",
    output: "com.amazonaws.iam#CreateRoleResponse",
    shapes: iamQueryShapes,
  },
  input: CreateRoleRequest,
  output: CreateRoleResponse,
  errors: createPolicyErrors,
};

export const createSAMLProviderOperation: AwsQueryOperation & {
  readonly input: typeof CreateSAMLProviderRequest;
  readonly output: typeof CreateSAMLProviderResponse;
} = {
  name: "CreateSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateSAMLProviderRequest",
    output: "com.amazonaws.iam#CreateSAMLProviderResponse",
    shapes: iamQueryShapes,
  },
  input: CreateSAMLProviderRequest,
  output: CreateSAMLProviderResponse,
  errors: createDelegationRequestErrors,
};

export const createServiceLinkedRoleOperation: AwsQueryOperation & {
  readonly input: typeof CreateServiceLinkedRoleRequest;
  readonly output: typeof CreateServiceLinkedRoleResponse;
} = {
  name: "CreateServiceLinkedRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateServiceLinkedRoleRequest",
    output: "com.amazonaws.iam#CreateServiceLinkedRoleResponse",
    shapes: iamQueryShapes,
  },
  input: CreateServiceLinkedRoleRequest,
  output: CreateServiceLinkedRoleResponse,
  errors: createServiceLinkedRoleErrors,
};

export const createServiceSpecificCredentialOperation: AwsQueryOperation & {
  readonly input: typeof CreateServiceSpecificCredentialRequest;
  readonly output: typeof CreateServiceSpecificCredentialResponse;
} = {
  name: "CreateServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateServiceSpecificCredentialRequest",
    output: "com.amazonaws.iam#CreateServiceSpecificCredentialResponse",
    shapes: iamQueryShapes,
  },
  input: CreateServiceSpecificCredentialRequest,
  output: CreateServiceSpecificCredentialResponse,
  errors: createServiceSpecificCredentialErrors,
};

export const createUserOperation: AwsQueryOperation & {
  readonly input: typeof CreateUserRequest;
  readonly output: typeof CreateUserResponse;
} = {
  name: "CreateUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateUserRequest",
    output: "com.amazonaws.iam#CreateUserResponse",
    shapes: iamQueryShapes,
  },
  input: CreateUserRequest,
  output: CreateUserResponse,
  errors: createUserErrors,
};

export const createVirtualMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof CreateVirtualMFADeviceRequest;
  readonly output: typeof CreateVirtualMFADeviceResponse;
} = {
  name: "CreateVirtualMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#CreateVirtualMFADeviceRequest",
    output: "com.amazonaws.iam#CreateVirtualMFADeviceResponse",
    shapes: iamQueryShapes,
  },
  input: CreateVirtualMFADeviceRequest,
  output: CreateVirtualMFADeviceResponse,
  errors: createDelegationRequestErrors,
};

export const DeactivateMFADeviceOutput = Schema.Void;

export const deactivateMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof DeactivateMFADeviceRequest;
  readonly output: typeof DeactivateMFADeviceOutput;
} = {
  name: "DeactivateMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeactivateMFADeviceRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeactivateMFADeviceRequest,
  output: DeactivateMFADeviceOutput,
  errors: deactivateMFADeviceErrors,
};

export const DeleteAccessKeyOutput = Schema.Void;

export const deleteAccessKeyOperation: AwsQueryOperation & {
  readonly input: typeof DeleteAccessKeyRequest;
  readonly output: typeof DeleteAccessKeyOutput;
} = {
  name: "DeleteAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteAccessKeyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteAccessKeyRequest,
  output: DeleteAccessKeyOutput,
  errors: addUserToGroupErrors,
};

export const DeleteAccountAliasOutput = Schema.Void;

export const deleteAccountAliasOperation: AwsQueryOperation & {
  readonly input: typeof DeleteAccountAliasRequest;
  readonly output: typeof DeleteAccountAliasOutput;
} = {
  name: "DeleteAccountAlias",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteAccountAliasRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteAccountAliasRequest,
  output: DeleteAccountAliasOutput,
  errors: deleteAccountAliasErrors,
};

export const DeleteAccountPasswordPolicyOutput = Schema.Void;

export const deleteAccountPasswordPolicyOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof DeleteAccountPasswordPolicyOutput;
} = {
  name: "DeleteAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: DeleteAccountPasswordPolicyOutput,
  errors: addUserToGroupErrors,
};

export const DeleteGroupOutput = Schema.Void;

export const deleteGroupOperation: AwsQueryOperation & {
  readonly input: typeof DeleteGroupRequest;
  readonly output: typeof DeleteGroupOutput;
} = {
  name: "DeleteGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteGroupRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteGroupRequest,
  output: DeleteGroupOutput,
  errors: deleteGroupErrors,
};

export const DeleteGroupPolicyOutput = Schema.Void;

export const deleteGroupPolicyOperation: AwsQueryOperation & {
  readonly input: typeof DeleteGroupPolicyRequest;
  readonly output: typeof DeleteGroupPolicyOutput;
} = {
  name: "DeleteGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteGroupPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteGroupPolicyRequest,
  output: DeleteGroupPolicyOutput,
  errors: addUserToGroupErrors,
};

export const DeleteInstanceProfileOutput = Schema.Void;

export const deleteInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof DeleteInstanceProfileRequest;
  readonly output: typeof DeleteInstanceProfileOutput;
} = {
  name: "DeleteInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteInstanceProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteInstanceProfileRequest,
  output: DeleteInstanceProfileOutput,
  errors: deleteGroupErrors,
};

export const DeleteLoginProfileOutput = Schema.Void;

export const deleteLoginProfileOperation: AwsQueryOperation & {
  readonly input: typeof DeleteLoginProfileRequest;
  readonly output: typeof DeleteLoginProfileOutput;
} = {
  name: "DeleteLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteLoginProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteLoginProfileRequest,
  output: DeleteLoginProfileOutput,
  errors: deleteLoginProfileErrors,
};

export const DeleteOpenIDConnectProviderOutput = Schema.Void;

export const deleteOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof DeleteOpenIDConnectProviderRequest;
  readonly output: typeof DeleteOpenIDConnectProviderOutput;
} = {
  name: "DeleteOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteOpenIDConnectProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteOpenIDConnectProviderRequest,
  output: DeleteOpenIDConnectProviderOutput,
  errors: deleteOpenIDConnectProviderErrors,
};

export const DeletePolicyOutput = Schema.Void;

export const deletePolicyOperation: AwsQueryOperation & {
  readonly input: typeof DeletePolicyRequest;
  readonly output: typeof DeletePolicyOutput;
} = {
  name: "DeletePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeletePolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeletePolicyRequest,
  output: DeletePolicyOutput,
  errors: deletePolicyErrors,
};

export const DeletePolicyVersionOutput = Schema.Void;

export const deletePolicyVersionOperation: AwsQueryOperation & {
  readonly input: typeof DeletePolicyVersionRequest;
  readonly output: typeof DeletePolicyVersionOutput;
} = {
  name: "DeletePolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeletePolicyVersionRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeletePolicyVersionRequest,
  output: DeletePolicyVersionOutput,
  errors: deletePolicyErrors,
};

export const DeleteRoleOutput = Schema.Void;

export const deleteRoleOperation: AwsQueryOperation & {
  readonly input: typeof DeleteRoleRequest;
  readonly output: typeof DeleteRoleOutput;
} = {
  name: "DeleteRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteRoleRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteRoleRequest,
  output: DeleteRoleOutput,
  errors: deleteRoleErrors,
};

export const DeleteRolePermissionsBoundaryOutput = Schema.Void;

export const deleteRolePermissionsBoundaryOperation: AwsQueryOperation & {
  readonly input: typeof DeleteRolePermissionsBoundaryRequest;
  readonly output: typeof DeleteRolePermissionsBoundaryOutput;
} = {
  name: "DeleteRolePermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteRolePermissionsBoundaryRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteRolePermissionsBoundaryRequest,
  output: DeleteRolePermissionsBoundaryOutput,
  errors: deleteRolePermissionsBoundaryErrors,
};

export const DeleteRolePolicyOutput = Schema.Void;

export const deleteRolePolicyOperation: AwsQueryOperation & {
  readonly input: typeof DeleteRolePolicyRequest;
  readonly output: typeof DeleteRolePolicyOutput;
} = {
  name: "DeleteRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteRolePolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteRolePolicyRequest,
  output: DeleteRolePolicyOutput,
  errors: deleteRolePolicyErrors,
};

export const DeleteSAMLProviderOutput = Schema.Void;

export const deleteSAMLProviderOperation: AwsQueryOperation & {
  readonly input: typeof DeleteSAMLProviderRequest;
  readonly output: typeof DeleteSAMLProviderOutput;
} = {
  name: "DeleteSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteSAMLProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteSAMLProviderRequest,
  output: DeleteSAMLProviderOutput,
  errors: createServiceLinkedRoleErrors,
};

export const DeleteSSHPublicKeyOutput = Schema.Void;

export const deleteSSHPublicKeyOperation: AwsQueryOperation & {
  readonly input: typeof DeleteSSHPublicKeyRequest;
  readonly output: typeof DeleteSSHPublicKeyOutput;
} = {
  name: "DeleteSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteSSHPublicKeyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteSSHPublicKeyRequest,
  output: DeleteSSHPublicKeyOutput,
  errors: deleteSSHPublicKeyErrors,
};

export const DeleteServerCertificateOutput = Schema.Void;

export const deleteServerCertificateOperation: AwsQueryOperation & {
  readonly input: typeof DeleteServerCertificateRequest;
  readonly output: typeof DeleteServerCertificateOutput;
} = {
  name: "DeleteServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteServerCertificateRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteServerCertificateRequest,
  output: DeleteServerCertificateOutput,
  errors: deleteGroupErrors,
};

export const deleteServiceLinkedRoleOperation: AwsQueryOperation & {
  readonly input: typeof DeleteServiceLinkedRoleRequest;
  readonly output: typeof DeleteServiceLinkedRoleResponse;
} = {
  name: "DeleteServiceLinkedRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteServiceLinkedRoleRequest",
    output: "com.amazonaws.iam#DeleteServiceLinkedRoleResponse",
    shapes: iamQueryShapes,
  },
  input: DeleteServiceLinkedRoleRequest,
  output: DeleteServiceLinkedRoleResponse,
  errors: addUserToGroupErrors,
};

export const DeleteServiceSpecificCredentialOutput = Schema.Void;

export const deleteServiceSpecificCredentialOperation: AwsQueryOperation & {
  readonly input: typeof DeleteServiceSpecificCredentialRequest;
  readonly output: typeof DeleteServiceSpecificCredentialOutput;
} = {
  name: "DeleteServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteServiceSpecificCredentialRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteServiceSpecificCredentialRequest,
  output: DeleteServiceSpecificCredentialOutput,
  errors: deleteSSHPublicKeyErrors,
};

export const DeleteSigningCertificateOutput = Schema.Void;

export const deleteSigningCertificateOperation: AwsQueryOperation & {
  readonly input: typeof DeleteSigningCertificateRequest;
  readonly output: typeof DeleteSigningCertificateOutput;
} = {
  name: "DeleteSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteSigningCertificateRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteSigningCertificateRequest,
  output: DeleteSigningCertificateOutput,
  errors: deleteAccountAliasErrors,
};

export const DeleteUserOutput = Schema.Void;

export const deleteUserOperation: AwsQueryOperation & {
  readonly input: typeof DeleteUserRequest;
  readonly output: typeof DeleteUserOutput;
} = {
  name: "DeleteUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteUserRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteUserRequest,
  output: DeleteUserOutput,
  errors: deleteUserErrors,
};

export const DeleteUserPermissionsBoundaryOutput = Schema.Void;

export const deleteUserPermissionsBoundaryOperation: AwsQueryOperation & {
  readonly input: typeof DeleteUserPermissionsBoundaryRequest;
  readonly output: typeof DeleteUserPermissionsBoundaryOutput;
} = {
  name: "DeleteUserPermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteUserPermissionsBoundaryRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteUserPermissionsBoundaryRequest,
  output: DeleteUserPermissionsBoundaryOutput,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const DeleteUserPolicyOutput = Schema.Void;

export const deleteUserPolicyOperation: AwsQueryOperation & {
  readonly input: typeof DeleteUserPolicyRequest;
  readonly output: typeof DeleteUserPolicyOutput;
} = {
  name: "DeleteUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteUserPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteUserPolicyRequest,
  output: DeleteUserPolicyOutput,
  errors: addUserToGroupErrors,
};

export const DeleteVirtualMFADeviceOutput = Schema.Void;

export const deleteVirtualMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof DeleteVirtualMFADeviceRequest;
  readonly output: typeof DeleteVirtualMFADeviceOutput;
} = {
  name: "DeleteVirtualMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DeleteVirtualMFADeviceRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DeleteVirtualMFADeviceRequest,
  output: DeleteVirtualMFADeviceOutput,
  errors: deleteUserErrors,
};

export const DetachGroupPolicyOutput = Schema.Void;

export const detachGroupPolicyOperation: AwsQueryOperation & {
  readonly input: typeof DetachGroupPolicyRequest;
  readonly output: typeof DetachGroupPolicyOutput;
} = {
  name: "DetachGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DetachGroupPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DetachGroupPolicyRequest,
  output: DetachGroupPolicyOutput,
  errors: createServiceLinkedRoleErrors,
};

export const DetachRolePolicyOutput = Schema.Void;

export const detachRolePolicyOperation: AwsQueryOperation & {
  readonly input: typeof DetachRolePolicyRequest;
  readonly output: typeof DetachRolePolicyOutput;
} = {
  name: "DetachRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DetachRolePolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DetachRolePolicyRequest,
  output: DetachRolePolicyOutput,
  errors: detachRolePolicyErrors,
};

export const DetachUserPolicyOutput = Schema.Void;

export const detachUserPolicyOperation: AwsQueryOperation & {
  readonly input: typeof DetachUserPolicyRequest;
  readonly output: typeof DetachUserPolicyOutput;
} = {
  name: "DetachUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DetachUserPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: DetachUserPolicyRequest,
  output: DetachUserPolicyOutput,
  errors: createServiceLinkedRoleErrors,
};

export const disableOrganizationsRootCredentialsManagementOperation: AwsQueryOperation & {
  readonly input: typeof DisableOrganizationsRootCredentialsManagementRequest;
  readonly output: typeof DisableOrganizationsRootCredentialsManagementResponse;
} = {
  name: "DisableOrganizationsRootCredentialsManagement",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input:
      "com.amazonaws.iam#DisableOrganizationsRootCredentialsManagementRequest",
    output:
      "com.amazonaws.iam#DisableOrganizationsRootCredentialsManagementResponse",
    shapes: iamQueryShapes,
  },
  input: DisableOrganizationsRootCredentialsManagementRequest,
  output: DisableOrganizationsRootCredentialsManagementResponse,
  errors: disableOrganizationsRootCredentialsManagementErrors,
};

export const disableOrganizationsRootSessionsOperation: AwsQueryOperation & {
  readonly input: typeof DisableOrganizationsRootSessionsRequest;
  readonly output: typeof DisableOrganizationsRootSessionsResponse;
} = {
  name: "DisableOrganizationsRootSessions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#DisableOrganizationsRootSessionsRequest",
    output: "com.amazonaws.iam#DisableOrganizationsRootSessionsResponse",
    shapes: iamQueryShapes,
  },
  input: DisableOrganizationsRootSessionsRequest,
  output: DisableOrganizationsRootSessionsResponse,
  errors: disableOrganizationsRootCredentialsManagementErrors,
};

export const DisableOutboundWebIdentityFederationOutput = Schema.Void;

export const disableOutboundWebIdentityFederationOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof DisableOutboundWebIdentityFederationOutput;
} = {
  name: "DisableOutboundWebIdentityFederation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: DisableOutboundWebIdentityFederationOutput,
  errors: disableOutboundWebIdentityFederationErrors,
};

export const EnableMFADeviceOutput = Schema.Void;

export const enableMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof EnableMFADeviceRequest;
  readonly output: typeof EnableMFADeviceOutput;
} = {
  name: "EnableMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#EnableMFADeviceRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: EnableMFADeviceRequest,
  output: EnableMFADeviceOutput,
  errors: enableMFADeviceErrors,
};

export const enableOrganizationsRootCredentialsManagementOperation: AwsQueryOperation & {
  readonly input: typeof EnableOrganizationsRootCredentialsManagementRequest;
  readonly output: typeof EnableOrganizationsRootCredentialsManagementResponse;
} = {
  name: "EnableOrganizationsRootCredentialsManagement",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input:
      "com.amazonaws.iam#EnableOrganizationsRootCredentialsManagementRequest",
    output:
      "com.amazonaws.iam#EnableOrganizationsRootCredentialsManagementResponse",
    shapes: iamQueryShapes,
  },
  input: EnableOrganizationsRootCredentialsManagementRequest,
  output: EnableOrganizationsRootCredentialsManagementResponse,
  errors: enableOrganizationsRootCredentialsManagementErrors,
};

export const enableOrganizationsRootSessionsOperation: AwsQueryOperation & {
  readonly input: typeof EnableOrganizationsRootSessionsRequest;
  readonly output: typeof EnableOrganizationsRootSessionsResponse;
} = {
  name: "EnableOrganizationsRootSessions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#EnableOrganizationsRootSessionsRequest",
    output: "com.amazonaws.iam#EnableOrganizationsRootSessionsResponse",
    shapes: iamQueryShapes,
  },
  input: EnableOrganizationsRootSessionsRequest,
  output: EnableOrganizationsRootSessionsResponse,
  errors: enableOrganizationsRootCredentialsManagementErrors,
};

export const enableOutboundWebIdentityFederationOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof EnableOutboundWebIdentityFederationResponse;
} = {
  name: "EnableOutboundWebIdentityFederation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "com.amazonaws.iam#EnableOutboundWebIdentityFederationResponse",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: EnableOutboundWebIdentityFederationResponse,
  errors: enableOutboundWebIdentityFederationErrors,
};

export const generateCredentialReportOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof GenerateCredentialReportResponse;
} = {
  name: "GenerateCredentialReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "com.amazonaws.iam#GenerateCredentialReportResponse",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: GenerateCredentialReportResponse,
  errors: generateCredentialReportErrors,
};

export const generateOrganizationsAccessReportOperation: AwsQueryOperation & {
  readonly input: typeof GenerateOrganizationsAccessReportRequest;
  readonly output: typeof GenerateOrganizationsAccessReportResponse;
} = {
  name: "GenerateOrganizationsAccessReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GenerateOrganizationsAccessReportRequest",
    output: "com.amazonaws.iam#GenerateOrganizationsAccessReportResponse",
    shapes: iamQueryShapes,
  },
  input: GenerateOrganizationsAccessReportRequest,
  output: GenerateOrganizationsAccessReportResponse,
  errors: generateOrganizationsAccessReportErrors,
};

export const generateServiceLastAccessedDetailsOperation: AwsQueryOperation & {
  readonly input: typeof GenerateServiceLastAccessedDetailsRequest;
  readonly output: typeof GenerateServiceLastAccessedDetailsResponse;
} = {
  name: "GenerateServiceLastAccessedDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GenerateServiceLastAccessedDetailsRequest",
    output: "com.amazonaws.iam#GenerateServiceLastAccessedDetailsResponse",
    shapes: iamQueryShapes,
  },
  input: GenerateServiceLastAccessedDetailsRequest,
  output: GenerateServiceLastAccessedDetailsResponse,
  errors: generateServiceLastAccessedDetailsErrors,
};

export const getAccessKeyLastUsedOperation: AwsQueryOperation & {
  readonly input: typeof GetAccessKeyLastUsedRequest;
  readonly output: typeof GetAccessKeyLastUsedResponse;
} = {
  name: "GetAccessKeyLastUsed",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetAccessKeyLastUsedRequest",
    output: "com.amazonaws.iam#GetAccessKeyLastUsedResponse",
    shapes: iamQueryShapes,
  },
  input: GetAccessKeyLastUsedRequest,
  output: GetAccessKeyLastUsedResponse,
  errors: getAccessKeyLastUsedErrors,
};

export const getAccountAuthorizationDetailsOperation: AwsQueryOperation & {
  readonly input: typeof GetAccountAuthorizationDetailsRequest;
  readonly output: typeof GetAccountAuthorizationDetailsResponse;
} = {
  name: "GetAccountAuthorizationDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#GetAccountAuthorizationDetailsRequest",
    output: "com.amazonaws.iam#GetAccountAuthorizationDetailsResponse",
    shapes: iamQueryShapes,
  },
  input: GetAccountAuthorizationDetailsRequest,
  output: GetAccountAuthorizationDetailsResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const getAccountPasswordPolicyOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof GetAccountPasswordPolicyResponse;
} = {
  name: "GetAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "com.amazonaws.iam#GetAccountPasswordPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: GetAccountPasswordPolicyResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getAccountPropertiesOperation: AwsQueryOperation & {
  readonly input: typeof GetAccountPropertiesRequest;
  readonly output: typeof GetAccountPropertiesResponse;
} = {
  name: "GetAccountProperties",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetAccountPropertiesRequest",
    output: "com.amazonaws.iam#GetAccountPropertiesResponse",
    shapes: iamQueryShapes,
  },
  input: GetAccountPropertiesRequest,
  output: GetAccountPropertiesResponse,
  errors: getAccountPropertiesErrors,
};

export const getAccountSummaryOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof GetAccountSummaryResponse;
} = {
  name: "GetAccountSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "com.amazonaws.iam#GetAccountSummaryResponse",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: GetAccountSummaryResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const getContextKeysForCustomPolicyOperation: AwsQueryOperation & {
  readonly input: typeof GetContextKeysForCustomPolicyRequest;
  readonly output: typeof GetContextKeysForPolicyResponse;
} = {
  name: "GetContextKeysForCustomPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetContextKeysForCustomPolicyRequest",
    output: "com.amazonaws.iam#GetContextKeysForPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: GetContextKeysForCustomPolicyRequest,
  output: GetContextKeysForPolicyResponse,
  errors: getContextKeysForCustomPolicyErrors,
};

export const getContextKeysForPrincipalPolicyOperation: AwsQueryOperation & {
  readonly input: typeof GetContextKeysForPrincipalPolicyRequest;
  readonly output: typeof GetContextKeysForPolicyResponse;
} = {
  name: "GetContextKeysForPrincipalPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetContextKeysForPrincipalPolicyRequest",
    output: "com.amazonaws.iam#GetContextKeysForPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: GetContextKeysForPrincipalPolicyRequest,
  output: GetContextKeysForPolicyResponse,
  errors: generateServiceLastAccessedDetailsErrors,
};

export const getCredentialReportOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof GetCredentialReportResponse;
} = {
  name: "GetCredentialReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "com.amazonaws.iam#GetCredentialReportResponse",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: GetCredentialReportResponse,
  errors: getCredentialReportErrors,
};

export const getDelegationRequestOperation: AwsQueryOperation & {
  readonly input: typeof GetDelegationRequestRequest;
  readonly output: typeof GetDelegationRequestResponse;
} = {
  name: "GetDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetDelegationRequestRequest",
    output: "com.amazonaws.iam#GetDelegationRequestResponse",
    shapes: iamQueryShapes,
  },
  input: GetDelegationRequestRequest,
  output: GetDelegationRequestResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getGroupOperation: AwsQueryOperation & {
  readonly input: typeof GetGroupRequest;
  readonly output: typeof GetGroupResponse;
} = {
  name: "GetGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Users",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#GetGroupRequest",
    output: "com.amazonaws.iam#GetGroupResponse",
    shapes: iamQueryShapes,
  },
  input: GetGroupRequest,
  output: GetGroupResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getGroupPolicyOperation: AwsQueryOperation & {
  readonly input: typeof GetGroupPolicyRequest;
  readonly output: typeof GetGroupPolicyResponse;
} = {
  name: "GetGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetGroupPolicyRequest",
    output: "com.amazonaws.iam#GetGroupPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: GetGroupPolicyRequest,
  output: GetGroupPolicyResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getHumanReadableSummaryOperation: AwsQueryOperation & {
  readonly input: typeof GetHumanReadableSummaryRequest;
  readonly output: typeof GetHumanReadableSummaryResponse;
} = {
  name: "GetHumanReadableSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetHumanReadableSummaryRequest",
    output: "com.amazonaws.iam#GetHumanReadableSummaryResponse",
    shapes: iamQueryShapes,
  },
  input: GetHumanReadableSummaryRequest,
  output: GetHumanReadableSummaryResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof GetInstanceProfileRequest;
  readonly output: typeof GetInstanceProfileResponse;
} = {
  name: "GetInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetInstanceProfileRequest",
    output: "com.amazonaws.iam#GetInstanceProfileResponse",
    shapes: iamQueryShapes,
  },
  input: GetInstanceProfileRequest,
  output: GetInstanceProfileResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getLoginProfileOperation: AwsQueryOperation & {
  readonly input: typeof GetLoginProfileRequest;
  readonly output: typeof GetLoginProfileResponse;
} = {
  name: "GetLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetLoginProfileRequest",
    output: "com.amazonaws.iam#GetLoginProfileResponse",
    shapes: iamQueryShapes,
  },
  input: GetLoginProfileRequest,
  output: GetLoginProfileResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof GetMFADeviceRequest;
  readonly output: typeof GetMFADeviceResponse;
} = {
  name: "GetMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetMFADeviceRequest",
    output: "com.amazonaws.iam#GetMFADeviceResponse",
    shapes: iamQueryShapes,
  },
  input: GetMFADeviceRequest,
  output: GetMFADeviceResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof GetOpenIDConnectProviderRequest;
  readonly output: typeof GetOpenIDConnectProviderResponse;
} = {
  name: "GetOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetOpenIDConnectProviderRequest",
    output: "com.amazonaws.iam#GetOpenIDConnectProviderResponse",
    shapes: iamQueryShapes,
  },
  input: GetOpenIDConnectProviderRequest,
  output: GetOpenIDConnectProviderResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getOrganizationsAccessReportOperation: AwsQueryOperation & {
  readonly input: typeof GetOrganizationsAccessReportRequest;
  readonly output: typeof GetOrganizationsAccessReportResponse;
} = {
  name: "GetOrganizationsAccessReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetOrganizationsAccessReportRequest",
    output: "com.amazonaws.iam#GetOrganizationsAccessReportResponse",
    shapes: iamQueryShapes,
  },
  input: GetOrganizationsAccessReportRequest,
  output: GetOrganizationsAccessReportResponse,
  errors: deleteSSHPublicKeyErrors,
};

export const getOutboundWebIdentityFederationInfoOperation: AwsQueryOperation & {
  readonly input: typeof Unit;
  readonly output: typeof GetOutboundWebIdentityFederationInfoResponse;
} = {
  name: "GetOutboundWebIdentityFederationInfo",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "smithy.api#Unit",
    output: "com.amazonaws.iam#GetOutboundWebIdentityFederationInfoResponse",
    shapes: iamQueryShapes,
  },
  input: Unit,
  output: GetOutboundWebIdentityFederationInfoResponse,
  errors: disableOutboundWebIdentityFederationErrors,
};

export const getPolicyOperation: AwsQueryOperation & {
  readonly input: typeof GetPolicyRequest;
  readonly output: typeof GetPolicyResponse;
} = {
  name: "GetPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetPolicyRequest",
    output: "com.amazonaws.iam#GetPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: GetPolicyRequest,
  output: GetPolicyResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getPolicyVersionOperation: AwsQueryOperation & {
  readonly input: typeof GetPolicyVersionRequest;
  readonly output: typeof GetPolicyVersionResponse;
} = {
  name: "GetPolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetPolicyVersionRequest",
    output: "com.amazonaws.iam#GetPolicyVersionResponse",
    shapes: iamQueryShapes,
  },
  input: GetPolicyVersionRequest,
  output: GetPolicyVersionResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getRoleOperation: AwsQueryOperation & {
  readonly input: typeof GetRoleRequest;
  readonly output: typeof GetRoleResponse;
} = {
  name: "GetRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetRoleRequest",
    output: "com.amazonaws.iam#GetRoleResponse",
    shapes: iamQueryShapes,
  },
  input: GetRoleRequest,
  output: GetRoleResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getRolePolicyOperation: AwsQueryOperation & {
  readonly input: typeof GetRolePolicyRequest;
  readonly output: typeof GetRolePolicyResponse;
} = {
  name: "GetRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetRolePolicyRequest",
    output: "com.amazonaws.iam#GetRolePolicyResponse",
    shapes: iamQueryShapes,
  },
  input: GetRolePolicyRequest,
  output: GetRolePolicyResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getRoleTemplateVersionOperation: AwsQueryOperation & {
  readonly input: typeof GetRoleTemplateVersionRequest;
  readonly output: typeof GetRoleTemplateVersionResponse;
} = {
  name: "GetRoleTemplateVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetRoleTemplateVersionRequest",
    output: "com.amazonaws.iam#GetRoleTemplateVersionResponse",
    shapes: iamQueryShapes,
  },
  input: GetRoleTemplateVersionRequest,
  output: GetRoleTemplateVersionResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getSAMLProviderOperation: AwsQueryOperation & {
  readonly input: typeof GetSAMLProviderRequest;
  readonly output: typeof GetSAMLProviderResponse;
} = {
  name: "GetSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetSAMLProviderRequest",
    output: "com.amazonaws.iam#GetSAMLProviderResponse",
    shapes: iamQueryShapes,
  },
  input: GetSAMLProviderRequest,
  output: GetSAMLProviderResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getSSHPublicKeyOperation: AwsQueryOperation & {
  readonly input: typeof GetSSHPublicKeyRequest;
  readonly output: typeof GetSSHPublicKeyResponse;
} = {
  name: "GetSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetSSHPublicKeyRequest",
    output: "com.amazonaws.iam#GetSSHPublicKeyResponse",
    shapes: iamQueryShapes,
  },
  input: GetSSHPublicKeyRequest,
  output: GetSSHPublicKeyResponse,
  errors: getSSHPublicKeyErrors,
};

export const getServerCertificateOperation: AwsQueryOperation & {
  readonly input: typeof GetServerCertificateRequest;
  readonly output: typeof GetServerCertificateResponse;
} = {
  name: "GetServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetServerCertificateRequest",
    output: "com.amazonaws.iam#GetServerCertificateResponse",
    shapes: iamQueryShapes,
  },
  input: GetServerCertificateRequest,
  output: GetServerCertificateResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getServiceLastAccessedDetailsOperation: AwsQueryOperation & {
  readonly input: typeof GetServiceLastAccessedDetailsRequest;
  readonly output: typeof GetServiceLastAccessedDetailsResponse;
} = {
  name: "GetServiceLastAccessedDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetServiceLastAccessedDetailsRequest",
    output: "com.amazonaws.iam#GetServiceLastAccessedDetailsResponse",
    shapes: iamQueryShapes,
  },
  input: GetServiceLastAccessedDetailsRequest,
  output: GetServiceLastAccessedDetailsResponse,
  errors: generateServiceLastAccessedDetailsErrors,
};

export const getServiceLastAccessedDetailsWithEntitiesOperation: AwsQueryOperation & {
  readonly input: typeof GetServiceLastAccessedDetailsWithEntitiesRequest;
  readonly output: typeof GetServiceLastAccessedDetailsWithEntitiesResponse;
} = {
  name: "GetServiceLastAccessedDetailsWithEntities",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetServiceLastAccessedDetailsWithEntitiesRequest",
    output:
      "com.amazonaws.iam#GetServiceLastAccessedDetailsWithEntitiesResponse",
    shapes: iamQueryShapes,
  },
  input: GetServiceLastAccessedDetailsWithEntitiesRequest,
  output: GetServiceLastAccessedDetailsWithEntitiesResponse,
  errors: generateServiceLastAccessedDetailsErrors,
};

export const getServiceLinkedRoleDeletionStatusOperation: AwsQueryOperation & {
  readonly input: typeof GetServiceLinkedRoleDeletionStatusRequest;
  readonly output: typeof GetServiceLinkedRoleDeletionStatusResponse;
} = {
  name: "GetServiceLinkedRoleDeletionStatus",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetServiceLinkedRoleDeletionStatusRequest",
    output: "com.amazonaws.iam#GetServiceLinkedRoleDeletionStatusResponse",
    shapes: iamQueryShapes,
  },
  input: GetServiceLinkedRoleDeletionStatusRequest,
  output: GetServiceLinkedRoleDeletionStatusResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const getUserOperation: AwsQueryOperation & {
  readonly input: typeof GetUserRequest;
  readonly output: typeof GetUserResponse;
} = {
  name: "GetUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetUserRequest",
    output: "com.amazonaws.iam#GetUserResponse",
    shapes: iamQueryShapes,
  },
  input: GetUserRequest,
  output: GetUserResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const getUserPolicyOperation: AwsQueryOperation & {
  readonly input: typeof GetUserPolicyRequest;
  readonly output: typeof GetUserPolicyResponse;
} = {
  name: "GetUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#GetUserPolicyRequest",
    output: "com.amazonaws.iam#GetUserPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: GetUserPolicyRequest,
  output: GetUserPolicyResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listAccessKeysOperation: AwsQueryOperation & {
  readonly input: typeof ListAccessKeysRequest;
  readonly output: typeof ListAccessKeysResponse;
} = {
  name: "ListAccessKeys",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AccessKeyMetadata",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListAccessKeysRequest",
    output: "com.amazonaws.iam#ListAccessKeysResponse",
    shapes: iamQueryShapes,
  },
  input: ListAccessKeysRequest,
  output: ListAccessKeysResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listAccountAliasesOperation: AwsQueryOperation & {
  readonly input: typeof ListAccountAliasesRequest;
  readonly output: typeof ListAccountAliasesResponse;
} = {
  name: "ListAccountAliases",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AccountAliases",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListAccountAliasesRequest",
    output: "com.amazonaws.iam#ListAccountAliasesResponse",
    shapes: iamQueryShapes,
  },
  input: ListAccountAliasesRequest,
  output: ListAccountAliasesResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listAttachedGroupPoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListAttachedGroupPoliciesRequest;
  readonly output: typeof ListAttachedGroupPoliciesResponse;
} = {
  name: "ListAttachedGroupPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AttachedPolicies",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListAttachedGroupPoliciesRequest",
    output: "com.amazonaws.iam#ListAttachedGroupPoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListAttachedGroupPoliciesRequest,
  output: ListAttachedGroupPoliciesResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listAttachedRolePoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListAttachedRolePoliciesRequest;
  readonly output: typeof ListAttachedRolePoliciesResponse;
} = {
  name: "ListAttachedRolePolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AttachedPolicies",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListAttachedRolePoliciesRequest",
    output: "com.amazonaws.iam#ListAttachedRolePoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListAttachedRolePoliciesRequest,
  output: ListAttachedRolePoliciesResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listAttachedUserPoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListAttachedUserPoliciesRequest;
  readonly output: typeof ListAttachedUserPoliciesResponse;
} = {
  name: "ListAttachedUserPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "AttachedPolicies",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListAttachedUserPoliciesRequest",
    output: "com.amazonaws.iam#ListAttachedUserPoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListAttachedUserPoliciesRequest,
  output: ListAttachedUserPoliciesResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listDelegationRequestsOperation: AwsQueryOperation & {
  readonly input: typeof ListDelegationRequestsRequest;
  readonly output: typeof ListDelegationRequestsResponse;
} = {
  name: "ListDelegationRequests",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ListDelegationRequestsRequest",
    output: "com.amazonaws.iam#ListDelegationRequestsResponse",
    shapes: iamQueryShapes,
  },
  input: ListDelegationRequestsRequest,
  output: ListDelegationRequestsResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listEntitiesForPolicyOperation: AwsQueryOperation & {
  readonly input: typeof ListEntitiesForPolicyRequest;
  readonly output: typeof ListEntitiesForPolicyResponse;
} = {
  name: "ListEntitiesForPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListEntitiesForPolicyRequest",
    output: "com.amazonaws.iam#ListEntitiesForPolicyResponse",
    shapes: iamQueryShapes,
  },
  input: ListEntitiesForPolicyRequest,
  output: ListEntitiesForPolicyResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listGroupPoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListGroupPoliciesRequest;
  readonly output: typeof ListGroupPoliciesResponse;
} = {
  name: "ListGroupPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PolicyNames",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListGroupPoliciesRequest",
    output: "com.amazonaws.iam#ListGroupPoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListGroupPoliciesRequest,
  output: ListGroupPoliciesResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listGroupsOperation: AwsQueryOperation & {
  readonly input: typeof ListGroupsRequest;
  readonly output: typeof ListGroupsResponse;
} = {
  name: "ListGroups",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Groups",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListGroupsRequest",
    output: "com.amazonaws.iam#ListGroupsResponse",
    shapes: iamQueryShapes,
  },
  input: ListGroupsRequest,
  output: ListGroupsResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listGroupsForUserOperation: AwsQueryOperation & {
  readonly input: typeof ListGroupsForUserRequest;
  readonly output: typeof ListGroupsForUserResponse;
} = {
  name: "ListGroupsForUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Groups",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListGroupsForUserRequest",
    output: "com.amazonaws.iam#ListGroupsForUserResponse",
    shapes: iamQueryShapes,
  },
  input: ListGroupsForUserRequest,
  output: ListGroupsForUserResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listInstanceProfileTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListInstanceProfileTagsRequest;
  readonly output: typeof ListInstanceProfileTagsResponse;
} = {
  name: "ListInstanceProfileTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListInstanceProfileTagsRequest",
    output: "com.amazonaws.iam#ListInstanceProfileTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListInstanceProfileTagsRequest,
  output: ListInstanceProfileTagsResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listInstanceProfilesOperation: AwsQueryOperation & {
  readonly input: typeof ListInstanceProfilesRequest;
  readonly output: typeof ListInstanceProfilesResponse;
} = {
  name: "ListInstanceProfiles",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "InstanceProfiles",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListInstanceProfilesRequest",
    output: "com.amazonaws.iam#ListInstanceProfilesResponse",
    shapes: iamQueryShapes,
  },
  input: ListInstanceProfilesRequest,
  output: ListInstanceProfilesResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listInstanceProfilesForRoleOperation: AwsQueryOperation & {
  readonly input: typeof ListInstanceProfilesForRoleRequest;
  readonly output: typeof ListInstanceProfilesForRoleResponse;
} = {
  name: "ListInstanceProfilesForRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "InstanceProfiles",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListInstanceProfilesForRoleRequest",
    output: "com.amazonaws.iam#ListInstanceProfilesForRoleResponse",
    shapes: iamQueryShapes,
  },
  input: ListInstanceProfilesForRoleRequest,
  output: ListInstanceProfilesForRoleResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listMFADeviceTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListMFADeviceTagsRequest;
  readonly output: typeof ListMFADeviceTagsResponse;
} = {
  name: "ListMFADeviceTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListMFADeviceTagsRequest",
    output: "com.amazonaws.iam#ListMFADeviceTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListMFADeviceTagsRequest,
  output: ListMFADeviceTagsResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listMFADevicesOperation: AwsQueryOperation & {
  readonly input: typeof ListMFADevicesRequest;
  readonly output: typeof ListMFADevicesResponse;
} = {
  name: "ListMFADevices",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "MFADevices",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListMFADevicesRequest",
    output: "com.amazonaws.iam#ListMFADevicesResponse",
    shapes: iamQueryShapes,
  },
  input: ListMFADevicesRequest,
  output: ListMFADevicesResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listOpenIDConnectProviderTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListOpenIDConnectProviderTagsRequest;
  readonly output: typeof ListOpenIDConnectProviderTagsResponse;
} = {
  name: "ListOpenIDConnectProviderTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListOpenIDConnectProviderTagsRequest",
    output: "com.amazonaws.iam#ListOpenIDConnectProviderTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListOpenIDConnectProviderTagsRequest,
  output: ListOpenIDConnectProviderTagsResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listOpenIDConnectProvidersOperation: AwsQueryOperation & {
  readonly input: typeof ListOpenIDConnectProvidersRequest;
  readonly output: typeof ListOpenIDConnectProvidersResponse;
} = {
  name: "ListOpenIDConnectProviders",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ListOpenIDConnectProvidersRequest",
    output: "com.amazonaws.iam#ListOpenIDConnectProvidersResponse",
    shapes: iamQueryShapes,
  },
  input: ListOpenIDConnectProvidersRequest,
  output: ListOpenIDConnectProvidersResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listOrganizationsFeaturesOperation: AwsQueryOperation & {
  readonly input: typeof ListOrganizationsFeaturesRequest;
  readonly output: typeof ListOrganizationsFeaturesResponse;
} = {
  name: "ListOrganizationsFeatures",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ListOrganizationsFeaturesRequest",
    output: "com.amazonaws.iam#ListOrganizationsFeaturesResponse",
    shapes: iamQueryShapes,
  },
  input: ListOrganizationsFeaturesRequest,
  output: ListOrganizationsFeaturesResponse,
  errors: disableOrganizationsRootCredentialsManagementErrors,
};

export const listPoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListPoliciesRequest;
  readonly output: typeof ListPoliciesResponse;
} = {
  name: "ListPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Policies",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListPoliciesRequest",
    output: "com.amazonaws.iam#ListPoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListPoliciesRequest,
  output: ListPoliciesResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listPoliciesGrantingServiceAccessOperation: AwsQueryOperation & {
  readonly input: typeof ListPoliciesGrantingServiceAccessRequest;
  readonly output: typeof ListPoliciesGrantingServiceAccessResponse;
} = {
  name: "ListPoliciesGrantingServiceAccess",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ListPoliciesGrantingServiceAccessRequest",
    output: "com.amazonaws.iam#ListPoliciesGrantingServiceAccessResponse",
    shapes: iamQueryShapes,
  },
  input: ListPoliciesGrantingServiceAccessRequest,
  output: ListPoliciesGrantingServiceAccessResponse,
  errors: generateServiceLastAccessedDetailsErrors,
};

export const listPolicyTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListPolicyTagsRequest;
  readonly output: typeof ListPolicyTagsResponse;
} = {
  name: "ListPolicyTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListPolicyTagsRequest",
    output: "com.amazonaws.iam#ListPolicyTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListPolicyTagsRequest,
  output: ListPolicyTagsResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listPolicyVersionsOperation: AwsQueryOperation & {
  readonly input: typeof ListPolicyVersionsRequest;
  readonly output: typeof ListPolicyVersionsResponse;
} = {
  name: "ListPolicyVersions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Versions",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListPolicyVersionsRequest",
    output: "com.amazonaws.iam#ListPolicyVersionsResponse",
    shapes: iamQueryShapes,
  },
  input: ListPolicyVersionsRequest,
  output: ListPolicyVersionsResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listRolePoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListRolePoliciesRequest;
  readonly output: typeof ListRolePoliciesResponse;
} = {
  name: "ListRolePolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PolicyNames",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListRolePoliciesRequest",
    output: "com.amazonaws.iam#ListRolePoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListRolePoliciesRequest,
  output: ListRolePoliciesResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listRoleTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListRoleTagsRequest;
  readonly output: typeof ListRoleTagsResponse;
} = {
  name: "ListRoleTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListRoleTagsRequest",
    output: "com.amazonaws.iam#ListRoleTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListRoleTagsRequest,
  output: ListRoleTagsResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listRolesOperation: AwsQueryOperation & {
  readonly input: typeof ListRolesRequest;
  readonly output: typeof ListRolesResponse;
} = {
  name: "ListRoles",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Roles",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListRolesRequest",
    output: "com.amazonaws.iam#ListRolesResponse",
    shapes: iamQueryShapes,
  },
  input: ListRolesRequest,
  output: ListRolesResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listSAMLProviderTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListSAMLProviderTagsRequest;
  readonly output: typeof ListSAMLProviderTagsResponse;
} = {
  name: "ListSAMLProviderTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListSAMLProviderTagsRequest",
    output: "com.amazonaws.iam#ListSAMLProviderTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListSAMLProviderTagsRequest,
  output: ListSAMLProviderTagsResponse,
  errors: deleteOpenIDConnectProviderErrors,
};

export const listSAMLProvidersOperation: AwsQueryOperation & {
  readonly input: typeof ListSAMLProvidersRequest;
  readonly output: typeof ListSAMLProvidersResponse;
} = {
  name: "ListSAMLProviders",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ListSAMLProvidersRequest",
    output: "com.amazonaws.iam#ListSAMLProvidersResponse",
    shapes: iamQueryShapes,
  },
  input: ListSAMLProvidersRequest,
  output: ListSAMLProvidersResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listSSHPublicKeysOperation: AwsQueryOperation & {
  readonly input: typeof ListSSHPublicKeysRequest;
  readonly output: typeof ListSSHPublicKeysResponse;
} = {
  name: "ListSSHPublicKeys",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "SSHPublicKeys",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListSSHPublicKeysRequest",
    output: "com.amazonaws.iam#ListSSHPublicKeysResponse",
    shapes: iamQueryShapes,
  },
  input: ListSSHPublicKeysRequest,
  output: ListSSHPublicKeysResponse,
  errors: deleteSSHPublicKeyErrors,
};

export const listServerCertificateTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListServerCertificateTagsRequest;
  readonly output: typeof ListServerCertificateTagsResponse;
} = {
  name: "ListServerCertificateTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListServerCertificateTagsRequest",
    output: "com.amazonaws.iam#ListServerCertificateTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListServerCertificateTagsRequest,
  output: ListServerCertificateTagsResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listServerCertificatesOperation: AwsQueryOperation & {
  readonly input: typeof ListServerCertificatesRequest;
  readonly output: typeof ListServerCertificatesResponse;
} = {
  name: "ListServerCertificates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "ServerCertificateMetadataList",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListServerCertificatesRequest",
    output: "com.amazonaws.iam#ListServerCertificatesResponse",
    shapes: iamQueryShapes,
  },
  input: ListServerCertificatesRequest,
  output: ListServerCertificatesResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listServiceSpecificCredentialsOperation: AwsQueryOperation & {
  readonly input: typeof ListServiceSpecificCredentialsRequest;
  readonly output: typeof ListServiceSpecificCredentialsResponse;
} = {
  name: "ListServiceSpecificCredentials",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ListServiceSpecificCredentialsRequest",
    output: "com.amazonaws.iam#ListServiceSpecificCredentialsResponse",
    shapes: iamQueryShapes,
  },
  input: ListServiceSpecificCredentialsRequest,
  output: ListServiceSpecificCredentialsResponse,
  errors: listServiceSpecificCredentialsErrors,
};

export const listSigningCertificatesOperation: AwsQueryOperation & {
  readonly input: typeof ListSigningCertificatesRequest;
  readonly output: typeof ListSigningCertificatesResponse;
} = {
  name: "ListSigningCertificates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Certificates",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListSigningCertificatesRequest",
    output: "com.amazonaws.iam#ListSigningCertificatesResponse",
    shapes: iamQueryShapes,
  },
  input: ListSigningCertificatesRequest,
  output: ListSigningCertificatesResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listUserPoliciesOperation: AwsQueryOperation & {
  readonly input: typeof ListUserPoliciesRequest;
  readonly output: typeof ListUserPoliciesResponse;
} = {
  name: "ListUserPolicies",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "PolicyNames",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListUserPoliciesRequest",
    output: "com.amazonaws.iam#ListUserPoliciesResponse",
    shapes: iamQueryShapes,
  },
  input: ListUserPoliciesRequest,
  output: ListUserPoliciesResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listUserTagsOperation: AwsQueryOperation & {
  readonly input: typeof ListUserTagsRequest;
  readonly output: typeof ListUserTagsResponse;
} = {
  name: "ListUserTags",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Tags",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListUserTagsRequest",
    output: "com.amazonaws.iam#ListUserTagsResponse",
    shapes: iamQueryShapes,
  },
  input: ListUserTagsRequest,
  output: ListUserTagsResponse,
  errors: deleteUserPermissionsBoundaryErrors,
};

export const listUsersOperation: AwsQueryOperation & {
  readonly input: typeof ListUsersRequest;
  readonly output: typeof ListUsersResponse;
} = {
  name: "ListUsers",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "Users",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListUsersRequest",
    output: "com.amazonaws.iam#ListUsersResponse",
    shapes: iamQueryShapes,
  },
  input: ListUsersRequest,
  output: ListUsersResponse,
  errors: getAccountAuthorizationDetailsErrors,
};

export const listVirtualMFADevicesOperation: AwsQueryOperation & {
  readonly input: typeof ListVirtualMFADevicesRequest;
  readonly output: typeof ListVirtualMFADevicesResponse;
} = {
  name: "ListVirtualMFADevices",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "VirtualMFADevices",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#ListVirtualMFADevicesRequest",
    output: "com.amazonaws.iam#ListVirtualMFADevicesResponse",
    shapes: iamQueryShapes,
  },
  input: ListVirtualMFADevicesRequest,
  output: ListVirtualMFADevicesResponse,
  errors: getAccessKeyLastUsedErrors,
};

export const putAccountPropertiesOperation: AwsQueryOperation & {
  readonly input: typeof PutAccountPropertiesRequest;
  readonly output: typeof PutAccountPropertiesResponse;
} = {
  name: "PutAccountProperties",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#PutAccountPropertiesRequest",
    output: "com.amazonaws.iam#PutAccountPropertiesResponse",
    shapes: iamQueryShapes,
  },
  input: PutAccountPropertiesRequest,
  output: PutAccountPropertiesResponse,
  errors: putAccountPropertiesErrors,
};

export const PutGroupPolicyOutput = Schema.Void;

export const putGroupPolicyOperation: AwsQueryOperation & {
  readonly input: typeof PutGroupPolicyRequest;
  readonly output: typeof PutGroupPolicyOutput;
} = {
  name: "PutGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#PutGroupPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: PutGroupPolicyRequest,
  output: PutGroupPolicyOutput,
  errors: putGroupPolicyErrors,
};

export const PutRolePermissionsBoundaryOutput = Schema.Void;

export const putRolePermissionsBoundaryOperation: AwsQueryOperation & {
  readonly input: typeof PutRolePermissionsBoundaryRequest;
  readonly output: typeof PutRolePermissionsBoundaryOutput;
} = {
  name: "PutRolePermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#PutRolePermissionsBoundaryRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: PutRolePermissionsBoundaryRequest,
  output: PutRolePermissionsBoundaryOutput,
  errors: putRolePermissionsBoundaryErrors,
};

export const PutRolePolicyOutput = Schema.Void;

export const putRolePolicyOperation: AwsQueryOperation & {
  readonly input: typeof PutRolePolicyRequest;
  readonly output: typeof PutRolePolicyOutput;
} = {
  name: "PutRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#PutRolePolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: PutRolePolicyRequest,
  output: PutRolePolicyOutput,
  errors: putRolePolicyErrors,
};

export const PutUserPermissionsBoundaryOutput = Schema.Void;

export const putUserPermissionsBoundaryOperation: AwsQueryOperation & {
  readonly input: typeof PutUserPermissionsBoundaryRequest;
  readonly output: typeof PutUserPermissionsBoundaryOutput;
} = {
  name: "PutUserPermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#PutUserPermissionsBoundaryRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: PutUserPermissionsBoundaryRequest,
  output: PutUserPermissionsBoundaryOutput,
  errors: putUserPermissionsBoundaryErrors,
};

export const PutUserPolicyOutput = Schema.Void;

export const putUserPolicyOperation: AwsQueryOperation & {
  readonly input: typeof PutUserPolicyRequest;
  readonly output: typeof PutUserPolicyOutput;
} = {
  name: "PutUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#PutUserPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: PutUserPolicyRequest,
  output: PutUserPolicyOutput,
  errors: putGroupPolicyErrors,
};

export const RejectDelegationRequestOutput = Schema.Void;

export const rejectDelegationRequestOperation: AwsQueryOperation & {
  readonly input: typeof RejectDelegationRequestRequest;
  readonly output: typeof RejectDelegationRequestOutput;
} = {
  name: "RejectDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#RejectDelegationRequestRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: RejectDelegationRequestRequest,
  output: RejectDelegationRequestOutput,
  errors: associateDelegationRequestErrors,
};

export const RemoveClientIDFromOpenIDConnectProviderOutput = Schema.Void;

export const removeClientIDFromOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof RemoveClientIDFromOpenIDConnectProviderRequest;
  readonly output: typeof RemoveClientIDFromOpenIDConnectProviderOutput;
} = {
  name: "RemoveClientIDFromOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#RemoveClientIDFromOpenIDConnectProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: RemoveClientIDFromOpenIDConnectProviderRequest,
  output: RemoveClientIDFromOpenIDConnectProviderOutput,
  errors: associateDelegationRequestErrors,
};

export const RemoveRoleFromInstanceProfileOutput = Schema.Void;

export const removeRoleFromInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof RemoveRoleFromInstanceProfileRequest;
  readonly output: typeof RemoveRoleFromInstanceProfileOutput;
} = {
  name: "RemoveRoleFromInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#RemoveRoleFromInstanceProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: RemoveRoleFromInstanceProfileRequest,
  output: RemoveRoleFromInstanceProfileOutput,
  errors: deleteRolePolicyErrors,
};

export const RemoveUserFromGroupOutput = Schema.Void;

export const removeUserFromGroupOperation: AwsQueryOperation & {
  readonly input: typeof RemoveUserFromGroupRequest;
  readonly output: typeof RemoveUserFromGroupOutput;
} = {
  name: "RemoveUserFromGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#RemoveUserFromGroupRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: RemoveUserFromGroupRequest,
  output: RemoveUserFromGroupOutput,
  errors: addUserToGroupErrors,
};

export const resetServiceSpecificCredentialOperation: AwsQueryOperation & {
  readonly input: typeof ResetServiceSpecificCredentialRequest;
  readonly output: typeof ResetServiceSpecificCredentialResponse;
} = {
  name: "ResetServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ResetServiceSpecificCredentialRequest",
    output: "com.amazonaws.iam#ResetServiceSpecificCredentialResponse",
    shapes: iamQueryShapes,
  },
  input: ResetServiceSpecificCredentialRequest,
  output: ResetServiceSpecificCredentialResponse,
  errors: deleteSSHPublicKeyErrors,
};

export const ResyncMFADeviceOutput = Schema.Void;

export const resyncMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof ResyncMFADeviceRequest;
  readonly output: typeof ResyncMFADeviceOutput;
} = {
  name: "ResyncMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#ResyncMFADeviceRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: ResyncMFADeviceRequest,
  output: ResyncMFADeviceOutput,
  errors: resyncMFADeviceErrors,
};

export const SendDelegationTokenOutput = Schema.Void;

export const sendDelegationTokenOperation: AwsQueryOperation & {
  readonly input: typeof SendDelegationTokenRequest;
  readonly output: typeof SendDelegationTokenOutput;
} = {
  name: "SendDelegationToken",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#SendDelegationTokenRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: SendDelegationTokenRequest,
  output: SendDelegationTokenOutput,
  errors: associateDelegationRequestErrors,
};

export const SetDefaultPolicyVersionOutput = Schema.Void;

export const setDefaultPolicyVersionOperation: AwsQueryOperation & {
  readonly input: typeof SetDefaultPolicyVersionRequest;
  readonly output: typeof SetDefaultPolicyVersionOutput;
} = {
  name: "SetDefaultPolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#SetDefaultPolicyVersionRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: SetDefaultPolicyVersionRequest,
  output: SetDefaultPolicyVersionOutput,
  errors: createServiceLinkedRoleErrors,
};

export const SetSecurityTokenServicePreferencesOutput = Schema.Void;

export const setSecurityTokenServicePreferencesOperation: AwsQueryOperation & {
  readonly input: typeof SetSecurityTokenServicePreferencesRequest;
  readonly output: typeof SetSecurityTokenServicePreferencesOutput;
} = {
  name: "SetSecurityTokenServicePreferences",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#SetSecurityTokenServicePreferencesRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: SetSecurityTokenServicePreferencesRequest,
  output: SetSecurityTokenServicePreferencesOutput,
  errors: getAccountAuthorizationDetailsErrors,
};

export const simulateCustomPolicyOperation: AwsQueryOperation & {
  readonly input: typeof SimulateCustomPolicyRequest;
  readonly output: typeof SimulatePolicyResponse;
} = {
  name: "SimulateCustomPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "EvaluationResults",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#SimulateCustomPolicyRequest",
    output: "com.amazonaws.iam#SimulatePolicyResponse",
    shapes: iamQueryShapes,
  },
  input: SimulateCustomPolicyRequest,
  output: SimulatePolicyResponse,
  errors: simulateCustomPolicyErrors,
};

export const simulatePrincipalPolicyOperation: AwsQueryOperation & {
  readonly input: typeof SimulatePrincipalPolicyRequest;
  readonly output: typeof SimulatePolicyResponse;
} = {
  name: "SimulatePrincipalPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "Marker",
    items: "EvaluationResults",
    pageSize: "MaxItems",
  },
  query: {
    input: "com.amazonaws.iam#SimulatePrincipalPolicyRequest",
    output: "com.amazonaws.iam#SimulatePolicyResponse",
    shapes: iamQueryShapes,
  },
  input: SimulatePrincipalPolicyRequest,
  output: SimulatePolicyResponse,
  errors: simulatePrincipalPolicyErrors,
};

export const TagInstanceProfileOutput = Schema.Void;

export const tagInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof TagInstanceProfileRequest;
  readonly output: typeof TagInstanceProfileOutput;
} = {
  name: "TagInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagInstanceProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagInstanceProfileRequest,
  output: TagInstanceProfileOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagMFADeviceOutput = Schema.Void;

export const tagMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof TagMFADeviceRequest;
  readonly output: typeof TagMFADeviceOutput;
} = {
  name: "TagMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagMFADeviceRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagMFADeviceRequest,
  output: TagMFADeviceOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagOpenIDConnectProviderOutput = Schema.Void;

export const tagOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof TagOpenIDConnectProviderRequest;
  readonly output: typeof TagOpenIDConnectProviderOutput;
} = {
  name: "TagOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagOpenIDConnectProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagOpenIDConnectProviderRequest,
  output: TagOpenIDConnectProviderOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagPolicyOutput = Schema.Void;

export const tagPolicyOperation: AwsQueryOperation & {
  readonly input: typeof TagPolicyRequest;
  readonly output: typeof TagPolicyOutput;
} = {
  name: "TagPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagPolicyRequest,
  output: TagPolicyOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagRoleOutput = Schema.Void;

export const tagRoleOperation: AwsQueryOperation & {
  readonly input: typeof TagRoleRequest;
  readonly output: typeof TagRoleOutput;
} = {
  name: "TagRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagRoleRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagRoleRequest,
  output: TagRoleOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagSAMLProviderOutput = Schema.Void;

export const tagSAMLProviderOperation: AwsQueryOperation & {
  readonly input: typeof TagSAMLProviderRequest;
  readonly output: typeof TagSAMLProviderOutput;
} = {
  name: "TagSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagSAMLProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagSAMLProviderRequest,
  output: TagSAMLProviderOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagServerCertificateOutput = Schema.Void;

export const tagServerCertificateOperation: AwsQueryOperation & {
  readonly input: typeof TagServerCertificateRequest;
  readonly output: typeof TagServerCertificateOutput;
} = {
  name: "TagServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagServerCertificateRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagServerCertificateRequest,
  output: TagServerCertificateOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const TagUserOutput = Schema.Void;

export const tagUserOperation: AwsQueryOperation & {
  readonly input: typeof TagUserRequest;
  readonly output: typeof TagUserOutput;
} = {
  name: "TagUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#TagUserRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: TagUserRequest,
  output: TagUserOutput,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const UntagInstanceProfileOutput = Schema.Void;

export const untagInstanceProfileOperation: AwsQueryOperation & {
  readonly input: typeof UntagInstanceProfileRequest;
  readonly output: typeof UntagInstanceProfileOutput;
} = {
  name: "UntagInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagInstanceProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagInstanceProfileRequest,
  output: UntagInstanceProfileOutput,
  errors: associateDelegationRequestErrors,
};

export const UntagMFADeviceOutput = Schema.Void;

export const untagMFADeviceOperation: AwsQueryOperation & {
  readonly input: typeof UntagMFADeviceRequest;
  readonly output: typeof UntagMFADeviceOutput;
} = {
  name: "UntagMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagMFADeviceRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagMFADeviceRequest,
  output: UntagMFADeviceOutput,
  errors: associateDelegationRequestErrors,
};

export const UntagOpenIDConnectProviderOutput = Schema.Void;

export const untagOpenIDConnectProviderOperation: AwsQueryOperation & {
  readonly input: typeof UntagOpenIDConnectProviderRequest;
  readonly output: typeof UntagOpenIDConnectProviderOutput;
} = {
  name: "UntagOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagOpenIDConnectProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagOpenIDConnectProviderRequest,
  output: UntagOpenIDConnectProviderOutput,
  errors: associateDelegationRequestErrors,
};

export const UntagPolicyOutput = Schema.Void;

export const untagPolicyOperation: AwsQueryOperation & {
  readonly input: typeof UntagPolicyRequest;
  readonly output: typeof UntagPolicyOutput;
} = {
  name: "UntagPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagPolicyRequest,
  output: UntagPolicyOutput,
  errors: associateDelegationRequestErrors,
};

export const UntagRoleOutput = Schema.Void;

export const untagRoleOperation: AwsQueryOperation & {
  readonly input: typeof UntagRoleRequest;
  readonly output: typeof UntagRoleOutput;
} = {
  name: "UntagRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagRoleRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagRoleRequest,
  output: UntagRoleOutput,
  errors: acceptDelegationRequestErrors,
};

export const UntagSAMLProviderOutput = Schema.Void;

export const untagSAMLProviderOperation: AwsQueryOperation & {
  readonly input: typeof UntagSAMLProviderRequest;
  readonly output: typeof UntagSAMLProviderOutput;
} = {
  name: "UntagSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagSAMLProviderRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagSAMLProviderRequest,
  output: UntagSAMLProviderOutput,
  errors: associateDelegationRequestErrors,
};

export const UntagServerCertificateOutput = Schema.Void;

export const untagServerCertificateOperation: AwsQueryOperation & {
  readonly input: typeof UntagServerCertificateRequest;
  readonly output: typeof UntagServerCertificateOutput;
} = {
  name: "UntagServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagServerCertificateRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagServerCertificateRequest,
  output: UntagServerCertificateOutput,
  errors: associateDelegationRequestErrors,
};

export const UntagUserOutput = Schema.Void;

export const untagUserOperation: AwsQueryOperation & {
  readonly input: typeof UntagUserRequest;
  readonly output: typeof UntagUserOutput;
} = {
  name: "UntagUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UntagUserRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UntagUserRequest,
  output: UntagUserOutput,
  errors: acceptDelegationRequestErrors,
};

export const UpdateAccessKeyOutput = Schema.Void;

export const updateAccessKeyOperation: AwsQueryOperation & {
  readonly input: typeof UpdateAccessKeyRequest;
  readonly output: typeof UpdateAccessKeyOutput;
} = {
  name: "UpdateAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateAccessKeyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateAccessKeyRequest,
  output: UpdateAccessKeyOutput,
  errors: createServiceLinkedRoleErrors,
};

export const UpdateAccountPasswordPolicyOutput = Schema.Void;

export const updateAccountPasswordPolicyOperation: AwsQueryOperation & {
  readonly input: typeof UpdateAccountPasswordPolicyRequest;
  readonly output: typeof UpdateAccountPasswordPolicyOutput;
} = {
  name: "UpdateAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateAccountPasswordPolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateAccountPasswordPolicyRequest,
  output: UpdateAccountPasswordPolicyOutput,
  errors: putGroupPolicyErrors,
};

export const UpdateAssumeRolePolicyOutput = Schema.Void;

export const updateAssumeRolePolicyOperation: AwsQueryOperation & {
  readonly input: typeof UpdateAssumeRolePolicyRequest;
  readonly output: typeof UpdateAssumeRolePolicyOutput;
} = {
  name: "UpdateAssumeRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateAssumeRolePolicyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateAssumeRolePolicyRequest,
  output: UpdateAssumeRolePolicyOutput,
  errors: putRolePolicyErrors,
};

export const UpdateDelegationRequestOutput = Schema.Void;

export const updateDelegationRequestOperation: AwsQueryOperation & {
  readonly input: typeof UpdateDelegationRequestRequest;
  readonly output: typeof UpdateDelegationRequestOutput;
} = {
  name: "UpdateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateDelegationRequestRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateDelegationRequestRequest,
  output: UpdateDelegationRequestOutput,
  errors: associateDelegationRequestErrors,
};

export const UpdateGroupOutput = Schema.Void;

export const updateGroupOperation: AwsQueryOperation & {
  readonly input: typeof UpdateGroupRequest;
  readonly output: typeof UpdateGroupOutput;
} = {
  name: "UpdateGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateGroupRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateGroupRequest,
  output: UpdateGroupOutput,
  errors: createGroupErrors,
};

export const UpdateLoginProfileOutput = Schema.Void;

export const updateLoginProfileOperation: AwsQueryOperation & {
  readonly input: typeof UpdateLoginProfileRequest;
  readonly output: typeof UpdateLoginProfileOutput;
} = {
  name: "UpdateLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateLoginProfileRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateLoginProfileRequest,
  output: UpdateLoginProfileOutput,
  errors: updateLoginProfileErrors,
};

export const UpdateOpenIDConnectProviderThumbprintOutput = Schema.Void;

export const updateOpenIDConnectProviderThumbprintOperation: AwsQueryOperation & {
  readonly input: typeof UpdateOpenIDConnectProviderThumbprintRequest;
  readonly output: typeof UpdateOpenIDConnectProviderThumbprintOutput;
} = {
  name: "UpdateOpenIDConnectProviderThumbprint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateOpenIDConnectProviderThumbprintRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateOpenIDConnectProviderThumbprintRequest,
  output: UpdateOpenIDConnectProviderThumbprintOutput,
  errors: associateDelegationRequestErrors,
};

export const updateRoleOperation: AwsQueryOperation & {
  readonly input: typeof UpdateRoleRequest;
  readonly output: typeof UpdateRoleResponse;
} = {
  name: "UpdateRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateRoleRequest",
    output: "com.amazonaws.iam#UpdateRoleResponse",
    shapes: iamQueryShapes,
  },
  input: UpdateRoleRequest,
  output: UpdateRoleResponse,
  errors: deleteRolePermissionsBoundaryErrors,
};

export const updateRoleDescriptionOperation: AwsQueryOperation & {
  readonly input: typeof UpdateRoleDescriptionRequest;
  readonly output: typeof UpdateRoleDescriptionResponse;
} = {
  name: "UpdateRoleDescription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateRoleDescriptionRequest",
    output: "com.amazonaws.iam#UpdateRoleDescriptionResponse",
    shapes: iamQueryShapes,
  },
  input: UpdateRoleDescriptionRequest,
  output: UpdateRoleDescriptionResponse,
  errors: deleteRolePermissionsBoundaryErrors,
};

export const updateSAMLProviderOperation: AwsQueryOperation & {
  readonly input: typeof UpdateSAMLProviderRequest;
  readonly output: typeof UpdateSAMLProviderResponse;
} = {
  name: "UpdateSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateSAMLProviderRequest",
    output: "com.amazonaws.iam#UpdateSAMLProviderResponse",
    shapes: iamQueryShapes,
  },
  input: UpdateSAMLProviderRequest,
  output: UpdateSAMLProviderResponse,
  errors: addClientIDToOpenIDConnectProviderErrors,
};

export const UpdateSSHPublicKeyOutput = Schema.Void;

export const updateSSHPublicKeyOperation: AwsQueryOperation & {
  readonly input: typeof UpdateSSHPublicKeyRequest;
  readonly output: typeof UpdateSSHPublicKeyOutput;
} = {
  name: "UpdateSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateSSHPublicKeyRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateSSHPublicKeyRequest,
  output: UpdateSSHPublicKeyOutput,
  errors: generateServiceLastAccessedDetailsErrors,
};

export const UpdateServerCertificateOutput = Schema.Void;

export const updateServerCertificateOperation: AwsQueryOperation & {
  readonly input: typeof UpdateServerCertificateRequest;
  readonly output: typeof UpdateServerCertificateOutput;
} = {
  name: "UpdateServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateServerCertificateRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateServerCertificateRequest,
  output: UpdateServerCertificateOutput,
  errors: createGroupErrors,
};

export const UpdateServiceSpecificCredentialOutput = Schema.Void;

export const updateServiceSpecificCredentialOperation: AwsQueryOperation & {
  readonly input: typeof UpdateServiceSpecificCredentialRequest;
  readonly output: typeof UpdateServiceSpecificCredentialOutput;
} = {
  name: "UpdateServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateServiceSpecificCredentialRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateServiceSpecificCredentialRequest,
  output: UpdateServiceSpecificCredentialOutput,
  errors: deleteSSHPublicKeyErrors,
};

export const UpdateSigningCertificateOutput = Schema.Void;

export const updateSigningCertificateOperation: AwsQueryOperation & {
  readonly input: typeof UpdateSigningCertificateRequest;
  readonly output: typeof UpdateSigningCertificateOutput;
} = {
  name: "UpdateSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateSigningCertificateRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateSigningCertificateRequest,
  output: UpdateSigningCertificateOutput,
  errors: createServiceLinkedRoleErrors,
};

export const UpdateUserOutput = Schema.Void;

export const updateUserOperation: AwsQueryOperation & {
  readonly input: typeof UpdateUserRequest;
  readonly output: typeof UpdateUserOutput;
} = {
  name: "UpdateUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UpdateUserRequest",
    output: "smithy.api#Unit",
    shapes: iamQueryShapes,
  },
  input: UpdateUserRequest,
  output: UpdateUserOutput,
  errors: updateUserErrors,
};

export const uploadSSHPublicKeyOperation: AwsQueryOperation & {
  readonly input: typeof UploadSSHPublicKeyRequest;
  readonly output: typeof UploadSSHPublicKeyResponse;
} = {
  name: "UploadSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UploadSSHPublicKeyRequest",
    output: "com.amazonaws.iam#UploadSSHPublicKeyResponse",
    shapes: iamQueryShapes,
  },
  input: UploadSSHPublicKeyRequest,
  output: UploadSSHPublicKeyResponse,
  errors: uploadSSHPublicKeyErrors,
};

export const uploadServerCertificateOperation: AwsQueryOperation & {
  readonly input: typeof UploadServerCertificateRequest;
  readonly output: typeof UploadServerCertificateResponse;
} = {
  name: "UploadServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UploadServerCertificateRequest",
    output: "com.amazonaws.iam#UploadServerCertificateResponse",
    shapes: iamQueryShapes,
  },
  input: UploadServerCertificateRequest,
  output: UploadServerCertificateResponse,
  errors: uploadServerCertificateErrors,
};

export const uploadSigningCertificateOperation: AwsQueryOperation & {
  readonly input: typeof UploadSigningCertificateRequest;
  readonly output: typeof UploadSigningCertificateResponse;
} = {
  name: "UploadSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  query: {
    input: "com.amazonaws.iam#UploadSigningCertificateRequest",
    output: "com.amazonaws.iam#UploadSigningCertificateResponse",
    shapes: iamQueryShapes,
  },
  input: UploadSigningCertificateRequest,
  output: UploadSigningCertificateResponse,
  errors: uploadSigningCertificateErrors,
};

export const iamOperations = {
  AcceptDelegationRequest: acceptDelegationRequestOperation,
  AcquireRole: acquireRoleOperation,
  AddClientIDToOpenIDConnectProvider:
    addClientIDToOpenIDConnectProviderOperation,
  AddRoleToInstanceProfile: addRoleToInstanceProfileOperation,
  AddUserToGroup: addUserToGroupOperation,
  AssociateDelegationRequest: associateDelegationRequestOperation,
  AttachGroupPolicy: attachGroupPolicyOperation,
  AttachRolePolicy: attachRolePolicyOperation,
  AttachUserPolicy: attachUserPolicyOperation,
  ChangePassword: changePasswordOperation,
  CreateAccessKey: createAccessKeyOperation,
  CreateAccountAlias: createAccountAliasOperation,
  CreateDelegationRequest: createDelegationRequestOperation,
  CreateGroup: createGroupOperation,
  CreateInstanceProfile: createInstanceProfileOperation,
  CreateLoginProfile: createLoginProfileOperation,
  CreateOpenIDConnectProvider: createOpenIDConnectProviderOperation,
  CreatePolicy: createPolicyOperation,
  CreatePolicyVersion: createPolicyVersionOperation,
  CreateRole: createRoleOperation,
  CreateSAMLProvider: createSAMLProviderOperation,
  CreateServiceLinkedRole: createServiceLinkedRoleOperation,
  CreateServiceSpecificCredential: createServiceSpecificCredentialOperation,
  CreateUser: createUserOperation,
  CreateVirtualMFADevice: createVirtualMFADeviceOperation,
  DeactivateMFADevice: deactivateMFADeviceOperation,
  DeleteAccessKey: deleteAccessKeyOperation,
  DeleteAccountAlias: deleteAccountAliasOperation,
  DeleteAccountPasswordPolicy: deleteAccountPasswordPolicyOperation,
  DeleteGroup: deleteGroupOperation,
  DeleteGroupPolicy: deleteGroupPolicyOperation,
  DeleteInstanceProfile: deleteInstanceProfileOperation,
  DeleteLoginProfile: deleteLoginProfileOperation,
  DeleteOpenIDConnectProvider: deleteOpenIDConnectProviderOperation,
  DeletePolicy: deletePolicyOperation,
  DeletePolicyVersion: deletePolicyVersionOperation,
  DeleteRole: deleteRoleOperation,
  DeleteRolePermissionsBoundary: deleteRolePermissionsBoundaryOperation,
  DeleteRolePolicy: deleteRolePolicyOperation,
  DeleteSAMLProvider: deleteSAMLProviderOperation,
  DeleteSSHPublicKey: deleteSSHPublicKeyOperation,
  DeleteServerCertificate: deleteServerCertificateOperation,
  DeleteServiceLinkedRole: deleteServiceLinkedRoleOperation,
  DeleteServiceSpecificCredential: deleteServiceSpecificCredentialOperation,
  DeleteSigningCertificate: deleteSigningCertificateOperation,
  DeleteUser: deleteUserOperation,
  DeleteUserPermissionsBoundary: deleteUserPermissionsBoundaryOperation,
  DeleteUserPolicy: deleteUserPolicyOperation,
  DeleteVirtualMFADevice: deleteVirtualMFADeviceOperation,
  DetachGroupPolicy: detachGroupPolicyOperation,
  DetachRolePolicy: detachRolePolicyOperation,
  DetachUserPolicy: detachUserPolicyOperation,
  DisableOrganizationsRootCredentialsManagement:
    disableOrganizationsRootCredentialsManagementOperation,
  DisableOrganizationsRootSessions: disableOrganizationsRootSessionsOperation,
  DisableOutboundWebIdentityFederation:
    disableOutboundWebIdentityFederationOperation,
  EnableMFADevice: enableMFADeviceOperation,
  EnableOrganizationsRootCredentialsManagement:
    enableOrganizationsRootCredentialsManagementOperation,
  EnableOrganizationsRootSessions: enableOrganizationsRootSessionsOperation,
  EnableOutboundWebIdentityFederation:
    enableOutboundWebIdentityFederationOperation,
  GenerateCredentialReport: generateCredentialReportOperation,
  GenerateOrganizationsAccessReport: generateOrganizationsAccessReportOperation,
  GenerateServiceLastAccessedDetails:
    generateServiceLastAccessedDetailsOperation,
  GetAccessKeyLastUsed: getAccessKeyLastUsedOperation,
  GetAccountAuthorizationDetails: getAccountAuthorizationDetailsOperation,
  GetAccountPasswordPolicy: getAccountPasswordPolicyOperation,
  GetAccountProperties: getAccountPropertiesOperation,
  GetAccountSummary: getAccountSummaryOperation,
  GetContextKeysForCustomPolicy: getContextKeysForCustomPolicyOperation,
  GetContextKeysForPrincipalPolicy: getContextKeysForPrincipalPolicyOperation,
  GetCredentialReport: getCredentialReportOperation,
  GetDelegationRequest: getDelegationRequestOperation,
  GetGroup: getGroupOperation,
  GetGroupPolicy: getGroupPolicyOperation,
  GetHumanReadableSummary: getHumanReadableSummaryOperation,
  GetInstanceProfile: getInstanceProfileOperation,
  GetLoginProfile: getLoginProfileOperation,
  GetMFADevice: getMFADeviceOperation,
  GetOpenIDConnectProvider: getOpenIDConnectProviderOperation,
  GetOrganizationsAccessReport: getOrganizationsAccessReportOperation,
  GetOutboundWebIdentityFederationInfo:
    getOutboundWebIdentityFederationInfoOperation,
  GetPolicy: getPolicyOperation,
  GetPolicyVersion: getPolicyVersionOperation,
  GetRole: getRoleOperation,
  GetRolePolicy: getRolePolicyOperation,
  GetRoleTemplateVersion: getRoleTemplateVersionOperation,
  GetSAMLProvider: getSAMLProviderOperation,
  GetSSHPublicKey: getSSHPublicKeyOperation,
  GetServerCertificate: getServerCertificateOperation,
  GetServiceLastAccessedDetails: getServiceLastAccessedDetailsOperation,
  GetServiceLastAccessedDetailsWithEntities:
    getServiceLastAccessedDetailsWithEntitiesOperation,
  GetServiceLinkedRoleDeletionStatus:
    getServiceLinkedRoleDeletionStatusOperation,
  GetUser: getUserOperation,
  GetUserPolicy: getUserPolicyOperation,
  ListAccessKeys: listAccessKeysOperation,
  ListAccountAliases: listAccountAliasesOperation,
  ListAttachedGroupPolicies: listAttachedGroupPoliciesOperation,
  ListAttachedRolePolicies: listAttachedRolePoliciesOperation,
  ListAttachedUserPolicies: listAttachedUserPoliciesOperation,
  ListDelegationRequests: listDelegationRequestsOperation,
  ListEntitiesForPolicy: listEntitiesForPolicyOperation,
  ListGroupPolicies: listGroupPoliciesOperation,
  ListGroups: listGroupsOperation,
  ListGroupsForUser: listGroupsForUserOperation,
  ListInstanceProfileTags: listInstanceProfileTagsOperation,
  ListInstanceProfiles: listInstanceProfilesOperation,
  ListInstanceProfilesForRole: listInstanceProfilesForRoleOperation,
  ListMFADeviceTags: listMFADeviceTagsOperation,
  ListMFADevices: listMFADevicesOperation,
  ListOpenIDConnectProviderTags: listOpenIDConnectProviderTagsOperation,
  ListOpenIDConnectProviders: listOpenIDConnectProvidersOperation,
  ListOrganizationsFeatures: listOrganizationsFeaturesOperation,
  ListPolicies: listPoliciesOperation,
  ListPoliciesGrantingServiceAccess: listPoliciesGrantingServiceAccessOperation,
  ListPolicyTags: listPolicyTagsOperation,
  ListPolicyVersions: listPolicyVersionsOperation,
  ListRolePolicies: listRolePoliciesOperation,
  ListRoleTags: listRoleTagsOperation,
  ListRoles: listRolesOperation,
  ListSAMLProviderTags: listSAMLProviderTagsOperation,
  ListSAMLProviders: listSAMLProvidersOperation,
  ListSSHPublicKeys: listSSHPublicKeysOperation,
  ListServerCertificateTags: listServerCertificateTagsOperation,
  ListServerCertificates: listServerCertificatesOperation,
  ListServiceSpecificCredentials: listServiceSpecificCredentialsOperation,
  ListSigningCertificates: listSigningCertificatesOperation,
  ListUserPolicies: listUserPoliciesOperation,
  ListUserTags: listUserTagsOperation,
  ListUsers: listUsersOperation,
  ListVirtualMFADevices: listVirtualMFADevicesOperation,
  PutAccountProperties: putAccountPropertiesOperation,
  PutGroupPolicy: putGroupPolicyOperation,
  PutRolePermissionsBoundary: putRolePermissionsBoundaryOperation,
  PutRolePolicy: putRolePolicyOperation,
  PutUserPermissionsBoundary: putUserPermissionsBoundaryOperation,
  PutUserPolicy: putUserPolicyOperation,
  RejectDelegationRequest: rejectDelegationRequestOperation,
  RemoveClientIDFromOpenIDConnectProvider:
    removeClientIDFromOpenIDConnectProviderOperation,
  RemoveRoleFromInstanceProfile: removeRoleFromInstanceProfileOperation,
  RemoveUserFromGroup: removeUserFromGroupOperation,
  ResetServiceSpecificCredential: resetServiceSpecificCredentialOperation,
  ResyncMFADevice: resyncMFADeviceOperation,
  SendDelegationToken: sendDelegationTokenOperation,
  SetDefaultPolicyVersion: setDefaultPolicyVersionOperation,
  SetSecurityTokenServicePreferences:
    setSecurityTokenServicePreferencesOperation,
  SimulateCustomPolicy: simulateCustomPolicyOperation,
  SimulatePrincipalPolicy: simulatePrincipalPolicyOperation,
  TagInstanceProfile: tagInstanceProfileOperation,
  TagMFADevice: tagMFADeviceOperation,
  TagOpenIDConnectProvider: tagOpenIDConnectProviderOperation,
  TagPolicy: tagPolicyOperation,
  TagRole: tagRoleOperation,
  TagSAMLProvider: tagSAMLProviderOperation,
  TagServerCertificate: tagServerCertificateOperation,
  TagUser: tagUserOperation,
  UntagInstanceProfile: untagInstanceProfileOperation,
  UntagMFADevice: untagMFADeviceOperation,
  UntagOpenIDConnectProvider: untagOpenIDConnectProviderOperation,
  UntagPolicy: untagPolicyOperation,
  UntagRole: untagRoleOperation,
  UntagSAMLProvider: untagSAMLProviderOperation,
  UntagServerCertificate: untagServerCertificateOperation,
  UntagUser: untagUserOperation,
  UpdateAccessKey: updateAccessKeyOperation,
  UpdateAccountPasswordPolicy: updateAccountPasswordPolicyOperation,
  UpdateAssumeRolePolicy: updateAssumeRolePolicyOperation,
  UpdateDelegationRequest: updateDelegationRequestOperation,
  UpdateGroup: updateGroupOperation,
  UpdateLoginProfile: updateLoginProfileOperation,
  UpdateOpenIDConnectProviderThumbprint:
    updateOpenIDConnectProviderThumbprintOperation,
  UpdateRole: updateRoleOperation,
  UpdateRoleDescription: updateRoleDescriptionOperation,
  UpdateSAMLProvider: updateSAMLProviderOperation,
  UpdateSSHPublicKey: updateSSHPublicKeyOperation,
  UpdateServerCertificate: updateServerCertificateOperation,
  UpdateServiceSpecificCredential: updateServiceSpecificCredentialOperation,
  UpdateSigningCertificate: updateSigningCertificateOperation,
  UpdateUser: updateUserOperation,
  UploadSSHPublicKey: uploadSSHPublicKeyOperation,
  UploadServerCertificate: uploadServerCertificateOperation,
  UploadSigningCertificate: uploadSigningCertificateOperation,
};

export const iamService: AwsServiceDefinition = {
  service: "com.amazonaws.iam#AWSIdentityManagementV20100508",
  version: "2010-05-08",
  protocol: "awsQuery",
  signingName: "iam",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://iam.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://iam.{region}.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["cn-northwest-1", "aws-cn-global"],
        url: "https://iam.cn-north-1.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://iam.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://iam.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f-global", "us-isof-east-1"],
        url: "https://iam.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://iam.{region}.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam.{region}.amazonaws.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://iam-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-fips.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://iam-fips.{region}.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-iso-west-1", "aws-iso-global"],
        url: "https://iam-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["us-isob-east-1"],
        url: "https://iam-fips.{region}.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://iam-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-fips.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-fips.amazonaws.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://iam.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam.global.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam.global.api.amazonwebservices.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://iam-fips.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://iam.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-fips.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-fips.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-fips.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-fips.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-fips.api.amazonwebservices.eu",
        signingRegion: "eusc-de-east-1",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  xmlNamespace: "https://iam.amazonaws.com/doc/2010-05-08/",
};

/** The makeIAMClient Effect gives callers access to IAM with the region and credentials configured in their AWS runtime. */
export const makeIAMClient = Effect.gen(function* () {
  const aws = yield* AwsClient;

  const bindOperation = aws.bindOperation(iamService);
  const bindOperationPages = aws.bindOperationPages(iamService);

  return {
    /** Accepts a delegation request, granting the requested temporary access. Success means AWS accepted the request. */
    acceptDelegationRequest: bindOperation(acceptDelegationRequestOperation),
    /** Creates an IAM role from the specified role template. The new role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. */
    acquireRole: bindOperation(acquireRoleOperation),
    /** Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource. Success means AWS accepted the request. */
    addClientIDToOpenIDConnectProvider: bindOperation(
      addClientIDToOpenIDConnectProviderOperation,
    ),
    /** Adds the specified IAM role to the specified instance profile. An instance profile can contain only one role, and this quota cannot be increased. You can remove the existing role and then add a different role to an instance profile. You must then wait for the change to appear across all of Amazon Web Services because of eventual consistency. To force the change, you must disassociate the instance profile and then associate the instance profile, or you can stop your instance and then restart it. Success means AWS accepted the request. */
    addRoleToInstanceProfile: bindOperation(addRoleToInstanceProfileOperation),
    /** Adds the specified user to the specified group. Success means AWS accepted the request. */
    addUserToGroup: bindOperation(addUserToGroupOperation),
    /** Associates a delegation request with the current identity. Success means AWS accepted the request. */
    associateDelegationRequest: bindOperation(
      associateDelegationRequestOperation,
    ),
    /** Attaches the specified managed policy to the specified IAM group. Success means AWS accepted the request. */
    attachGroupPolicy: bindOperation(attachGroupPolicyOperation),
    /** Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. Success means AWS accepted the request. */
    attachRolePolicy: bindOperation(attachRolePolicyOperation),
    /** Attaches the specified managed policy to the specified user. Success means AWS accepted the request. */
    attachUserPolicy: bindOperation(attachUserPolicyOperation),
    /** Changes the password of the IAM user who is calling this operation. This operation can be performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in the Amazon Web Services Management Console. The Amazon Web Services account root user password is not affected by this operation. Success means AWS accepted the request. */
    changePassword: bindOperation(changePasswordOperation),
    /** Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services access key ID for the specified user. The default status for new keys is Active. */
    createAccessKey: bindOperation(createAccessKeyOperation),
    /** Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
    createAccountAlias: bindOperation(createAccountAliasOperation),
    /** Creates an IAM delegation request for temporary access delegation. */
    createDelegationRequest: bindOperation(createDelegationRequestOperation),
    /** Creates a new group. */
    createGroup: bindOperation(createGroupOperation),
    /** Creates a new instance profile. For information about instance profiles, see Using roles for applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User Guide. */
    createInstanceProfile: bindOperation(createInstanceProfileOperation),
    /** Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console. */
    createLoginProfile: bindOperation(createLoginProfileOperation),
    /** Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect (OIDC). */
    createOpenIDConnectProvider: bindOperation(
      createOpenIDConnectProviderOperation,
    ),
    /** Creates a new managed policy for your Amazon Web Services account. */
    createPolicy: bindOperation(createPolicyOperation),
    /** Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using DeletePolicyVersion before you create a new version. */
    createPolicyVersion: bindOperation(createPolicyVersionOperation),
    /** Creates a new role for your Amazon Web Services account. */
    createRole: bindOperation(createRoleOperation),
    /** Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. */
    createSAMLProvider: bindOperation(createSAMLProviderOperation),
    /** Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see Using service-linked roles in the IAM User Guide. */
    createServiceLinkedRole: bindOperation(createServiceLinkedRoleOperation),
    /** Generates a set of credentials consisting of a user name and password that can be used to access the service specified in the request. These credentials are generated by IAM, and can be used only for the specified service. */
    createServiceSpecificCredential: bindOperation(
      createServiceSpecificCredentialOperation,
    ),
    /** Creates a new IAM user for your Amazon Web Services account. */
    createUser: bindOperation(createUserOperation),
    /** Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide. */
    createVirtualMFADevice: bindOperation(createVirtualMFADeviceOperation),
    /** Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled. Success means AWS accepted the request. */
    deactivateMFADevice: bindOperation(deactivateMFADeviceOperation),
    /** Deletes the access key pair associated with the specified IAM user. Success means AWS accepted the request. */
    deleteAccessKey: bindOperation(deleteAccessKeyOperation),
    /** Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide. Success means AWS accepted the request. */
    deleteAccountAlias: bindOperation(deleteAccountAliasOperation),
    /** Deletes the password policy for the Amazon Web Services account. There are no parameters. Success means AWS accepted the request. */
    deleteAccountPasswordPolicy: bindOperation(
      deleteAccountPasswordPolicyOperation,
    ),
    /** Deletes the specified IAM group. The group must not contain any users or have any attached policies. Success means AWS accepted the request. */
    deleteGroup: bindOperation(deleteGroupOperation),
    /** Deletes the specified inline policy that is embedded in the specified IAM group. Success means AWS accepted the request. */
    deleteGroupPolicy: bindOperation(deleteGroupPolicyOperation),
    /** Deletes the specified instance profile. The instance profile must not have an associated role. Success means AWS accepted the request. */
    deleteInstanceProfile: bindOperation(deleteInstanceProfileOperation),
    /** Deletes the password for the specified IAM user or root user, For more information, see Managing passwords for IAM users. Success means AWS accepted the request. */
    deleteLoginProfile: bindOperation(deleteLoginProfileOperation),
    /** Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Success means AWS accepted the request. */
    deleteOpenIDConnectProvider: bindOperation(
      deleteOpenIDConnectProviderOperation,
    ),
    /** Deletes the specified managed policy. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation),
    /** Deletes the specified version from the specified managed policy. Success means AWS accepted the request. */
    deletePolicyVersion: bindOperation(deletePolicyVersionOperation),
    /** Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete a role programmatically, you must delete the items attached to the role manually, or the deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a role, remove the following attached items: Success means AWS accepted the request. */
    deleteRole: bindOperation(deleteRoleOperation),
    /** Deletes the permissions boundary for the specified IAM role. Success means AWS accepted the request. */
    deleteRolePermissionsBoundary: bindOperation(
      deleteRolePermissionsBoundaryOperation,
    ),
    /** Deletes the specified inline policy that is embedded in the specified IAM role. Success means AWS accepted the request. */
    deleteRolePolicy: bindOperation(deleteRolePolicyOperation),
    /** Deletes a SAML provider resource in IAM. Success means AWS accepted the request. */
    deleteSAMLProvider: bindOperation(deleteSAMLProviderOperation),
    /** Deletes the specified SSH public key. Success means AWS accepted the request. */
    deleteSSHPublicKey: bindOperation(deleteSSHPublicKeyOperation),
    /** Deletes the specified server certificate. Success means AWS accepted the request. */
    deleteServerCertificate: bindOperation(deleteServerCertificateOperation),
    /** Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use to check the status of the deletion. Before you call this operation, confirm that the role has no active sessions and that any resources used by the role in the linked service are deleted. If you call this operation more than once for the same service-linked role and an earlier deletion task is not complete, then the DeletionTaskId of the earlier request is returned. */
    deleteServiceLinkedRole: bindOperation(deleteServiceLinkedRoleOperation),
    /** Deletes the specified service-specific credential. Success means AWS accepted the request. */
    deleteServiceSpecificCredential: bindOperation(
      deleteServiceSpecificCredentialOperation,
    ),
    /** Deletes a signing certificate associated with the specified IAM user. Success means AWS accepted the request. */
    deleteSigningCertificate: bindOperation(deleteSigningCertificateOperation),
    /** Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you delete a user programmatically, you must delete the items attached to the user manually, or the deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a user, remove the following items: Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation),
    /** Deletes the permissions boundary for the specified IAM user. Success means AWS accepted the request. */
    deleteUserPermissionsBoundary: bindOperation(
      deleteUserPermissionsBoundaryOperation,
    ),
    /** Deletes the specified inline policy that is embedded in the specified IAM user. Success means AWS accepted the request. */
    deleteUserPolicy: bindOperation(deleteUserPolicyOperation),
    /** Deletes a virtual MFA device. Success means AWS accepted the request. */
    deleteVirtualMFADevice: bindOperation(deleteVirtualMFADeviceOperation),
    /** Removes the specified managed policy from the specified IAM group. Success means AWS accepted the request. */
    detachGroupPolicy: bindOperation(detachGroupPolicyOperation),
    /** Removes the specified managed policy from the specified role. Success means AWS accepted the request. */
    detachRolePolicy: bindOperation(detachRolePolicyOperation),
    /** Removes the specified managed policy from the specified user. Success means AWS accepted the request. */
    detachUserPolicy: bindOperation(detachUserPolicyOperation),
    /** Disables the management of privileged root user credentials across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer manage root user credentials for member accounts in your organization. */
    disableOrganizationsRootCredentialsManagement: bindOperation(
      disableOrganizationsRootCredentialsManagementOperation,
    ),
    /** Disables root user sessions for privileged tasks across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer perform privileged tasks on member accounts in your organization. */
    disableOrganizationsRootSessions: bindOperation(
      disableOrganizationsRootSessionsOperation,
    ),
    /** Disables the outbound identity federation feature for your Amazon Web Services account. When disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for authentication with external services. This operation does not affect tokens that were issued before the feature was disabled. Success means AWS accepted the request. */
    disableOutboundWebIdentityFederation: bindOperation(
      disableOutboundWebIdentityFederationOperation,
    ),
    /** Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device. Success means AWS accepted the request. */
    enableMFADevice: bindOperation(enableMFADeviceOperation),
    /** Enables the management of privileged root user credentials across member accounts in your organization. When you enable root credentials management for centralized root access, the management account and the delegated administrator for IAM can manage root user credentials for member accounts in your organization. */
    enableOrganizationsRootCredentialsManagement: bindOperation(
      enableOrganizationsRootCredentialsManagementOperation,
    ),
    /** Allows the management account or delegated administrator to perform privileged tasks on member accounts in your organization. For more information, see Centrally manage root access for member accounts in the Identity and Access Management User Guide. */
    enableOrganizationsRootSessions: bindOperation(
      enableOrganizationsRootSessionsOperation,
    ),
    /** Enables the outbound identity federation feature for your Amazon Web Services account. When enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for secure authentication with external services. This operation also generates a unique issuer URL for your Amazon Web Services account. */
    enableOutboundWebIdentityFederation: bindOperation(
      enableOutboundWebIdentityFederationOperation,
    ),
    /** Generates a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
    generateCredentialReport: bindOperation(generateCredentialReportOperation),
    /** Generates a report for service last accessed data for Organizations. You can generate a report for any entities (organization root, organizational unit, or account) or policies in your organization. */
    generateOrganizationsAccessReport: bindOperation(
      generateOrganizationsAccessReportOperation,
    ),
    /** Generates a report that includes details about when an IAM resource (user, group, role, or policy) was last used in an attempt to access Amazon Web Services services. Recent activity usually appears within four hours. IAM reports activity for at least the last 400 days, or less if your Region began supporting this feature within the last year. For more information, see Regions where data is tracked. For more information about services and actions for which action last accessed information is displayed, see IAM action last accessed information services and actions. */
    generateServiceLastAccessedDetails: bindOperation(
      generateServiceLastAccessedDetailsOperation,
    ),
    /** Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key. */
    getAccessKeyLastUsed: bindOperation(getAccessKeyLastUsedOperation),
    /** Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account. This call returns one page. Use getAccountAuthorizationDetailsPages to read subsequent pages. */
    getAccountAuthorizationDetails: bindOperation(
      getAccountAuthorizationDetailsOperation,
    ),
    /** Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see Managing an IAM password policy. */
    getAccountPasswordPolicy: bindOperation(getAccountPasswordPolicyOperation),
    /** Retrieves the account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
    getAccountProperties: bindOperation(getAccountPropertiesOperation),
    /** Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account. */
    getAccountSummary: bindOperation(getAccountSummaryOperation),
    /** Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. */
    getContextKeysForCustomPolicy: bindOperation(
      getContextKeysForCustomPolicyOperation,
    ),
    /** Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of. */
    getContextKeysForPrincipalPolicy: bindOperation(
      getContextKeysForPrincipalPolicyOperation,
    ),
    /** Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide. */
    getCredentialReport: bindOperation(getCredentialReportOperation),
    /** Retrieves information about a specific delegation request. */
    getDelegationRequest: bindOperation(getDelegationRequestOperation),
    /** Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the MaxItems and Marker parameters. This call returns one page. Use getGroupPages to read subsequent pages. */
    getGroup: bindOperation(getGroupOperation),
    /** Retrieves the specified inline policy document that is embedded in the specified IAM group. */
    getGroupPolicy: bindOperation(getGroupPolicyOperation),
    /** Retrieves a human readable summary for a given entity. At this time, the only supported entity type is delegation-request */
    getHumanReadableSummary: bindOperation(getHumanReadableSummaryOperation),
    /** Retrieves information about the specified instance profile, including the instance profile's path, GUID, ARN, and role. For more information about instance profiles, see Using instance profiles in the IAM User Guide. */
    getInstanceProfile: bindOperation(getInstanceProfileOperation),
    /** Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. */
    getLoginProfile: bindOperation(getLoginProfileOperation),
    /** Retrieves information about an MFA device for a specified user. */
    getMFADevice: bindOperation(getMFADeviceOperation),
    /** Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM. */
    getOpenIDConnectProvider: bindOperation(getOpenIDConnectProviderOperation),
    /** Retrieves the service last accessed data report for Organizations that was previously generated using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of your report job and the report contents. */
    getOrganizationsAccessReport: bindOperation(
      getOrganizationsAccessReportOperation,
    ),
    /** Retrieves the configuration information for the outbound identity federation feature in your Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web Services account and the current enabled/disabled status of the feature. Use this operation to obtain the issuer URL that you need to configure trust relationships with external services. */
    getOutboundWebIdentityFederationInfo: bindOperation(
      getOutboundWebIdentityFederationInfoOperation,
    ),
    /** Retrieves information about the specified managed policy, including the policy's default version and the total number of IAM users, groups, and roles to which the policy is attached. To retrieve the list of the specific users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the actual policy document for a specific version of the policy, use GetPolicyVersion. */
    getPolicy: bindOperation(getPolicyOperation),
    /** Retrieves information about the specified version of the specified managed policy, including the policy document. */
    getPolicyVersion: bindOperation(getPolicyVersionOperation),
    /** Retrieves information about the specified role, including the role's path, GUID, ARN, and the role's trust policy that grants permission to assume the role. For more information about roles, see IAM roles in the IAM User Guide. */
    getRole: bindOperation(getRoleOperation),
    /** Retrieves the specified inline policy document that is embedded with the specified IAM role. */
    getRolePolicy: bindOperation(getRolePolicyOperation),
    /** Retrieves information about a version of the specified role template. Role templates define a reusable configuration—including role name and path patterns, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—that you use to create IAM roles with AcquireRole. */
    getRoleTemplateVersion: bindOperation(getRoleTemplateVersionOperation),
    /** Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated. */
    getSAMLProvider: bindOperation(getSAMLProviderOperation),
    /** Retrieves the specified SSH public key, including metadata about the key. */
    getSSHPublicKey: bindOperation(getSSHPublicKeyOperation),
    /** Retrieves information about the specified server certificate stored in IAM. */
    getServerCertificate: bindOperation(getServerCertificateOperation),
    /** Retrieves a service last accessed report that was created using the GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is complete, you can retrieve the generated report. The report includes a list of Amazon Web Services services that the resource (user, group, role, or managed policy) can access. */
    getServiceLastAccessedDetails: bindOperation(
      getServiceLastAccessedDetailsOperation,
    ),
    /** After you generate a group or policy report using the GenerateServiceLastAccessedDetails operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This operation retrieves the status of your report job and a list of entities that could have used group or policy permissions to access the specified service. */
    getServiceLastAccessedDetailsWithEntities: bindOperation(
      getServiceLastAccessedDetailsWithEntitiesOperation,
    ),
    /** Retrieves the status of your service-linked role deletion. After you use DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service. */
    getServiceLinkedRoleDeletionStatus: bindOperation(
      getServiceLinkedRoleDeletionStatusOperation,
    ),
    /** Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN. */
    getUser: bindOperation(getUserOperation),
    /** Retrieves the specified inline policy document that is embedded in the specified IAM user. */
    getUserPolicy: bindOperation(getUserPolicyOperation),
    /** Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list. This call returns one page. Use listAccessKeysPages to read subsequent pages. */
    listAccessKeys: bindOperation(listAccessKeysOperation),
    /** Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the IAM User Guide. This call returns one page. Use listAccountAliasesPages to read subsequent pages. */
    listAccountAliases: bindOperation(listAccountAliasesOperation),
    /** Lists all managed policies that are attached to the specified IAM group. This call returns one page. Use listAttachedGroupPoliciesPages to read subsequent pages. */
    listAttachedGroupPolicies: bindOperation(
      listAttachedGroupPoliciesOperation,
    ),
    /** Lists all managed policies that are attached to the specified IAM role. This call returns one page. Use listAttachedRolePoliciesPages to read subsequent pages. */
    listAttachedRolePolicies: bindOperation(listAttachedRolePoliciesOperation),
    /** Lists all managed policies that are attached to the specified IAM user. This call returns one page. Use listAttachedUserPoliciesPages to read subsequent pages. */
    listAttachedUserPolicies: bindOperation(listAttachedUserPoliciesOperation),
    /** Lists delegation requests based on the specified criteria. */
    listDelegationRequests: bindOperation(listDelegationRequestsOperation),
    /** Lists all IAM users, groups, and roles that the specified managed policy is attached to. This call returns one page. Use listEntitiesForPolicyPages to read subsequent pages. */
    listEntitiesForPolicy: bindOperation(listEntitiesForPolicyOperation),
    /** Lists the names of the inline policies that are embedded in the specified IAM group. This call returns one page. Use listGroupPoliciesPages to read subsequent pages. */
    listGroupPolicies: bindOperation(listGroupPoliciesOperation),
    /** Lists the IAM groups that have the specified path prefix. This call returns one page. Use listGroupsPages to read subsequent pages. */
    listGroups: bindOperation(listGroupsOperation),
    /** Lists the IAM groups that the specified IAM user belongs to. This call returns one page. Use listGroupsForUserPages to read subsequent pages. */
    listGroupsForUser: bindOperation(listGroupsForUserOperation),
    /** Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listInstanceProfileTagsPages to read subsequent pages. */
    listInstanceProfileTags: bindOperation(listInstanceProfileTagsOperation),
    /** Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesPages to read subsequent pages. */
    listInstanceProfiles: bindOperation(listInstanceProfilesOperation),
    /** Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to Using instance profiles in the IAM User Guide. This call returns one page. Use listInstanceProfilesForRolePages to read subsequent pages. */
    listInstanceProfilesForRole: bindOperation(
      listInstanceProfilesForRoleOperation,
    ),
    /** Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listMFADeviceTagsPages to read subsequent pages. */
    listMFADeviceTags: bindOperation(listMFADeviceTagsOperation),
    /** Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation. This call returns one page. Use listMFADevicesPages to read subsequent pages. */
    listMFADevices: bindOperation(listMFADevicesOperation),
    /** Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see About web identity federation. This call returns one page. Use listOpenIDConnectProviderTagsPages to read subsequent pages. */
    listOpenIDConnectProviderTags: bindOperation(
      listOpenIDConnectProviderTagsOperation,
    ),
    /** Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account. */
    listOpenIDConnectProviders: bindOperation(
      listOpenIDConnectProvidersOperation,
    ),
    /** Lists the centralized root access features enabled for your organization. For more information, see Centrally manage root access for member accounts. */
    listOrganizationsFeatures: bindOperation(
      listOrganizationsFeaturesOperation,
    ),
    /** Lists all the managed policies that are available in your Amazon Web Services account, including your own customer-defined managed policies and all Amazon Web Services managed policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperation),
    /** Retrieves a list of policies that the IAM identity (user, group, or role) can use to access each specified service. */
    listPoliciesGrantingServiceAccess: bindOperation(
      listPoliciesGrantingServiceAccessOperation,
    ),
    /** Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listPolicyTagsPages to read subsequent pages. */
    listPolicyTags: bindOperation(listPolicyTagsOperation),
    /** Lists information about the versions of the specified managed policy, including the version that is currently set as the policy's default version. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
    listPolicyVersions: bindOperation(listPolicyVersionsOperation),
    /** Lists the names of the inline policies that are embedded in the specified IAM role. This call returns one page. Use listRolePoliciesPages to read subsequent pages. */
    listRolePolicies: bindOperation(listRolePoliciesOperation),
    /** Lists the tags that are attached to the specified role. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listRoleTagsPages to read subsequent pages. */
    listRoleTags: bindOperation(listRoleTagsOperation),
    /** Lists the IAM roles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about roles, see IAM roles in the IAM User Guide. This call returns one page. Use listRolesPages to read subsequent pages. */
    listRoles: bindOperation(listRolesOperation),
    /** Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see About SAML 2.0-based federation. This call returns one page. Use listSAMLProviderTagsPages to read subsequent pages. */
    listSAMLProviderTags: bindOperation(listSAMLProviderTagsOperation),
    /** Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see GetSAMLProvider. */
    listSAMLProviders: bindOperation(listSAMLProvidersOperation),
    /** Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSSHPublicKeysPages to read subsequent pages. */
    listSSHPublicKeys: bindOperation(listSSHPublicKeysOperation),
    /** Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listServerCertificateTagsPages to read subsequent pages. */
    listServerCertificateTags: bindOperation(
      listServerCertificateTagsOperation,
    ),
    /** Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list. This call returns one page. Use listServerCertificatesPages to read subsequent pages. */
    listServerCertificates: bindOperation(listServerCertificatesOperation),
    /** Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: */
    listServiceSpecificCredentials: bindOperation(
      listServiceSpecificCredentialsOperation,
    ),
    /** Returns information about the signing certificates associated with the specified IAM user. If none exists, the operation returns an empty list. This call returns one page. Use listSigningCertificatesPages to read subsequent pages. */
    listSigningCertificates: bindOperation(listSigningCertificatesOperation),
    /** Lists the names of the inline policies embedded in the specified IAM user. This call returns one page. Use listUserPoliciesPages to read subsequent pages. */
    listUserPolicies: bindOperation(listUserPoliciesOperation),
    /** Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. This call returns one page. Use listUserTagsPages to read subsequent pages. */
    listUserTags: bindOperation(listUserTagsOperation),
    /** Lists the IAM users that have the specified path prefix. If no path prefix is specified, the operation returns all users in the Amazon Web Services account. If there are none, the operation returns an empty list. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperation),
    /** Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be Assigned, Unassigned, or Any. This call returns one page. Use listVirtualMFADevicesPages to read subsequent pages. */
    listVirtualMFADevices: bindOperation(listVirtualMFADevicesOperation),
    /** Sets account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. */
    putAccountProperties: bindOperation(putAccountPropertiesOperation),
    /** Adds or updates an inline policy document that is embedded in the specified IAM group. Success means AWS accepted the request. */
    putGroupPolicy: bindOperation(putGroupPolicyOperation),
    /** Adds or updates the policy that is specified as the IAM role's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role. Success means AWS accepted the request. */
    putRolePermissionsBoundary: bindOperation(
      putRolePermissionsBoundaryOperation,
    ),
    /** Adds or updates an inline policy document that is embedded in the specified IAM role. Success means AWS accepted the request. */
    putRolePolicy: bindOperation(putRolePolicyOperation),
    /** Adds or updates the policy that is specified as the IAM user's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user. Success means AWS accepted the request. */
    putUserPermissionsBoundary: bindOperation(
      putUserPermissionsBoundaryOperation,
    ),
    /** Adds or updates an inline policy document that is embedded in the specified IAM user. Success means AWS accepted the request. */
    putUserPolicy: bindOperation(putUserPolicyOperation),
    /** Rejects a delegation request, denying the requested temporary access. Success means AWS accepted the request. */
    rejectDelegationRequest: bindOperation(rejectDelegationRequestOperation),
    /** Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object. Success means AWS accepted the request. */
    removeClientIDFromOpenIDConnectProvider: bindOperation(
      removeClientIDFromOpenIDConnectProviderOperation,
    ),
    /** Removes the specified IAM role from the specified Amazon EC2 instance profile. Success means AWS accepted the request. */
    removeRoleFromInstanceProfile: bindOperation(
      removeRoleFromInstanceProfileOperation,
    ),
    /** Removes the specified user from the specified group. Success means AWS accepted the request. */
    removeUserFromGroup: bindOperation(removeUserFromGroupOperation),
    /** Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user. */
    resetServiceSpecificCredential: bindOperation(
      resetServiceSpecificCredentialOperation,
    ),
    /** Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers. Success means AWS accepted the request. */
    resyncMFADevice: bindOperation(resyncMFADeviceOperation),
    /** Sends the exchange token for an accepted delegation request. Success means AWS accepted the request. */
    sendDelegationToken: bindOperation(sendDelegationTokenOperation),
    /** Sets the specified version of the specified policy as the policy's default (operative) version. Success means AWS accepted the request. */
    setDefaultPolicyVersion: bindOperation(setDefaultPolicyVersionOperation),
    /** Sets the specified version of the global endpoint token as the token version used for the Amazon Web Services account. Success means AWS accepted the request. */
    setSecurityTokenServicePreferences: bindOperation(
      setSecurityTokenServicePreferencesOperation,
    ),
    /** Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The policies are provided as strings. This call returns one page. Use simulateCustomPolicyPages to read subsequent pages. */
    simulateCustomPolicy: bindOperation(simulateCustomPolicyOperation),
    /** Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account. This call returns one page. Use simulatePrincipalPolicyPages to read subsequent pages. */
    simulatePrincipalPolicy: bindOperation(simulatePrincipalPolicyOperation),
    /** Adds one or more tags to an IAM instance profile. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagInstanceProfile: bindOperation(tagInstanceProfileOperation),
    /** Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagMFADevice: bindOperation(tagMFADeviceOperation),
    /** Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more information about these providers, see About web identity federation. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagOpenIDConnectProvider: bindOperation(tagOpenIDConnectProviderOperation),
    /** Adds one or more tags to an IAM customer managed policy. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagPolicy: bindOperation(tagPolicyOperation),
    /** Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagRole: bindOperation(tagRoleOperation),
    /** Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For more information about these providers, see About SAML 2.0-based federation . If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagSAMLProvider: bindOperation(tagSAMLProviderOperation),
    /** Adds one or more tags to an IAM server certificate. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagServerCertificate: bindOperation(tagServerCertificateOperation),
    /** Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that tag is overwritten with the new value. Success means AWS accepted the request. */
    tagUser: bindOperation(tagUserOperation),
    /** Removes the specified tags from the IAM instance profile. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagInstanceProfile: bindOperation(untagInstanceProfileOperation),
    /** Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagMFADevice: bindOperation(untagMFADeviceOperation),
    /** Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagOpenIDConnectProvider: bindOperation(
      untagOpenIDConnectProviderOperation,
    ),
    /** Removes the specified tags from the customer managed policy. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagPolicy: bindOperation(untagPolicyOperation),
    /** Removes the specified tags from the role. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagRole: bindOperation(untagRoleOperation),
    /** Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagSAMLProvider: bindOperation(untagSAMLProviderOperation),
    /** Removes the specified tags from the IAM server certificate. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagServerCertificate: bindOperation(untagServerCertificateOperation),
    /** Removes the specified tags from the user. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Success means AWS accepted the request. */
    untagUser: bindOperation(untagUserOperation),
    /** Changes the status of the specified access key from Active to Inactive, or vice versa. This operation can be used to disable a user's key as part of a key rotation workflow. Success means AWS accepted the request. */
    updateAccessKey: bindOperation(updateAccessKeyOperation),
    /** Updates the password policy settings for the Amazon Web Services account. Success means AWS accepted the request. */
    updateAccountPasswordPolicy: bindOperation(
      updateAccountPasswordPolicyOperation,
    ),
    /** Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see Using roles to delegate permissions and federate identities. Success means AWS accepted the request. */
    updateAssumeRolePolicy: bindOperation(updateAssumeRolePolicyOperation),
    /** Updates an existing delegation request with additional information. When the delegation request is updated, it reaches the PENDING_APPROVAL state. Success means AWS accepted the request. */
    updateDelegationRequest: bindOperation(updateDelegationRequestOperation),
    /** Updates the name and/or the path of the specified IAM group. Success means AWS accepted the request. */
    updateGroup: bindOperation(updateGroupOperation),
    /** Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. Success means AWS accepted the request. */
    updateLoginProfile: bindOperation(updateLoginProfileOperation),
    /** Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. Success means AWS accepted the request. */
    updateOpenIDConnectProviderThumbprint: bindOperation(
      updateOpenIDConnectProviderThumbprintOperation,
    ),
    /** Updates the description or maximum session duration setting of a role. */
    updateRole: bindOperation(updateRoleOperation),
    /** Use UpdateRole instead. */
    updateRoleDescription: bindOperation(updateRoleDescriptionOperation),
    /** Updates the metadata document, SAML encryption settings, and private keys for an existing SAML provider. To rotate private keys, add your new private key and then remove the old key in a separate request. */
    updateSAMLProvider: bindOperation(updateSAMLProviderOperation),
    /** Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user's SSH public key as part of a key rotation work flow. Success means AWS accepted the request. */
    updateSSHPublicKey: bindOperation(updateSSHPublicKeyOperation),
    /** Updates the name and/or the path of the specified server certificate stored in IAM. Success means AWS accepted the request. */
    updateServerCertificate: bindOperation(updateServerCertificateOperation),
    /** Sets the status of a service-specific credential to Active or Inactive. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow. Success means AWS accepted the request. */
    updateServiceSpecificCredential: bindOperation(
      updateServiceSpecificCredentialOperation,
    ),
    /** Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow. Success means AWS accepted the request. */
    updateSigningCertificate: bindOperation(updateSigningCertificateOperation),
    /** Updates the name and/or the path of the specified IAM user. Success means AWS accepted the request. */
    updateUser: bindOperation(updateUserOperation),
    /** Uploads an SSH public key and associates it with the specified IAM user. */
    uploadSSHPublicKey: bindOperation(uploadSSHPublicKeyOperation),
    /** Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded. */
    uploadServerCertificate: bindOperation(uploadServerCertificateOperation),
    /** Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon Web Services services require you to use certificates to validate requests that are signed with a corresponding private key. When you upload the certificate, its default status is Active. */
    uploadSigningCertificate: bindOperation(uploadSigningCertificateOperation),
    /** The getAccountAuthorizationDetailsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    getAccountAuthorizationDetailsPages: bindOperationPages(
      getAccountAuthorizationDetailsOperation,
    ),
    /** The getGroupPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    getGroupPages: bindOperationPages(getGroupOperation),
    /** The listAccessKeysPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listAccessKeysPages: bindOperationPages(listAccessKeysOperation),
    /** The listAccountAliasesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listAccountAliasesPages: bindOperationPages(listAccountAliasesOperation),
    /** The listAttachedGroupPoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listAttachedGroupPoliciesPages: bindOperationPages(
      listAttachedGroupPoliciesOperation,
    ),
    /** The listAttachedRolePoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listAttachedRolePoliciesPages: bindOperationPages(
      listAttachedRolePoliciesOperation,
    ),
    /** The listAttachedUserPoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listAttachedUserPoliciesPages: bindOperationPages(
      listAttachedUserPoliciesOperation,
    ),
    /** The listEntitiesForPolicyPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listEntitiesForPolicyPages: bindOperationPages(
      listEntitiesForPolicyOperation,
    ),
    /** The listGroupPoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listGroupPoliciesPages: bindOperationPages(listGroupPoliciesOperation),
    /** The listGroupsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listGroupsPages: bindOperationPages(listGroupsOperation),
    /** The listGroupsForUserPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listGroupsForUserPages: bindOperationPages(listGroupsForUserOperation),
    /** The listInstanceProfileTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listInstanceProfileTagsPages: bindOperationPages(
      listInstanceProfileTagsOperation,
    ),
    /** The listInstanceProfilesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listInstanceProfilesPages: bindOperationPages(
      listInstanceProfilesOperation,
    ),
    /** The listInstanceProfilesForRolePages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listInstanceProfilesForRolePages: bindOperationPages(
      listInstanceProfilesForRoleOperation,
    ),
    /** The listMFADeviceTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listMFADeviceTagsPages: bindOperationPages(listMFADeviceTagsOperation),
    /** The listMFADevicesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listMFADevicesPages: bindOperationPages(listMFADevicesOperation),
    /** The listOpenIDConnectProviderTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listOpenIDConnectProviderTagsPages: bindOperationPages(
      listOpenIDConnectProviderTagsOperation,
    ),
    /** The listPoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listPoliciesPages: bindOperationPages(listPoliciesOperation),
    /** The listPolicyTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listPolicyTagsPages: bindOperationPages(listPolicyTagsOperation),
    /** The listPolicyVersionsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listPolicyVersionsPages: bindOperationPages(listPolicyVersionsOperation),
    /** The listRolePoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listRolePoliciesPages: bindOperationPages(listRolePoliciesOperation),
    /** The listRoleTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listRoleTagsPages: bindOperationPages(listRoleTagsOperation),
    /** The listRolesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listRolesPages: bindOperationPages(listRolesOperation),
    /** The listSAMLProviderTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listSAMLProviderTagsPages: bindOperationPages(
      listSAMLProviderTagsOperation,
    ),
    /** The listSSHPublicKeysPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listSSHPublicKeysPages: bindOperationPages(listSSHPublicKeysOperation),
    /** The listServerCertificateTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listServerCertificateTagsPages: bindOperationPages(
      listServerCertificateTagsOperation,
    ),
    /** The listServerCertificatesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listServerCertificatesPages: bindOperationPages(
      listServerCertificatesOperation,
    ),
    /** The listSigningCertificatesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listSigningCertificatesPages: bindOperationPages(
      listSigningCertificatesOperation,
    ),
    /** The listUserPoliciesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listUserPoliciesPages: bindOperationPages(listUserPoliciesOperation),
    /** The listUserTagsPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listUserTagsPages: bindOperationPages(listUserTagsOperation),
    /** The listUsersPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listUsersPages: bindOperationPages(listUsersOperation),
    /** The listVirtualMFADevicesPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    listVirtualMFADevicesPages: bindOperationPages(
      listVirtualMFADevicesOperation,
    ),
    /** The simulateCustomPolicyPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    simulateCustomPolicyPages: bindOperationPages(
      simulateCustomPolicyOperation,
    ),
    /** The simulatePrincipalPolicyPages function streams one AWS response per page. Stop consuming the stream to skip the remaining pages. */
    simulatePrincipalPolicyPages: bindOperationPages(
      simulatePrincipalPolicyOperation,
    ),
  };
});
