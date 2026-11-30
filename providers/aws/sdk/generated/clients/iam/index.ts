// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import {
  awsQueryEmptyOutput,
  awsQueryForm,
  awsQueryOutput,
} from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";

export type ReplacementValueEntry = {
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const ReplacementValueEntry = Schema.Struct({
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
}).annotate({ identifier: "ReplacementValueEntry" });

export type MapStringReplacementValueEntry = {
  readonly [x: string]: ReplacementValueEntry;
};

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

export type PermissionsBoundaryAttachmentType = "PermissionsBoundaryPolicy";

export const PermissionsBoundaryAttachmentType = Schema.Literal(
  "PermissionsBoundaryPolicy",
).annotate({ identifier: "PermissionsBoundaryAttachmentType" });

export type AttachedPermissionsBoundary = {
  readonly PermissionsBoundaryType?: PermissionsBoundaryAttachmentType;
  readonly PermissionsBoundaryArn?: string;
};

export const AttachedPermissionsBoundary = Schema.Struct({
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
}).annotate({ identifier: "AttachedPermissionsBoundary" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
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
}).annotate({ identifier: "Tag" });

export type RoleLastUsed = {
  readonly LastUsedDate?: string;
  readonly Region?: string;
};

export const RoleLastUsed = Schema.Struct({
  LastUsedDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Region: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RoleLastUsed" });

export type SourceRoleTemplate = {
  readonly TemplateArn: string;
  readonly TemplateMinorVersion: number;
};

export const SourceRoleTemplate = Schema.Struct({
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
}).annotate({ identifier: "SourceRoleTemplate" });

export type Role = {
  readonly Path: string;
  readonly RoleName: string;
  readonly RoleId: string;
  readonly Arn: string;
  readonly CreateDate: string;
  readonly AssumeRolePolicyDocument?: string;
  readonly Description?: string;
  readonly MaxSessionDuration?: number;
  readonly PermissionsBoundary?: AttachedPermissionsBoundary;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly RoleLastUsed?: RoleLastUsed;
  readonly SourceRoleTemplate?: SourceRoleTemplate;
};

export const Role = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "Role" });

export type StatusType = "Active" | "Inactive" | "Expired";

export const StatusType = Schema.Literals([
  "Active",
  "Inactive",
  "Expired",
]).annotate({ identifier: "statusType" });

export type AccessKey = {
  readonly UserName: string;
  readonly AccessKeyId: string;
  readonly Status: StatusType;
  readonly SecretAccessKey: string;
  readonly CreateDate?: string;
};

export const AccessKey = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "AccessKey" });

export type PolicyParameterTypeEnum = "string" | "stringList";

export const PolicyParameterTypeEnum = Schema.Literals([
  "string",
  "stringList",
]).annotate({ identifier: "PolicyParameterTypeEnum" });

export type PolicyParameter = {
  readonly Name?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Type?: PolicyParameterTypeEnum;
};

export const PolicyParameter = Schema.Struct({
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
}).annotate({ identifier: "PolicyParameter" });

export type DelegationPermission = {
  readonly PolicyTemplateArn?: string;
  readonly Parameters?: globalThis.ReadonlyArray<PolicyParameter>;
};

export const DelegationPermission = Schema.Struct({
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
}).annotate({ identifier: "DelegationPermission" });

export type Group = {
  readonly Path: string;
  readonly GroupName: string;
  readonly GroupId: string;
  readonly Arn: string;
  readonly CreateDate: string;
};

export const Group = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "Group" });

export type InstanceProfile = {
  readonly Path: string;
  readonly InstanceProfileName: string;
  readonly InstanceProfileId: string;
  readonly Arn: string;
  readonly CreateDate: string;
  readonly Roles: globalThis.ReadonlyArray<Role>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const InstanceProfile = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "InstanceProfile" });

export type LoginProfile = {
  readonly UserName: string;
  readonly CreateDate: string;
  readonly PasswordResetRequired?: boolean;
};

export const LoginProfile = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
  CreateDate: Schema.String.annotate({ format: "date-time" }),
  PasswordResetRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "LoginProfile" });

export type Policy = {
  readonly PolicyName?: string;
  readonly PolicyId?: string;
  readonly Arn?: string;
  readonly Path?: string;
  readonly DefaultVersionId?: string;
  readonly AttachmentCount?: number;
  readonly PermissionsBoundaryUsageCount?: number;
  readonly IsAttachable?: boolean;
  readonly Description?: string;
  readonly CreateDate?: string;
  readonly UpdateDate?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const Policy = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
  IsAttachable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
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
}).annotate({ identifier: "Policy" });

export type PolicyVersion = {
  readonly Document?: string;
  readonly VersionId?: string;
  readonly IsDefaultVersion?: boolean;
  readonly CreateDate?: string;
};

export const PolicyVersion = Schema.Struct({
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
}).annotate({ identifier: "PolicyVersion" });

export type AssertionEncryptionModeType = "Required" | "Allowed";

export const AssertionEncryptionModeType = Schema.Literals([
  "Required",
  "Allowed",
]).annotate({ identifier: "assertionEncryptionModeType" });

export type ServiceSpecificCredential = {
  readonly CreateDate: string;
  readonly ExpirationDate?: string;
  readonly ServiceName: string;
  readonly ServiceUserName?: string;
  readonly ServicePassword?: string;
  readonly ServiceCredentialAlias?: string;
  readonly ServiceCredentialSecret?: string;
  readonly ServiceSpecificCredentialId: string;
  readonly UserName: string;
  readonly Status: StatusType;
};

export const ServiceSpecificCredential = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
  Status: StatusType,
}).annotate({ identifier: "ServiceSpecificCredential" });

export type User = {
  readonly Path: string;
  readonly UserName: string;
  readonly UserId: string;
  readonly Arn: string;
  readonly CreateDate: string;
  readonly PasswordLastUsed?: string;
  readonly PermissionsBoundary?: AttachedPermissionsBoundary;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const User = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "User" });

export type VirtualMFADevice = {
  readonly SerialNumber: string;
  readonly Base32StringSeed?: string;
  readonly QRCodePNG?: string;
  readonly User?: User;
  readonly EnableDate?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const VirtualMFADevice = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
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
}).annotate({ identifier: "VirtualMFADevice" });

export type FeatureType = "RootCredentialsManagement" | "RootSessions";

export const FeatureType = Schema.Literals([
  "RootCredentialsManagement",
  "RootSessions",
]).annotate({ identifier: "FeatureType" });

export type ReportStateType = "STARTED" | "INPROGRESS" | "COMPLETE";

export const ReportStateType = Schema.Literals([
  "STARTED",
  "INPROGRESS",
  "COMPLETE",
]).annotate({ identifier: "ReportStateType" });

export type AccessAdvisorUsageGranularityType =
  | "SERVICE_LEVEL"
  | "ACTION_LEVEL";

export const AccessAdvisorUsageGranularityType = Schema.Literals([
  "SERVICE_LEVEL",
  "ACTION_LEVEL",
]).annotate({ identifier: "AccessAdvisorUsageGranularityType" });

export type AccessKeyLastUsed = {
  readonly LastUsedDate?: string;
  readonly ServiceName: string;
  readonly Region: string;
};

export const AccessKeyLastUsed = Schema.Struct({
  LastUsedDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ServiceName: Schema.String,
  Region: Schema.String,
}).annotate({ identifier: "AccessKeyLastUsed" });

export type EntityType =
  | "User"
  | "Role"
  | "Group"
  | "LocalManagedPolicy"
  | "AWSManagedPolicy";

export const EntityType = Schema.Literals([
  "User",
  "Role",
  "Group",
  "LocalManagedPolicy",
  "AWSManagedPolicy",
]).annotate({ identifier: "EntityType" });

export type PolicyDetail = {
  readonly PolicyName?: string;
  readonly PolicyDocument?: string;
};

export const PolicyDetail = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "PolicyDetail" });

export type AttachedPolicy = {
  readonly PolicyName?: string;
  readonly PolicyArn?: string;
};

export const AttachedPolicy = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "AttachedPolicy" });

export type UserDetail = {
  readonly Path?: string;
  readonly UserName?: string;
  readonly UserId?: string;
  readonly Arn?: string;
  readonly CreateDate?: string;
  readonly UserPolicyList?: globalThis.ReadonlyArray<PolicyDetail>;
  readonly GroupList?: globalThis.ReadonlyArray<string>;
  readonly AttachedManagedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
  readonly PermissionsBoundary?: AttachedPermissionsBoundary;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const UserDetail = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "UserDetail" });

export type GroupDetail = {
  readonly Path?: string;
  readonly GroupName?: string;
  readonly GroupId?: string;
  readonly Arn?: string;
  readonly CreateDate?: string;
  readonly GroupPolicyList?: globalThis.ReadonlyArray<PolicyDetail>;
  readonly AttachedManagedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
};

export const GroupDetail = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "GroupDetail" });

export type RoleDetail = {
  readonly Path?: string;
  readonly RoleName?: string;
  readonly RoleId?: string;
  readonly Arn?: string;
  readonly CreateDate?: string;
  readonly AssumeRolePolicyDocument?: string;
  readonly InstanceProfileList?: globalThis.ReadonlyArray<InstanceProfile>;
  readonly RolePolicyList?: globalThis.ReadonlyArray<PolicyDetail>;
  readonly AttachedManagedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
  readonly PermissionsBoundary?: AttachedPermissionsBoundary;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly RoleLastUsed?: RoleLastUsed;
};

export const RoleDetail = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "RoleDetail" });

export type ManagedPolicyDetail = {
  readonly PolicyName?: string;
  readonly PolicyId?: string;
  readonly Arn?: string;
  readonly Path?: string;
  readonly DefaultVersionId?: string;
  readonly AttachmentCount?: number;
  readonly PermissionsBoundaryUsageCount?: number;
  readonly IsAttachable?: boolean;
  readonly Description?: string;
  readonly CreateDate?: string;
  readonly UpdateDate?: string;
  readonly PolicyVersionList?: globalThis.ReadonlyArray<PolicyVersion>;
};

export const ManagedPolicyDetail = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
  IsAttachable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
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
}).annotate({ identifier: "ManagedPolicyDetail" });

export type PasswordPolicy = {
  readonly MinimumPasswordLength?: number;
  readonly RequireSymbols?: boolean;
  readonly RequireNumbers?: boolean;
  readonly RequireUppercaseCharacters?: boolean;
  readonly RequireLowercaseCharacters?: boolean;
  readonly AllowUsersToChangePassword?: boolean;
  readonly ExpirePasswords?: boolean;
  readonly MaxPasswordAge?: number;
  readonly PasswordReusePrevention?: number;
  readonly HardExpiry?: boolean;
};

export const PasswordPolicy = Schema.Struct({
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
}).annotate({ identifier: "PasswordPolicy" });

export type AccountPropertiesMapType = { readonly [x: string]: string };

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

export type SummaryMapType = { readonly [x: string]: number };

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

export type ReportFormatType = "text/csv";

export const ReportFormatType = Schema.Literal("text/csv").annotate({
  identifier: "ReportFormatType",
});

export type StateType =
  | "UNASSIGNED"
  | "ASSIGNED"
  | "PENDING_APPROVAL"
  | "FINALIZED"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED";

export const StateType = Schema.Literals([
  "UNASSIGNED",
  "ASSIGNED",
  "PENDING_APPROVAL",
  "FINALIZED",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
]).annotate({ identifier: "stateType" });

export type DelegationRequest = {
  readonly DelegationRequestId?: string;
  readonly OwnerAccountId?: string;
  readonly Description?: string;
  readonly RequestMessage?: string;
  readonly Permissions?: DelegationPermission;
  readonly PermissionPolicy?: string;
  readonly RolePermissionRestrictionArns?: globalThis.ReadonlyArray<string>;
  readonly OwnerId?: string;
  readonly ApproverId?: string;
  readonly State?: StateType;
  readonly ExpirationTime?: string;
  readonly RequestorId?: string;
  readonly RequestorName?: string;
  readonly CreateDate?: string;
  readonly SessionDuration?: number;
  readonly RedirectUrl?: string;
  readonly Notes?: string;
  readonly RejectionReason?: string;
  readonly OnlySendByOwner?: boolean;
  readonly UpdatedTime?: string;
};

export const DelegationRequest = Schema.Struct({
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
}).annotate({ identifier: "DelegationRequest" });

export type PermissionCheckStatusType = "COMPLETE" | "IN_PROGRESS" | "FAILED";

export const PermissionCheckStatusType = Schema.Literals([
  "COMPLETE",
  "IN_PROGRESS",
  "FAILED",
]).annotate({ identifier: "permissionCheckStatusType" });

export type PermissionCheckResultType = "ALLOWED" | "DENIED" | "UNSURE";

export const PermissionCheckResultType = Schema.Literals([
  "ALLOWED",
  "DENIED",
  "UNSURE",
]).annotate({ identifier: "permissionCheckResultType" });

export type SummaryStateType =
  | "AVAILABLE"
  | "NOT_AVAILABLE"
  | "NOT_SUPPORTED"
  | "FAILED";

export const SummaryStateType = Schema.Literals([
  "AVAILABLE",
  "NOT_AVAILABLE",
  "NOT_SUPPORTED",
  "FAILED",
]).annotate({ identifier: "summaryStateType" });

export type CertificationMapType = { readonly [x: string]: string };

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

export type SortKeyType =
  | "SERVICE_NAMESPACE_ASCENDING"
  | "SERVICE_NAMESPACE_DESCENDING"
  | "LAST_AUTHENTICATED_TIME_ASCENDING"
  | "LAST_AUTHENTICATED_TIME_DESCENDING";

export const SortKeyType = Schema.Literals([
  "SERVICE_NAMESPACE_ASCENDING",
  "SERVICE_NAMESPACE_DESCENDING",
  "LAST_AUTHENTICATED_TIME_ASCENDING",
  "LAST_AUTHENTICATED_TIME_DESCENDING",
]).annotate({ identifier: "sortKeyType" });

export type JobStatusType = "IN_PROGRESS" | "COMPLETED" | "FAILED";

export const JobStatusType = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
]).annotate({ identifier: "jobStatusType" });

export type AccessDetail = {
  readonly ServiceName: string;
  readonly ServiceNamespace: string;
  readonly Region?: string;
  readonly EntityPath?: string;
  readonly LastAuthenticatedTime?: string;
  readonly TotalAuthenticatedEntities?: number;
};

export const AccessDetail = Schema.Struct({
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
}).annotate({ identifier: "AccessDetail" });

export type ErrorDetails = { readonly Message: string; readonly Code: string };

export const ErrorDetails = Schema.Struct({
  Message: Schema.String,
  Code: Schema.String,
}).annotate({ identifier: "ErrorDetails" });

export type ManagedByTypeType = "Service";

export const ManagedByTypeType = Schema.Literal("Service").annotate({
  identifier: "managedByTypeType",
});

export type InlinePolicy = {
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const InlinePolicy = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
}).annotate({ identifier: "InlinePolicy" });

export type ParameterTypeType =
  | "String"
  | "StringList"
  | "Number"
  | "NumberList"
  | "Arn"
  | "ArnList";

export const ParameterTypeType = Schema.Literals([
  "String",
  "StringList",
  "Number",
  "NumberList",
  "Arn",
  "ArnList",
]).annotate({ identifier: "parameterTypeType" });

export type ParameterDefinition = {
  readonly Name: string;
  readonly Type: ParameterTypeType;
  readonly SubType?: string;
  readonly Description?: string;
  readonly IsRequired?: boolean;
  readonly DefaultValue?: string;
  readonly Immutable?: boolean;
};

export const ParameterDefinition = Schema.Struct({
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
}).annotate({ identifier: "ParameterDefinition" });

export type TagTemplate = { readonly Key: string; readonly Value: string };

export const TagTemplate = Schema.Struct({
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
}).annotate({ identifier: "TagTemplate" });

export type RoleTemplateVersion = {
  readonly TemplateArn?: string;
  readonly TemplateName?: string;
  readonly TemplateVersionId?: string;
  readonly Description?: string;
  readonly MajorVersion?: number;
  readonly DefaultMinorVersion?: number;
  readonly ManagedByType?: ManagedByTypeType;
  readonly ManagedByValue?: string;
  readonly Enabled?: boolean;
  readonly MinorVersion?: number;
  readonly RoleNamePattern?: string;
  readonly RolePathPattern?: string;
  readonly RoleDescriptionPattern?: string;
  readonly AssumeRolePolicyDocumentTemplate?: string;
  readonly InlinePolicyTemplates?: globalThis.ReadonlyArray<InlinePolicy>;
  readonly ManagedPolicyArns?: globalThis.ReadonlyArray<string>;
  readonly PermissionBoundaryArn?: string;
  readonly ParametersDefinition?: globalThis.ReadonlyArray<ParameterDefinition>;
  readonly RoleTagsTemplate?: globalThis.ReadonlyArray<TagTemplate>;
  readonly MaxSessionDuration?: number;
  readonly VersionEnabled?: boolean;
  readonly CreateTimestamp?: string;
  readonly UpdateTimestamp?: string;
};

export const RoleTemplateVersion = Schema.Struct({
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
}).annotate({ identifier: "RoleTemplateVersion" });

export type SAMLPrivateKey = {
  readonly KeyId?: string;
  readonly Timestamp?: string;
};

export const SAMLPrivateKey = Schema.Struct({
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
}).annotate({ identifier: "SAMLPrivateKey" });

export type EncodingType = "SSH" | "PEM";

export const EncodingType = Schema.Literals(["SSH", "PEM"]).annotate({
  identifier: "encodingType",
});

export type SSHPublicKey = {
  readonly UserName: string;
  readonly SSHPublicKeyId: string;
  readonly Fingerprint: string;
  readonly SSHPublicKeyBody: string;
  readonly Status: StatusType;
  readonly UploadDate?: string;
};

export const SSHPublicKey = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
  Status: StatusType,
  UploadDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "SSHPublicKey" });

export type ServerCertificateMetadata = {
  readonly Path: string;
  readonly ServerCertificateName: string;
  readonly ServerCertificateId: string;
  readonly Arn: string;
  readonly UploadDate?: string;
  readonly Expiration?: string;
};

export const ServerCertificateMetadata = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "ServerCertificateMetadata" });

export type ServerCertificate = {
  readonly ServerCertificateMetadata: ServerCertificateMetadata;
  readonly CertificateBody: string;
  readonly CertificateChain?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ServerCertificate = Schema.Struct({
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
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
}).annotate({ identifier: "ServerCertificate" });

export type TrackedActionLastAccessed = {
  readonly ActionName?: string;
  readonly LastAccessedEntity?: string;
  readonly LastAccessedTime?: string;
  readonly LastAccessedRegion?: string;
};

export const TrackedActionLastAccessed = Schema.Struct({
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
}).annotate({ identifier: "TrackedActionLastAccessed" });

export type ServiceLastAccessed = {
  readonly ServiceName: string;
  readonly LastAuthenticated?: string;
  readonly ServiceNamespace: string;
  readonly LastAuthenticatedEntity?: string;
  readonly LastAuthenticatedRegion?: string;
  readonly TotalAuthenticatedEntities?: number;
  readonly TrackedActionsLastAccessed?: globalThis.ReadonlyArray<TrackedActionLastAccessed>;
};

export const ServiceLastAccessed = Schema.Struct({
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
}).annotate({ identifier: "ServiceLastAccessed" });

export type PolicyOwnerEntityType = "USER" | "ROLE" | "GROUP";

export const PolicyOwnerEntityType = Schema.Literals([
  "USER",
  "ROLE",
  "GROUP",
]).annotate({ identifier: "policyOwnerEntityType" });

export type EntityInfo = {
  readonly Arn: string;
  readonly Name: string;
  readonly Type: PolicyOwnerEntityType;
  readonly Id: string;
  readonly Path?: string;
};

export const EntityInfo = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "EntityInfo" });

export type EntityDetails = {
  readonly EntityInfo: EntityInfo;
  readonly LastAuthenticated?: string;
};

export const EntityDetails = Schema.Struct({
  EntityInfo: EntityInfo,
  LastAuthenticated: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "EntityDetails" });

export type DeletionTaskStatusType =
  | "SUCCEEDED"
  | "IN_PROGRESS"
  | "FAILED"
  | "NOT_STARTED";

export const DeletionTaskStatusType = Schema.Literals([
  "SUCCEEDED",
  "IN_PROGRESS",
  "FAILED",
  "NOT_STARTED",
]).annotate({ identifier: "DeletionTaskStatusType" });

export type RoleUsageType = {
  readonly Region?: string;
  readonly Resources?: globalThis.ReadonlyArray<string>;
};

export const RoleUsageType = Schema.Struct({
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
}).annotate({ identifier: "RoleUsageType" });

export type DeletionTaskFailureReasonType = {
  readonly Reason?: string;
  readonly RoleUsageList?: globalThis.ReadonlyArray<RoleUsageType>;
};

export const DeletionTaskFailureReasonType = Schema.Struct({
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
}).annotate({ identifier: "DeletionTaskFailureReasonType" });

export type AccessKeyMetadata = {
  readonly UserName?: string;
  readonly AccessKeyId?: string;
  readonly Status?: StatusType;
  readonly CreateDate?: string;
};

export const AccessKeyMetadata = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "AccessKeyMetadata" });

export type PolicyUsageType = "PermissionsPolicy" | "PermissionsBoundary";

export const PolicyUsageType = Schema.Literals([
  "PermissionsPolicy",
  "PermissionsBoundary",
]).annotate({ identifier: "PolicyUsageType" });

export type PolicyGroup = {
  readonly GroupName?: string;
  readonly GroupId?: string;
};

export const PolicyGroup = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "PolicyGroup" });

export type PolicyUser = {
  readonly UserName?: string;
  readonly UserId?: string;
};

export const PolicyUser = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "PolicyUser" });

export type PolicyRole = {
  readonly RoleName?: string;
  readonly RoleId?: string;
};

export const PolicyRole = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "PolicyRole" });

export type MFADevice = {
  readonly UserName: string;
  readonly SerialNumber: string;
  readonly EnableDate: string;
};

export const MFADevice = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
    ),
  EnableDate: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "MFADevice" });

export type OpenIDConnectProviderListEntry = { readonly Arn?: string };

export const OpenIDConnectProviderListEntry = Schema.Struct({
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
}).annotate({ identifier: "OpenIDConnectProviderListEntry" });

export type PolicyScopeType = "All" | "AWS" | "Local";

export const PolicyScopeType = Schema.Literals([
  "All",
  "AWS",
  "Local",
]).annotate({ identifier: "policyScopeType" });

export type PolicyType = "INLINE" | "MANAGED";

export const PolicyType = Schema.Literals(["INLINE", "MANAGED"]).annotate({
  identifier: "policyType",
});

export type PolicyGrantingServiceAccess = {
  readonly PolicyName: string;
  readonly PolicyType: PolicyType;
  readonly PolicyArn?: string;
  readonly EntityType?: PolicyOwnerEntityType;
  readonly EntityName?: string;
};

export const PolicyGrantingServiceAccess = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
}).annotate({ identifier: "PolicyGrantingServiceAccess" });

export type ListPoliciesGrantingServiceAccessEntry = {
  readonly ServiceNamespace?: string;
  readonly Policies?: globalThis.ReadonlyArray<PolicyGrantingServiceAccess>;
};

export const ListPoliciesGrantingServiceAccessEntry = Schema.Struct({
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
}).annotate({ identifier: "ListPoliciesGrantingServiceAccessEntry" });

export type SAMLProviderListEntry = {
  readonly Arn?: string;
  readonly ValidUntil?: string;
  readonly CreateDate?: string;
};

export const SAMLProviderListEntry = Schema.Struct({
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
}).annotate({ identifier: "SAMLProviderListEntry" });

export type SSHPublicKeyMetadata = {
  readonly UserName: string;
  readonly SSHPublicKeyId: string;
  readonly Status: StatusType;
  readonly UploadDate: string;
};

export const SSHPublicKeyMetadata = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
}).annotate({ identifier: "SSHPublicKeyMetadata" });

export type ServiceSpecificCredentialMetadata = {
  readonly UserName: string;
  readonly Status: StatusType;
  readonly ServiceUserName?: string;
  readonly ServiceCredentialAlias?: string;
  readonly CreateDate: string;
  readonly ExpirationDate?: string;
  readonly ServiceSpecificCredentialId: string;
  readonly ServiceName: string;
};

export const ServiceSpecificCredentialMetadata = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
}).annotate({ identifier: "ServiceSpecificCredentialMetadata" });

export type SigningCertificate = {
  readonly UserName: string;
  readonly CertificateId: string;
  readonly CertificateBody: string;
  readonly Status: StatusType;
  readonly UploadDate?: string;
};

export const SigningCertificate = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
  Status: StatusType,
  UploadDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "SigningCertificate" });

export type AssignmentStatusType = "Assigned" | "Unassigned" | "Any";

export const AssignmentStatusType = Schema.Literals([
  "Assigned",
  "Unassigned",
  "Any",
]).annotate({ identifier: "assignmentStatusType" });

export type GlobalEndpointTokenVersion = "v1Token" | "v2Token";

export const GlobalEndpointTokenVersion = Schema.Literals([
  "v1Token",
  "v2Token",
]).annotate({ identifier: "globalEndpointTokenVersion" });

export type OrderedOrganizationPolicyType = {
  readonly ServiceControlPolicyInputList?: globalThis.ReadonlyArray<string>;
};

export const OrderedOrganizationPolicyType = Schema.Struct({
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
}).annotate({ identifier: "OrderedOrganizationPolicyType" });

export type ContextKeyTypeEnum =
  | "string"
  | "stringList"
  | "numeric"
  | "numericList"
  | "boolean"
  | "booleanList"
  | "ip"
  | "ipList"
  | "binary"
  | "binaryList"
  | "date"
  | "dateList";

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

export type ContextEntry = {
  readonly ContextKeyName?: string;
  readonly ContextKeyValues?: globalThis.ReadonlyArray<string>;
  readonly ContextKeyType?: ContextKeyTypeEnum;
};

export const ContextEntry = Schema.Struct({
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
}).annotate({ identifier: "ContextEntry" });

export type PolicyEvaluationDecisionType =
  | "allowed"
  | "explicitDeny"
  | "implicitDeny";

export const PolicyEvaluationDecisionType = Schema.Literals([
  "allowed",
  "explicitDeny",
  "implicitDeny",
]).annotate({ identifier: "PolicyEvaluationDecisionType" });

export type PolicySourceType =
  | "user"
  | "group"
  | "role"
  | "aws-managed"
  | "user-managed"
  | "resource"
  | "none";

export const PolicySourceType = Schema.Literals([
  "user",
  "group",
  "role",
  "aws-managed",
  "user-managed",
  "resource",
  "none",
]).annotate({ identifier: "PolicySourceType" });

export type Position = { readonly Line?: number; readonly Column?: number };

export const Position = Schema.Struct({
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
}).annotate({ identifier: "Position" });

export type Statement = {
  readonly SourcePolicyId?: string;
  readonly SourcePolicyType?: PolicySourceType;
  readonly StartPosition?: Position;
  readonly EndPosition?: Position;
};

export const Statement = Schema.Struct({
  SourcePolicyId: Schema.optionalKey(Schema.String),
  SourcePolicyType: Schema.optionalKey(PolicySourceType),
  StartPosition: Schema.optionalKey(Position),
  EndPosition: Schema.optionalKey(Position),
}).annotate({ identifier: "Statement" });

export type OrganizationsDecisionDetail = {
  readonly AllowedByOrganizations?: boolean;
};

export const OrganizationsDecisionDetail = Schema.Struct({
  AllowedByOrganizations: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "OrganizationsDecisionDetail" });

export type PermissionsBoundaryDecisionDetail = {
  readonly AllowedByPermissionsBoundary?: boolean;
};

export const PermissionsBoundaryDecisionDetail = Schema.Struct({
  AllowedByPermissionsBoundary: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "PermissionsBoundaryDecisionDetail" });

export type EvalDecisionDetailsType = {
  readonly [x: string]: PolicyEvaluationDecisionType;
};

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

export type ResourceSpecificResult = {
  readonly EvalResourceName: string;
  readonly EvalResourceDecision: PolicyEvaluationDecisionType;
  readonly MatchedStatements?: globalThis.ReadonlyArray<Statement>;
  readonly MissingContextValues?: globalThis.ReadonlyArray<string>;
  readonly EvalDecisionDetails?: EvalDecisionDetailsType;
  readonly PermissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail;
};

export const ResourceSpecificResult = Schema.Struct({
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
}).annotate({ identifier: "ResourceSpecificResult" });

export type EvaluationResult = {
  readonly EvalActionName: string;
  readonly EvalResourceName?: string;
  readonly EvalDecision: PolicyEvaluationDecisionType;
  readonly MatchedStatements?: globalThis.ReadonlyArray<Statement>;
  readonly MissingContextValues?: globalThis.ReadonlyArray<string>;
  readonly OrganizationsDecisionDetail?: OrganizationsDecisionDetail;
  readonly PermissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail;
  readonly EvalDecisionDetails?: EvalDecisionDetailsType;
  readonly ResourceSpecificResults?: globalThis.ReadonlyArray<ResourceSpecificResult>;
};

export const EvaluationResult = Schema.Struct({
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
  OrganizationsDecisionDetail: Schema.optionalKey(OrganizationsDecisionDetail),
  PermissionsBoundaryDecisionDetail: Schema.optionalKey(
    PermissionsBoundaryDecisionDetail,
  ),
  EvalDecisionDetails: Schema.optionalKey(EvalDecisionDetailsType),
  ResourceSpecificResults: Schema.optionalKey(
    Schema.Array(ResourceSpecificResult),
  ),
}).annotate({ identifier: "EvaluationResult" });

export type PolicyIdentifierPolicyType =
  | "inline"
  | "aws-managed"
  | "user-managed"
  | "permission-boundary"
  | "scp"
  | "rcp";

export const PolicyIdentifierPolicyType = Schema.Literals([
  "inline",
  "aws-managed",
  "user-managed",
  "permission-boundary",
  "scp",
  "rcp",
]).annotate({ identifier: "PolicyIdentifierPolicyType" });

export type AttachmentType = "user" | "group" | "role";

export const AttachmentType = Schema.Literals([
  "user",
  "group",
  "role",
]).annotate({ identifier: "AttachmentType" });

export type InlinePolicyIdentifierType = {
  readonly PolicyName: string;
  readonly AttachmentType: AttachmentType;
  readonly AttachmentName: string;
};

export const InlinePolicyIdentifierType = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
}).annotate({ identifier: "InlinePolicyIdentifierType" });

export type PolicyIdentifier =
  | { readonly PolicyType: PolicyIdentifierPolicyType }
  | { readonly PolicyArn: string }
  | { readonly InlinePolicyIdentifier: InlinePolicyIdentifierType };

export const PolicyIdentifier = Schema.Union(
  [
    Schema.Struct({ PolicyType: PolicyIdentifierPolicyType }).annotate({
      title: "PolicyType",
    }),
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
    }).annotate({ title: "PolicyArn" }),
    Schema.Struct({
      InlinePolicyIdentifier: InlinePolicyIdentifierType,
    }).annotate({ title: "InlinePolicyIdentifier" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PolicyIdentifier" });

export type AcceptDelegationRequestRequest = {
  readonly DelegationRequestId: string;
};

export const AcceptDelegationRequestRequest = Schema.Struct({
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
});

export type ConcurrentModificationException = { readonly message?: string };

export const ConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchEntityException = { readonly message?: string };

export const NoSuchEntityException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServiceFailureException = { readonly message?: string };

export const ServiceFailureException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AcquireRoleRequest = {
  readonly TemplateArn: string;
  readonly TemplateMinorVersion?: number;
  readonly ReplacementValues?: MapStringReplacementValueEntry;
};

export const AcquireRoleRequest = Schema.Struct({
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
});

export type AcquireRoleResponse = { readonly Role: Role };

export const AcquireRoleResponse = Schema.Struct({ Role: Role });

export type EntityAlreadyExistsException = { readonly message?: string };

export const EntityAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidInputException = { readonly message?: string };

export const InvalidInputException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MalformedPolicyDocumentException = { readonly message?: string };

export const MalformedPolicyDocumentException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NameConflictException = { readonly message?: string };

export const NameConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RoleModifiedException = { readonly message?: string };

export const RoleModifiedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RoleTemplateDisabledException = { readonly message?: string };

export const RoleTemplateDisabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AddClientIDToOpenIDConnectProviderRequest = {
  readonly OpenIDConnectProviderArn: string;
  readonly ClientID: string;
};

export const AddClientIDToOpenIDConnectProviderRequest = Schema.Struct({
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
});

export type AddRoleToInstanceProfileRequest = {
  readonly InstanceProfileName: string;
  readonly RoleName: string;
};

export const AddRoleToInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type UnmodifiableEntityException = { readonly message?: string };

export const UnmodifiableEntityException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AddUserToGroupRequest = {
  readonly GroupName: string;
  readonly UserName: string;
};

export const AddUserToGroupRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type AssociateDelegationRequestRequest = {
  readonly DelegationRequestId: string;
};

export const AssociateDelegationRequestRequest = Schema.Struct({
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
});

export type AttachGroupPolicyRequest = {
  readonly GroupName: string;
  readonly PolicyArn: string;
};

export const AttachGroupPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type PolicyNotAttachableException = { readonly message?: string };

export const PolicyNotAttachableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AttachRolePolicyRequest = {
  readonly RoleName: string;
  readonly PolicyArn: string;
};

export const AttachRolePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type AttachUserPolicyRequest = {
  readonly UserName: string;
  readonly PolicyArn: string;
};

export const AttachUserPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type ChangePasswordRequest = {
  readonly OldPassword: string;
  readonly NewPassword: string;
};

export const ChangePasswordRequest = Schema.Struct({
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type EntityTemporarilyUnmodifiableException = {
  readonly message?: string;
};

export const EntityTemporarilyUnmodifiableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidUserTypeException = { readonly message?: string };

export const InvalidUserTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PasswordPolicyViolationException = { readonly message?: string };

export const PasswordPolicyViolationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateAccessKeyRequest = { readonly UserName?: string };

export const CreateAccessKeyRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type CreateAccessKeyResponse = { readonly AccessKey: AccessKey };

export const CreateAccessKeyResponse = Schema.Struct({ AccessKey: AccessKey });

export type CreateAccountAliasRequest = { readonly AccountAlias: string };

export const CreateAccountAliasRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
      }),
    ),
});

export type CreateDelegationRequestRequest = {
  readonly OwnerAccountId?: string;
  readonly Description: string;
  readonly Permissions: DelegationPermission;
  readonly RequestMessage?: string;
  readonly RequestorWorkflowId: string;
  readonly RedirectUrl?: string;
  readonly NotificationChannel: string;
  readonly SessionDuration: number;
  readonly OnlySendByOwner?: boolean;
};

export const CreateDelegationRequestRequest = Schema.Struct({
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
});

export type CreateDelegationRequestResponse = {
  readonly ConsoleDeepLink?: string;
  readonly DelegationRequestId?: string;
};

export const CreateDelegationRequestResponse = Schema.Struct({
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
});

export type CreateGroupRequest = {
  readonly Path?: string;
  readonly GroupName: string;
};

export const CreateGroupRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type CreateGroupResponse = { readonly Group: Group };

export const CreateGroupResponse = Schema.Struct({ Group: Group });

export type CreateInstanceProfileRequest = {
  readonly InstanceProfileName: string;
  readonly Path?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type CreateInstanceProfileResponse = {
  readonly InstanceProfile: InstanceProfile;
};

export const CreateInstanceProfileResponse = Schema.Struct({
  InstanceProfile: InstanceProfile,
});

export type CreateLoginProfileRequest = {
  readonly UserName?: string;
  readonly Password?: string;
  readonly PasswordResetRequired?: boolean;
};

export const CreateLoginProfileRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type CreateLoginProfileResponse = {
  readonly LoginProfile: LoginProfile;
};

export const CreateLoginProfileResponse = Schema.Struct({
  LoginProfile: LoginProfile,
});

export type CreateOpenIDConnectProviderRequest = {
  readonly Url: string;
  readonly ClientIDList?: globalThis.ReadonlyArray<string>;
  readonly ThumbprintList?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOpenIDConnectProviderRequest = Schema.Struct({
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
});

export type CreateOpenIDConnectProviderResponse = {
  readonly OpenIDConnectProviderArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOpenIDConnectProviderResponse = Schema.Struct({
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
});

export type OpenIdIdpCommunicationErrorException = {
  readonly message?: string;
};

export const OpenIdIdpCommunicationErrorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreatePolicyRequest = {
  readonly PolicyName: string;
  readonly Path?: string;
  readonly PolicyDocument: string;
  readonly Description?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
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
});

export type CreatePolicyResponse = { readonly Policy?: Policy };

export const CreatePolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(Policy),
});

export type CreatePolicyVersionRequest = {
  readonly PolicyArn: string;
  readonly PolicyDocument: string;
  readonly SetAsDefault?: boolean;
};

export const CreatePolicyVersionRequest = Schema.Struct({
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
  SetAsDefault: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type CreatePolicyVersionResponse = {
  readonly PolicyVersion?: PolicyVersion;
};

export const CreatePolicyVersionResponse = Schema.Struct({
  PolicyVersion: Schema.optionalKey(PolicyVersion),
});

export type CreateRoleRequest = {
  readonly Path?: string;
  readonly RoleName: string;
  readonly AssumeRolePolicyDocument: string;
  readonly Description?: string;
  readonly MaxSessionDuration?: number;
  readonly PermissionsBoundary?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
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
});

export type CreateRoleResponse = { readonly Role: Role };

export const CreateRoleResponse = Schema.Struct({ Role: Role });

export type CreateSAMLProviderRequest = {
  readonly SAMLMetadataDocument: string;
  readonly Name: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AssertionEncryptionMode?: AssertionEncryptionModeType;
  readonly AddPrivateKey?: string;
};

export const CreateSAMLProviderRequest = Schema.Struct({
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
});

export type CreateSAMLProviderResponse = {
  readonly SAMLProviderArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateSAMLProviderResponse = Schema.Struct({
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
});

export type CreateServiceLinkedRoleRequest = {
  readonly AWSServiceName: string;
  readonly Description?: string;
  readonly CustomSuffix?: string;
};

export const CreateServiceLinkedRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type CreateServiceLinkedRoleResponse = { readonly Role?: Role };

export const CreateServiceLinkedRoleResponse = Schema.Struct({
  Role: Schema.optionalKey(Role),
});

export type CreateServiceSpecificCredentialRequest = {
  readonly UserName: string;
  readonly ServiceName: string;
  readonly CredentialAgeDays?: number;
};

export const CreateServiceSpecificCredentialRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type CreateServiceSpecificCredentialResponse = {
  readonly ServiceSpecificCredential?: ServiceSpecificCredential;
};

export const CreateServiceSpecificCredentialResponse = Schema.Struct({
  ServiceSpecificCredential: Schema.optionalKey(ServiceSpecificCredential),
});

export type ServiceNotSupportedException = { readonly message?: string };

export const ServiceNotSupportedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateUserRequest = {
  readonly Path?: string;
  readonly UserName: string;
  readonly PermissionsBoundary?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateUserRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type CreateUserResponse = { readonly User?: User };

export const CreateUserResponse = Schema.Struct({
  User: Schema.optionalKey(User),
});

export type CreateVirtualMFADeviceRequest = {
  readonly Path?: string;
  readonly VirtualMFADeviceName: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateVirtualMFADeviceRequest = Schema.Struct({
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
});

export type CreateVirtualMFADeviceResponse = {
  readonly VirtualMFADevice: VirtualMFADevice;
};

export const CreateVirtualMFADeviceResponse = Schema.Struct({
  VirtualMFADevice: VirtualMFADevice,
});

export type DeactivateMFADeviceRequest = {
  readonly UserName?: string;
  readonly SerialNumber: string;
};

export const DeactivateMFADeviceRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
    ),
});

export type DeleteAccessKeyRequest = {
  readonly UserName?: string;
  readonly AccessKeyId: string;
};

export const DeleteAccessKeyRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type DeleteAccountAliasRequest = { readonly AccountAlias: string };

export const DeleteAccountAliasRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$",
      }),
    ),
});

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type DeleteGroupRequest = { readonly GroupName: string };

export const DeleteGroupRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteConflictException = { readonly message?: string };

export const DeleteConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteGroupPolicyRequest = {
  readonly GroupName: string;
  readonly PolicyName: string;
};

export const DeleteGroupPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteInstanceProfileRequest = {
  readonly InstanceProfileName: string;
};

export const DeleteInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteLoginProfileRequest = { readonly UserName?: string };

export const DeleteLoginProfileRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type DeleteOpenIDConnectProviderRequest = {
  readonly OpenIDConnectProviderArn: string;
};

export const DeleteOpenIDConnectProviderRequest = Schema.Struct({
  OpenIDConnectProviderArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DeletePolicyRequest = { readonly PolicyArn: string };

export const DeletePolicyRequest = Schema.Struct({
  PolicyArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DeletePolicyVersionRequest = {
  readonly PolicyArn: string;
  readonly VersionId: string;
};

export const DeletePolicyVersionRequest = Schema.Struct({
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
});

export type DeleteRoleRequest = { readonly RoleName: string };

export const DeleteRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteRolePermissionsBoundaryRequest = {
  readonly RoleName: string;
};

export const DeleteRolePermissionsBoundaryRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteRolePolicyRequest = {
  readonly RoleName: string;
  readonly PolicyName: string;
};

export const DeleteRolePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteSAMLProviderRequest = { readonly SAMLProviderArn: string };

export const DeleteSAMLProviderRequest = Schema.Struct({
  SAMLProviderArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DeleteSSHPublicKeyRequest = {
  readonly UserName: string;
  readonly SSHPublicKeyId: string;
};

export const DeleteSSHPublicKeyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type DeleteServerCertificateRequest = {
  readonly ServerCertificateName: string;
};

export const DeleteServerCertificateRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteServiceLinkedRoleRequest = { readonly RoleName: string };

export const DeleteServiceLinkedRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteServiceLinkedRoleResponse = {
  readonly DeletionTaskId: string;
};

export const DeleteServiceLinkedRoleResponse = Schema.Struct({
  DeletionTaskId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type DeleteServiceSpecificCredentialRequest = {
  readonly UserName?: string;
  readonly ServiceSpecificCredentialId: string;
};

export const DeleteServiceSpecificCredentialRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type DeleteSigningCertificateRequest = {
  readonly UserName?: string;
  readonly CertificateId: string;
};

export const DeleteSigningCertificateRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type DeleteUserRequest = { readonly UserName: string };

export const DeleteUserRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteUserPermissionsBoundaryRequest = {
  readonly UserName: string;
};

export const DeleteUserPermissionsBoundaryRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteUserPolicyRequest = {
  readonly UserName: string;
  readonly PolicyName: string;
};

export const DeleteUserPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type DeleteVirtualMFADeviceRequest = { readonly SerialNumber: string };

export const DeleteVirtualMFADeviceRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
    ),
});

export type DetachGroupPolicyRequest = {
  readonly GroupName: string;
  readonly PolicyArn: string;
};

export const DetachGroupPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type DetachRolePolicyRequest = {
  readonly RoleName: string;
  readonly PolicyArn: string;
};

export const DetachRolePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type DetachUserPolicyRequest = {
  readonly UserName: string;
  readonly PolicyArn: string;
};

export const DetachUserPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type DisableOrganizationsRootCredentialsManagementRequest = {
  readonly [x: string]: never;
};

export const DisableOrganizationsRootCredentialsManagementRequest =
  Schema.Record(Schema.String, Schema.Never);

export type DisableOrganizationsRootCredentialsManagementResponse = {
  readonly OrganizationId?: string;
  readonly EnabledFeatures?: globalThis.ReadonlyArray<FeatureType>;
};

export const DisableOrganizationsRootCredentialsManagementResponse =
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
  });

export type AccountNotManagementOrDelegatedAdministratorException = {
  readonly Message?: string;
};

export const AccountNotManagementOrDelegatedAdministratorException =
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) });

export type OrganizationNotFoundException = { readonly Message?: string };

export const OrganizationNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type OrganizationNotInAllFeaturesModeException = {
  readonly Message?: string;
};

export const OrganizationNotInAllFeaturesModeException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ServiceAccessNotEnabledException = { readonly Message?: string };

export const ServiceAccessNotEnabledException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DisableOrganizationsRootSessionsRequest = {
  readonly [x: string]: never;
};

export const DisableOrganizationsRootSessionsRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DisableOrganizationsRootSessionsResponse = {
  readonly OrganizationId?: string;
  readonly EnabledFeatures?: globalThis.ReadonlyArray<FeatureType>;
};

export const DisableOrganizationsRootSessionsResponse = Schema.Struct({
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
});

export type FeatureDisabledException = { readonly message?: string };

export const FeatureDisabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type EnableMFADeviceRequest = {
  readonly UserName: string;
  readonly SerialNumber: string;
  readonly AuthenticationCode1: string;
  readonly AuthenticationCode2: string;
};

export const EnableMFADeviceRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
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
});

export type InvalidAuthenticationCodeException = { readonly message?: string };

export const InvalidAuthenticationCodeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type EnableOrganizationsRootCredentialsManagementRequest = {
  readonly [x: string]: never;
};

export const EnableOrganizationsRootCredentialsManagementRequest =
  Schema.Record(Schema.String, Schema.Never);

export type EnableOrganizationsRootCredentialsManagementResponse = {
  readonly OrganizationId?: string;
  readonly EnabledFeatures?: globalThis.ReadonlyArray<FeatureType>;
};

export const EnableOrganizationsRootCredentialsManagementResponse =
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
  });

export type CallerIsNotManagementAccountException = {
  readonly Message?: string;
};

export const CallerIsNotManagementAccountException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type EnableOrganizationsRootSessionsRequest = {
  readonly [x: string]: never;
};

export const EnableOrganizationsRootSessionsRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type EnableOrganizationsRootSessionsResponse = {
  readonly OrganizationId?: string;
  readonly EnabledFeatures?: globalThis.ReadonlyArray<FeatureType>;
};

export const EnableOrganizationsRootSessionsResponse = Schema.Struct({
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
});

export type EnableOutboundWebIdentityFederationResponse = {
  readonly IssuerIdentifier?: string;
};

export const EnableOutboundWebIdentityFederationResponse = Schema.Struct({
  IssuerIdentifier: Schema.optionalKey(Schema.String),
});

export type FeatureEnabledException = { readonly message?: string };

export const FeatureEnabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GenerateCredentialReportResponse = {
  readonly State?: ReportStateType;
  readonly Description?: string;
};

export const GenerateCredentialReportResponse = Schema.Struct({
  State: Schema.optionalKey(ReportStateType),
  Description: Schema.optionalKey(Schema.String),
});

export type GenerateOrganizationsAccessReportRequest = {
  readonly EntityPath: string;
  readonly OrganizationsPolicyId?: string;
};

export const GenerateOrganizationsAccessReportRequest = Schema.Struct({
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
});

export type GenerateOrganizationsAccessReportResponse = {
  readonly JobId?: string;
};

export const GenerateOrganizationsAccessReportResponse = Schema.Struct({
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
});

export type ReportGenerationLimitExceededException = {
  readonly message?: string;
};

export const ReportGenerationLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GenerateServiceLastAccessedDetailsRequest = {
  readonly Arn: string;
  readonly Granularity?: AccessAdvisorUsageGranularityType;
};

export const GenerateServiceLastAccessedDetailsRequest = Schema.Struct({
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
});

export type GenerateServiceLastAccessedDetailsResponse = {
  readonly JobId?: string;
};

export const GenerateServiceLastAccessedDetailsResponse = Schema.Struct({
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
});

export type GetAccessKeyLastUsedRequest = { readonly AccessKeyId: string };

export const GetAccessKeyLastUsedRequest = Schema.Struct({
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
});

export type GetAccessKeyLastUsedResponse = {
  readonly UserName?: string;
  readonly AccessKeyLastUsed?: AccessKeyLastUsed;
};

export const GetAccessKeyLastUsedResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  AccessKeyLastUsed: Schema.optionalKey(AccessKeyLastUsed),
});

export type GetAccountAuthorizationDetailsRequest = {
  readonly Filter?: globalThis.ReadonlyArray<EntityType>;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const GetAccountAuthorizationDetailsRequest = Schema.Struct({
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
});

export type GetAccountAuthorizationDetailsResponse = {
  readonly UserDetailList?: globalThis.ReadonlyArray<UserDetail>;
  readonly GroupDetailList?: globalThis.ReadonlyArray<GroupDetail>;
  readonly RoleDetailList?: globalThis.ReadonlyArray<RoleDetail>;
  readonly Policies?: globalThis.ReadonlyArray<ManagedPolicyDetail>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const GetAccountAuthorizationDetailsResponse = Schema.Struct({
  UserDetailList: Schema.optionalKey(Schema.Array(UserDetail)),
  GroupDetailList: Schema.optionalKey(Schema.Array(GroupDetail)),
  RoleDetailList: Schema.optionalKey(Schema.Array(RoleDetail)),
  Policies: Schema.optionalKey(Schema.Array(ManagedPolicyDetail)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type GetAccountPasswordPolicyResponse = {
  readonly PasswordPolicy: PasswordPolicy;
};

export const GetAccountPasswordPolicyResponse = Schema.Struct({
  PasswordPolicy: PasswordPolicy,
});

export type GetAccountPropertiesRequest = { readonly [x: string]: never };

export const GetAccountPropertiesRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetAccountPropertiesResponse = {
  readonly Properties?: AccountPropertiesMapType;
};

export const GetAccountPropertiesResponse = Schema.Struct({
  Properties: Schema.optionalKey(AccountPropertiesMapType),
});

export type GetAccountSummaryResponse = {
  readonly SummaryMap?: SummaryMapType;
};

export const GetAccountSummaryResponse = Schema.Struct({
  SummaryMap: Schema.optionalKey(SummaryMapType),
});

export type GetContextKeysForCustomPolicyRequest = {
  readonly PolicyInputList: globalThis.ReadonlyArray<string>;
};

export const GetContextKeysForCustomPolicyRequest = Schema.Struct({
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
});

export type GetContextKeysForPolicyResponse = {
  readonly ContextKeyNames?: globalThis.ReadonlyArray<string>;
};

export const GetContextKeysForPolicyResponse = Schema.Struct({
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
});

export type GetContextKeysForPrincipalPolicyRequest = {
  readonly PolicySourceArn: string;
  readonly PolicyInputList?: globalThis.ReadonlyArray<string>;
};

export const GetContextKeysForPrincipalPolicyRequest = Schema.Struct({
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
});

export type GetCredentialReportResponse = {
  readonly Content?: string;
  readonly ReportFormat?: ReportFormatType;
  readonly GeneratedTime?: string;
};

export const GetCredentialReportResponse = Schema.Struct({
  Content: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
  ReportFormat: Schema.optionalKey(ReportFormatType),
  GeneratedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type CredentialReportExpiredException = { readonly message?: string };

export const CredentialReportExpiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CredentialReportNotPresentException = { readonly message?: string };

export const CredentialReportNotPresentException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CredentialReportNotReadyException = { readonly message?: string };

export const CredentialReportNotReadyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetDelegationRequestRequest = {
  readonly DelegationRequestId: string;
  readonly DelegationPermissionCheck?: boolean;
};

export const GetDelegationRequestRequest = Schema.Struct({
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
});

export type GetDelegationRequestResponse = {
  readonly DelegationRequest?: DelegationRequest;
  readonly PermissionCheckStatus?: PermissionCheckStatusType;
  readonly PermissionCheckResult?: PermissionCheckResultType;
};

export const GetDelegationRequestResponse = Schema.Struct({
  DelegationRequest: Schema.optionalKey(DelegationRequest),
  PermissionCheckStatus: Schema.optionalKey(PermissionCheckStatusType),
  PermissionCheckResult: Schema.optionalKey(PermissionCheckResultType),
});

export type GetGroupRequest = {
  readonly GroupName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const GetGroupRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type GetGroupResponse = {
  readonly Group: Group;
  readonly Users: globalThis.ReadonlyArray<User>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const GetGroupResponse = Schema.Struct({
  Group: Group,
  Users: Schema.Array(User),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type GetGroupPolicyRequest = {
  readonly GroupName: string;
  readonly PolicyName: string;
};

export const GetGroupPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type GetGroupPolicyResponse = {
  readonly GroupName: string;
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const GetGroupPolicyResponse = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type GetHumanReadableSummaryRequest = {
  readonly EntityArn: string;
  readonly Locale?: string;
};

export const GetHumanReadableSummaryRequest = Schema.Struct({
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
});

export type GetHumanReadableSummaryResponse = {
  readonly SummaryContent?: string;
  readonly Locale?: string;
  readonly SummaryState?: SummaryStateType;
};

export const GetHumanReadableSummaryResponse = Schema.Struct({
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
});

export type GetInstanceProfileRequest = {
  readonly InstanceProfileName: string;
};

export const GetInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type GetInstanceProfileResponse = {
  readonly InstanceProfile: InstanceProfile;
};

export const GetInstanceProfileResponse = Schema.Struct({
  InstanceProfile: InstanceProfile,
});

export type GetLoginProfileRequest = { readonly UserName?: string };

export const GetLoginProfileRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type GetLoginProfileResponse = { readonly LoginProfile: LoginProfile };

export const GetLoginProfileResponse = Schema.Struct({
  LoginProfile: LoginProfile,
});

export type GetMFADeviceRequest = {
  readonly SerialNumber: string;
  readonly UserName?: string;
};

export const GetMFADeviceRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type GetMFADeviceResponse = {
  readonly UserName?: string;
  readonly SerialNumber: string;
  readonly EnableDate?: string;
  readonly Certifications?: CertificationMapType;
};

export const GetMFADeviceResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
    ),
  EnableDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Certifications: Schema.optionalKey(CertificationMapType),
});

export type GetOpenIDConnectProviderRequest = {
  readonly OpenIDConnectProviderArn: string;
};

export const GetOpenIDConnectProviderRequest = Schema.Struct({
  OpenIDConnectProviderArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetOpenIDConnectProviderResponse = {
  readonly Url?: string;
  readonly ClientIDList?: globalThis.ReadonlyArray<string>;
  readonly ThumbprintList?: globalThis.ReadonlyArray<string>;
  readonly CreateDate?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const GetOpenIDConnectProviderResponse = Schema.Struct({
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
});

export type GetOrganizationsAccessReportRequest = {
  readonly JobId: string;
  readonly MaxItems?: number;
  readonly Marker?: string;
  readonly SortKey?: SortKeyType;
};

export const GetOrganizationsAccessReportRequest = Schema.Struct({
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
});

export type GetOrganizationsAccessReportResponse = {
  readonly JobStatus: JobStatusType;
  readonly JobCreationDate: string;
  readonly JobCompletionDate?: string;
  readonly NumberOfServicesAccessible?: number;
  readonly NumberOfServicesNotAccessed?: number;
  readonly AccessDetails?: globalThis.ReadonlyArray<AccessDetail>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
  readonly ErrorDetails?: ErrorDetails;
};

export const GetOrganizationsAccessReportResponse = Schema.Struct({
  JobStatus: JobStatusType,
  JobCreationDate: Schema.String.annotate({ format: "date-time" }),
  JobCompletionDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  NumberOfServicesAccessible: Schema.optionalKey(Schema.Finite),
  NumberOfServicesNotAccessed: Schema.optionalKey(Schema.Finite),
  AccessDetails: Schema.optionalKey(Schema.Array(AccessDetail)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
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
});

export type GetOutboundWebIdentityFederationInfoResponse = {
  readonly IssuerIdentifier?: string;
  readonly JwtVendingEnabled?: boolean;
};

export const GetOutboundWebIdentityFederationInfoResponse = Schema.Struct({
  IssuerIdentifier: Schema.optionalKey(Schema.String),
  JwtVendingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetPolicyRequest = { readonly PolicyArn: string };

export const GetPolicyRequest = Schema.Struct({
  PolicyArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetPolicyResponse = { readonly Policy?: Policy };

export const GetPolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(Policy),
});

export type GetPolicyVersionRequest = {
  readonly PolicyArn: string;
  readonly VersionId: string;
};

export const GetPolicyVersionRequest = Schema.Struct({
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
});

export type GetPolicyVersionResponse = {
  readonly PolicyVersion?: PolicyVersion;
};

export const GetPolicyVersionResponse = Schema.Struct({
  PolicyVersion: Schema.optionalKey(PolicyVersion),
});

export type GetRoleRequest = { readonly RoleName: string };

export const GetRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type GetRoleResponse = { readonly Role: Role };

export const GetRoleResponse = Schema.Struct({ Role: Role });

export type GetRolePolicyRequest = {
  readonly RoleName: string;
  readonly PolicyName: string;
};

export const GetRolePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type GetRolePolicyResponse = {
  readonly RoleName: string;
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const GetRolePolicyResponse = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type GetRoleTemplateVersionRequest = {
  readonly TemplateArn: string;
  readonly MinorVersion?: number;
};

export const GetRoleTemplateVersionRequest = Schema.Struct({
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
});

export type GetRoleTemplateVersionResponse = {
  readonly RoleTemplateVersion: RoleTemplateVersion;
};

export const GetRoleTemplateVersionResponse = Schema.Struct({
  RoleTemplateVersion: RoleTemplateVersion,
});

export type GetSAMLProviderRequest = { readonly SAMLProviderArn: string };

export const GetSAMLProviderRequest = Schema.Struct({
  SAMLProviderArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetSAMLProviderResponse = {
  readonly SAMLProviderUUID?: string;
  readonly SAMLMetadataDocument?: string;
  readonly CreateDate?: string;
  readonly ValidUntil?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AssertionEncryptionMode?: AssertionEncryptionModeType;
  readonly PrivateKeyList?: globalThis.ReadonlyArray<SAMLPrivateKey>;
};

export const GetSAMLProviderResponse = Schema.Struct({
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
});

export type GetSSHPublicKeyRequest = {
  readonly UserName: string;
  readonly SSHPublicKeyId: string;
  readonly Encoding: EncodingType;
};

export const GetSSHPublicKeyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type GetSSHPublicKeyResponse = { readonly SSHPublicKey?: SSHPublicKey };

export const GetSSHPublicKeyResponse = Schema.Struct({
  SSHPublicKey: Schema.optionalKey(SSHPublicKey),
});

export type UnrecognizedPublicKeyEncodingException = {
  readonly message?: string;
};

export const UnrecognizedPublicKeyEncodingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetServerCertificateRequest = {
  readonly ServerCertificateName: string;
};

export const GetServerCertificateRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type GetServerCertificateResponse = {
  readonly ServerCertificate: ServerCertificate;
};

export const GetServerCertificateResponse = Schema.Struct({
  ServerCertificate: ServerCertificate,
});

export type GetServiceLastAccessedDetailsRequest = {
  readonly JobId: string;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const GetServiceLastAccessedDetailsRequest = Schema.Struct({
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
});

export type GetServiceLastAccessedDetailsResponse = {
  readonly JobStatus: JobStatusType;
  readonly JobType?: AccessAdvisorUsageGranularityType;
  readonly JobCreationDate: string;
  readonly ServicesLastAccessed: globalThis.ReadonlyArray<ServiceLastAccessed>;
  readonly JobCompletionDate: string;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
  readonly Error?: ErrorDetails;
};

export const GetServiceLastAccessedDetailsResponse = Schema.Struct({
  JobStatus: JobStatusType,
  JobType: Schema.optionalKey(AccessAdvisorUsageGranularityType),
  JobCreationDate: Schema.String.annotate({ format: "date-time" }),
  ServicesLastAccessed: Schema.Array(ServiceLastAccessed),
  JobCompletionDate: Schema.String.annotate({ format: "date-time" }),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
  Error: Schema.optionalKey(ErrorDetails),
});

export type GetServiceLastAccessedDetailsWithEntitiesRequest = {
  readonly JobId: string;
  readonly ServiceNamespace: string;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const GetServiceLastAccessedDetailsWithEntitiesRequest = Schema.Struct({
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
});

export type GetServiceLastAccessedDetailsWithEntitiesResponse = {
  readonly JobStatus: JobStatusType;
  readonly JobCreationDate: string;
  readonly JobCompletionDate: string;
  readonly EntityDetailsList: globalThis.ReadonlyArray<EntityDetails>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
  readonly Error?: ErrorDetails;
};

export const GetServiceLastAccessedDetailsWithEntitiesResponse = Schema.Struct({
  JobStatus: JobStatusType,
  JobCreationDate: Schema.String.annotate({ format: "date-time" }),
  JobCompletionDate: Schema.String.annotate({ format: "date-time" }),
  EntityDetailsList: Schema.Array(EntityDetails),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
  Error: Schema.optionalKey(ErrorDetails),
});

export type GetServiceLinkedRoleDeletionStatusRequest = {
  readonly DeletionTaskId: string;
};

export const GetServiceLinkedRoleDeletionStatusRequest = Schema.Struct({
  DeletionTaskId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type GetServiceLinkedRoleDeletionStatusResponse = {
  readonly Status: DeletionTaskStatusType;
  readonly Reason?: DeletionTaskFailureReasonType;
};

export const GetServiceLinkedRoleDeletionStatusResponse = Schema.Struct({
  Status: DeletionTaskStatusType,
  Reason: Schema.optionalKey(DeletionTaskFailureReasonType),
});

export type GetUserRequest = { readonly UserName?: string };

export const GetUserRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type GetUserResponse = { readonly User: User };

export const GetUserResponse = Schema.Struct({ User: User });

export type GetUserPolicyRequest = {
  readonly UserName: string;
  readonly PolicyName: string;
};

export const GetUserPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type GetUserPolicyResponse = {
  readonly UserName: string;
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const GetUserPolicyResponse = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type ListAccessKeysRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAccessKeysRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type ListAccessKeysResponse = {
  readonly AccessKeyMetadata: globalThis.ReadonlyArray<AccessKeyMetadata>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAccessKeysResponse = Schema.Struct({
  AccessKeyMetadata: Schema.Array(AccessKeyMetadata),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListAccountAliasesRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAccountAliasesRequest = Schema.Struct({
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
});

export type ListAccountAliasesResponse = {
  readonly AccountAliases: globalThis.ReadonlyArray<string>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAccountAliasesResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListAttachedGroupPoliciesRequest = {
  readonly GroupName: string;
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAttachedGroupPoliciesRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type ListAttachedGroupPoliciesResponse = {
  readonly AttachedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAttachedGroupPoliciesResponse = Schema.Struct({
  AttachedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListAttachedRolePoliciesRequest = {
  readonly RoleName: string;
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAttachedRolePoliciesRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type ListAttachedRolePoliciesResponse = {
  readonly AttachedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAttachedRolePoliciesResponse = Schema.Struct({
  AttachedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListAttachedUserPoliciesRequest = {
  readonly UserName: string;
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAttachedUserPoliciesRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type ListAttachedUserPoliciesResponse = {
  readonly AttachedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAttachedUserPoliciesResponse = Schema.Struct({
  AttachedPolicies: Schema.optionalKey(Schema.Array(AttachedPolicy)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListDelegationRequestsRequest = {
  readonly OwnerId?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDelegationRequestsRequest = Schema.Struct({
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
});

export type ListDelegationRequestsResponse = {
  readonly DelegationRequests?: globalThis.ReadonlyArray<DelegationRequest>;
  readonly Marker?: string;
  readonly isTruncated?: boolean;
};

export const ListDelegationRequestsResponse = Schema.Struct({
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
  isTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListEntitiesForPolicyRequest = {
  readonly PolicyArn: string;
  readonly EntityFilter?: EntityType;
  readonly PathPrefix?: string;
  readonly PolicyUsageFilter?: PolicyUsageType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListEntitiesForPolicyRequest = Schema.Struct({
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
});

export type ListEntitiesForPolicyResponse = {
  readonly PolicyGroups?: globalThis.ReadonlyArray<PolicyGroup>;
  readonly PolicyUsers?: globalThis.ReadonlyArray<PolicyUser>;
  readonly PolicyRoles?: globalThis.ReadonlyArray<PolicyRole>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListEntitiesForPolicyResponse = Schema.Struct({
  PolicyGroups: Schema.optionalKey(Schema.Array(PolicyGroup)),
  PolicyUsers: Schema.optionalKey(Schema.Array(PolicyUser)),
  PolicyRoles: Schema.optionalKey(Schema.Array(PolicyRole)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListGroupPoliciesRequest = {
  readonly GroupName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListGroupPoliciesRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListGroupPoliciesResponse = {
  readonly PolicyNames: globalThis.ReadonlyArray<string>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListGroupPoliciesResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListGroupsRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListGroupsRequest = Schema.Struct({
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
          expected: "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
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
});

export type ListGroupsResponse = {
  readonly Groups: globalThis.ReadonlyArray<Group>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListGroupsResponse = Schema.Struct({
  Groups: Schema.Array(Group),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListGroupsForUserRequest = {
  readonly UserName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListGroupsForUserRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListGroupsForUserResponse = {
  readonly Groups: globalThis.ReadonlyArray<Group>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListGroupsForUserResponse = Schema.Struct({
  Groups: Schema.Array(Group),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListInstanceProfileTagsRequest = {
  readonly InstanceProfileName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListInstanceProfileTagsRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListInstanceProfileTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListInstanceProfileTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListInstanceProfilesRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListInstanceProfilesRequest = Schema.Struct({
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
          expected: "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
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
});

export type ListInstanceProfilesResponse = {
  readonly InstanceProfiles: globalThis.ReadonlyArray<InstanceProfile>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListInstanceProfilesResponse = Schema.Struct({
  InstanceProfiles: Schema.Array(InstanceProfile),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListInstanceProfilesForRoleRequest = {
  readonly RoleName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListInstanceProfilesForRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListInstanceProfilesForRoleResponse = {
  readonly InstanceProfiles: globalThis.ReadonlyArray<InstanceProfile>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListInstanceProfilesForRoleResponse = Schema.Struct({
  InstanceProfiles: Schema.Array(InstanceProfile),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListMFADeviceTagsRequest = {
  readonly SerialNumber: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListMFADeviceTagsRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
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
});

export type ListMFADeviceTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListMFADeviceTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListMFADevicesRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListMFADevicesRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type ListMFADevicesResponse = {
  readonly MFADevices: globalThis.ReadonlyArray<MFADevice>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListMFADevicesResponse = Schema.Struct({
  MFADevices: Schema.Array(MFADevice),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListOpenIDConnectProviderTagsRequest = {
  readonly OpenIDConnectProviderArn: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListOpenIDConnectProviderTagsRequest = Schema.Struct({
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
});

export type ListOpenIDConnectProviderTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListOpenIDConnectProviderTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListOpenIDConnectProvidersRequest = { readonly [x: string]: never };

export const ListOpenIDConnectProvidersRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ListOpenIDConnectProvidersResponse = {
  readonly OpenIDConnectProviderList?: globalThis.ReadonlyArray<OpenIDConnectProviderListEntry>;
};

export const ListOpenIDConnectProvidersResponse = Schema.Struct({
  OpenIDConnectProviderList: Schema.optionalKey(
    Schema.Array(OpenIDConnectProviderListEntry),
  ),
});

export type ListOrganizationsFeaturesRequest = { readonly [x: string]: never };

export const ListOrganizationsFeaturesRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ListOrganizationsFeaturesResponse = {
  readonly OrganizationId?: string;
  readonly EnabledFeatures?: globalThis.ReadonlyArray<FeatureType>;
};

export const ListOrganizationsFeaturesResponse = Schema.Struct({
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
});

export type ListPoliciesRequest = {
  readonly Scope?: PolicyScopeType;
  readonly OnlyAttached?: boolean;
  readonly PathPrefix?: string;
  readonly PolicyUsageFilter?: PolicyUsageType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListPoliciesRequest = Schema.Struct({
  Scope: Schema.optionalKey(PolicyScopeType),
  OnlyAttached: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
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
});

export type ListPoliciesResponse = {
  readonly Policies?: globalThis.ReadonlyArray<Policy>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListPoliciesResponse = Schema.Struct({
  Policies: Schema.optionalKey(Schema.Array(Policy)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListPoliciesGrantingServiceAccessRequest = {
  readonly Marker?: string;
  readonly Arn: string;
  readonly ServiceNamespaces: globalThis.ReadonlyArray<string>;
};

export const ListPoliciesGrantingServiceAccessRequest = Schema.Struct({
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
});

export type ListPoliciesGrantingServiceAccessResponse = {
  readonly PoliciesGrantingServiceAccess: globalThis.ReadonlyArray<ListPoliciesGrantingServiceAccessEntry>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListPoliciesGrantingServiceAccessResponse = Schema.Struct({
  PoliciesGrantingServiceAccess: Schema.Array(
    ListPoliciesGrantingServiceAccessEntry,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListPolicyTagsRequest = {
  readonly PolicyArn: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListPolicyTagsRequest = Schema.Struct({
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
});

export type ListPolicyTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListPolicyTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListPolicyVersionsRequest = {
  readonly PolicyArn: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListPolicyVersionsRequest = Schema.Struct({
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
});

export type ListPolicyVersionsResponse = {
  readonly Versions?: globalThis.ReadonlyArray<PolicyVersion>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListPolicyVersionsResponse = Schema.Struct({
  Versions: Schema.optionalKey(Schema.Array(PolicyVersion)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListRolePoliciesRequest = {
  readonly RoleName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListRolePoliciesRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListRolePoliciesResponse = {
  readonly PolicyNames: globalThis.ReadonlyArray<string>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListRolePoliciesResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListRoleTagsRequest = {
  readonly RoleName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListRoleTagsRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListRoleTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListRoleTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListRolesRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListRolesRequest = Schema.Struct({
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
          expected: "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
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
});

export type ListRolesResponse = {
  readonly Roles: globalThis.ReadonlyArray<Role>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListRolesResponse = Schema.Struct({
  Roles: Schema.Array(Role),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListSAMLProviderTagsRequest = {
  readonly SAMLProviderArn: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListSAMLProviderTagsRequest = Schema.Struct({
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
});

export type ListSAMLProviderTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListSAMLProviderTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListSAMLProvidersRequest = { readonly [x: string]: never };

export const ListSAMLProvidersRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ListSAMLProvidersResponse = {
  readonly SAMLProviderList?: globalThis.ReadonlyArray<SAMLProviderListEntry>;
};

export const ListSAMLProvidersResponse = Schema.Struct({
  SAMLProviderList: Schema.optionalKey(Schema.Array(SAMLProviderListEntry)),
});

export type ListSSHPublicKeysRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListSSHPublicKeysRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type ListSSHPublicKeysResponse = {
  readonly SSHPublicKeys?: globalThis.ReadonlyArray<SSHPublicKeyMetadata>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListSSHPublicKeysResponse = Schema.Struct({
  SSHPublicKeys: Schema.optionalKey(Schema.Array(SSHPublicKeyMetadata)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListServerCertificateTagsRequest = {
  readonly ServerCertificateName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListServerCertificateTagsRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListServerCertificateTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListServerCertificateTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListServerCertificatesRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListServerCertificatesRequest = Schema.Struct({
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
          expected: "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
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
});

export type ListServerCertificatesResponse = {
  readonly ServerCertificateMetadataList: globalThis.ReadonlyArray<ServerCertificateMetadata>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListServerCertificatesResponse = Schema.Struct({
  ServerCertificateMetadataList: Schema.Array(ServerCertificateMetadata),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListServiceSpecificCredentialsRequest = {
  readonly UserName?: string;
  readonly ServiceName?: string;
  readonly AllUsers?: boolean;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListServiceSpecificCredentialsRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type ListServiceSpecificCredentialsResponse = {
  readonly ServiceSpecificCredentials?: globalThis.ReadonlyArray<ServiceSpecificCredentialMetadata>;
  readonly Marker?: string;
  readonly IsTruncated?: boolean;
};

export const ListServiceSpecificCredentialsResponse = Schema.Struct({
  ServiceSpecificCredentials: Schema.optionalKey(
    Schema.Array(ServiceSpecificCredentialMetadata),
  ),
  Marker: Schema.optionalKey(Schema.String),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListSigningCertificatesRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListSigningCertificatesRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type ListSigningCertificatesResponse = {
  readonly Certificates: globalThis.ReadonlyArray<SigningCertificate>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListSigningCertificatesResponse = Schema.Struct({
  Certificates: Schema.Array(SigningCertificate),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListUserPoliciesRequest = {
  readonly UserName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListUserPoliciesRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListUserPoliciesResponse = {
  readonly PolicyNames: globalThis.ReadonlyArray<string>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListUserPoliciesResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListUserTagsRequest = {
  readonly UserName: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListUserTagsRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type ListUserTagsResponse = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListUserTagsResponse = Schema.Struct({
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
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListUsersRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListUsersRequest = Schema.Struct({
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
          expected: "a string matching the RegExp ^\\u002F[\\u0021-\\u007F]*$",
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
});

export type ListUsersResponse = {
  readonly Users: globalThis.ReadonlyArray<User>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListUsersResponse = Schema.Struct({
  Users: Schema.Array(User),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListVirtualMFADevicesRequest = {
  readonly AssignmentStatus?: AssignmentStatusType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListVirtualMFADevicesRequest = Schema.Struct({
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
});

export type ListVirtualMFADevicesResponse = {
  readonly VirtualMFADevices: globalThis.ReadonlyArray<VirtualMFADevice>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListVirtualMFADevicesResponse = Schema.Struct({
  VirtualMFADevices: Schema.Array(VirtualMFADevice),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type PutAccountPropertiesRequest = {
  readonly Properties: AccountPropertiesMapType;
};

export const PutAccountPropertiesRequest = Schema.Struct({
  Properties: AccountPropertiesMapType,
});

export type PutAccountPropertiesResponse = {
  readonly [x: string]: Schema.Json;
};

export const PutAccountPropertiesResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PutGroupPolicyRequest = {
  readonly GroupName: string;
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const PutGroupPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type PutRolePermissionsBoundaryRequest = {
  readonly RoleName: string;
  readonly PermissionsBoundary: string;
};

export const PutRolePermissionsBoundaryRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type PutRolePolicyRequest = {
  readonly RoleName: string;
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const PutRolePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type PutUserPermissionsBoundaryRequest = {
  readonly UserName: string;
  readonly PermissionsBoundary: string;
};

export const PutUserPermissionsBoundaryRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type PutUserPolicyRequest = {
  readonly UserName: string;
  readonly PolicyName: string;
  readonly PolicyDocument: string;
};

export const PutUserPolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type RejectDelegationRequestRequest = {
  readonly DelegationRequestId: string;
  readonly Notes?: string;
};

export const RejectDelegationRequestRequest = Schema.Struct({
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
});

export type RemoveClientIDFromOpenIDConnectProviderRequest = {
  readonly OpenIDConnectProviderArn: string;
  readonly ClientID: string;
};

export const RemoveClientIDFromOpenIDConnectProviderRequest = Schema.Struct({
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
});

export type RemoveRoleFromInstanceProfileRequest = {
  readonly InstanceProfileName: string;
  readonly RoleName: string;
};

export const RemoveRoleFromInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type RemoveUserFromGroupRequest = {
  readonly GroupName: string;
  readonly UserName: string;
};

export const RemoveUserFromGroupRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
});

export type ResetServiceSpecificCredentialRequest = {
  readonly UserName?: string;
  readonly ServiceSpecificCredentialId: string;
};

export const ResetServiceSpecificCredentialRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type ResetServiceSpecificCredentialResponse = {
  readonly ServiceSpecificCredential?: ServiceSpecificCredential;
};

export const ResetServiceSpecificCredentialResponse = Schema.Struct({
  ServiceSpecificCredential: Schema.optionalKey(ServiceSpecificCredential),
});

export type ResyncMFADeviceRequest = {
  readonly UserName: string;
  readonly SerialNumber: string;
  readonly AuthenticationCode1: string;
  readonly AuthenticationCode2: string;
};

export const ResyncMFADeviceRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
      ),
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
});

export type SendDelegationTokenRequest = {
  readonly DelegationRequestId: string;
};

export const SendDelegationTokenRequest = Schema.Struct({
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
});

export type SetDefaultPolicyVersionRequest = {
  readonly PolicyArn: string;
  readonly VersionId: string;
};

export const SetDefaultPolicyVersionRequest = Schema.Struct({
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
});

export type SetSecurityTokenServicePreferencesRequest = {
  readonly GlobalEndpointTokenVersion: GlobalEndpointTokenVersion;
};

export const SetSecurityTokenServicePreferencesRequest = Schema.Struct({
  GlobalEndpointTokenVersion: GlobalEndpointTokenVersion,
});

export type SimulateCustomPolicyRequest = {
  readonly PolicyInputList: globalThis.ReadonlyArray<string>;
  readonly PermissionsBoundaryPolicyInputList?: globalThis.ReadonlyArray<string>;
  readonly OrderedOrganizationPolicyInputList?: globalThis.ReadonlyArray<OrderedOrganizationPolicyType>;
  readonly ActionNames: globalThis.ReadonlyArray<string>;
  readonly ResourceArns?: globalThis.ReadonlyArray<string>;
  readonly ResourcePolicy?: string;
  readonly ResourceOwner?: string;
  readonly CallerArn?: string;
  readonly ContextEntries?: globalThis.ReadonlyArray<ContextEntry>;
  readonly ResourceHandlingOption?: string;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const SimulateCustomPolicyRequest = Schema.Struct({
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
});

export type SimulatePolicyResponse = {
  readonly EvaluationResults?: globalThis.ReadonlyArray<EvaluationResult>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const SimulatePolicyResponse = Schema.Struct({
  EvaluationResults: Schema.optionalKey(Schema.Array(EvaluationResult)),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type PolicyEvaluationException = { readonly message?: string };

export const PolicyEvaluationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SimulatePrincipalPolicyRequest = {
  readonly PolicySourceArn: string;
  readonly PolicyInputList?: globalThis.ReadonlyArray<string>;
  readonly PermissionsBoundaryPolicyInputList?: globalThis.ReadonlyArray<string>;
  readonly PolicyExclusionList?: globalThis.ReadonlyArray<PolicyIdentifier>;
  readonly ActionNames: globalThis.ReadonlyArray<string>;
  readonly ResourceArns?: globalThis.ReadonlyArray<string>;
  readonly ResourcePolicy?: string;
  readonly ResourceOwner?: string;
  readonly CallerArn?: string;
  readonly ContextEntries?: globalThis.ReadonlyArray<ContextEntry>;
  readonly ResourceHandlingOption?: string;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const SimulatePrincipalPolicyRequest = Schema.Struct({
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
});

export type TagInstanceProfileRequest = {
  readonly InstanceProfileName: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type TagMFADeviceRequest = {
  readonly SerialNumber: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagMFADeviceRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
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
});

export type TagOpenIDConnectProviderRequest = {
  readonly OpenIDConnectProviderArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagOpenIDConnectProviderRequest = Schema.Struct({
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
});

export type TagPolicyRequest = {
  readonly PolicyArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagPolicyRequest = Schema.Struct({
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
});

export type TagRoleRequest = {
  readonly RoleName: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type TagSAMLProviderRequest = {
  readonly SAMLProviderArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagSAMLProviderRequest = Schema.Struct({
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
});

export type TagServerCertificateRequest = {
  readonly ServerCertificateName: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagServerCertificateRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type TagUserRequest = {
  readonly UserName: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagUserRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type UntagInstanceProfileRequest = {
  readonly InstanceProfileName: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagInstanceProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type UntagMFADeviceRequest = {
  readonly SerialNumber: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagMFADeviceRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]+$" },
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
});

export type UntagOpenIDConnectProviderRequest = {
  readonly OpenIDConnectProviderArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagOpenIDConnectProviderRequest = Schema.Struct({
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
});

export type UntagPolicyRequest = {
  readonly PolicyArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagPolicyRequest = Schema.Struct({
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
});

export type UntagRoleRequest = {
  readonly RoleName: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type UntagSAMLProviderRequest = {
  readonly SAMLProviderArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagSAMLProviderRequest = Schema.Struct({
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
});

export type UntagServerCertificateRequest = {
  readonly ServerCertificateName: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagServerCertificateRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type UntagUserRequest = {
  readonly UserName: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagUserRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type UpdateAccessKeyRequest = {
  readonly UserName?: string;
  readonly AccessKeyId: string;
  readonly Status: StatusType;
};

export const UpdateAccessKeyRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type UpdateAccountPasswordPolicyRequest = {
  readonly MinimumPasswordLength?: number;
  readonly RequireSymbols?: boolean;
  readonly RequireNumbers?: boolean;
  readonly RequireUppercaseCharacters?: boolean;
  readonly RequireLowercaseCharacters?: boolean;
  readonly AllowUsersToChangePassword?: boolean;
  readonly MaxPasswordAge?: number;
  readonly PasswordReusePrevention?: number;
  readonly HardExpiry?: boolean;
};

export const UpdateAccountPasswordPolicyRequest = Schema.Struct({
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
});

export type UpdateAssumeRolePolicyRequest = {
  readonly RoleName: string;
  readonly PolicyDocument: string;
};

export const UpdateAssumeRolePolicyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type UpdateDelegationRequestRequest = {
  readonly DelegationRequestId: string;
  readonly Notes?: string;
};

export const UpdateDelegationRequestRequest = Schema.Struct({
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
});

export type UpdateGroupRequest = {
  readonly GroupName: string;
  readonly NewPath?: string;
  readonly NewGroupName?: string;
};

export const UpdateGroupRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type UpdateLoginProfileRequest = {
  readonly UserName: string;
  readonly Password?: string;
  readonly PasswordResetRequired?: boolean;
};

export const UpdateLoginProfileRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type UpdateOpenIDConnectProviderThumbprintRequest = {
  readonly OpenIDConnectProviderArn: string;
  readonly ThumbprintList: globalThis.ReadonlyArray<string>;
};

export const UpdateOpenIDConnectProviderThumbprintRequest = Schema.Struct({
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
});

export type UpdateRoleRequest = {
  readonly RoleName: string;
  readonly Description?: string;
  readonly MaxSessionDuration?: number;
};

export const UpdateRoleRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
});

export type UpdateRoleResponse = { readonly [x: string]: Schema.Json };

export const UpdateRoleResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UpdateRoleDescriptionRequest = {
  readonly RoleName: string;
  readonly Description: string;
};

export const UpdateRoleDescriptionRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type UpdateRoleDescriptionResponse = { readonly Role?: Role };

export const UpdateRoleDescriptionResponse = Schema.Struct({
  Role: Schema.optionalKey(Role),
});

export type UpdateSAMLProviderRequest = {
  readonly SAMLMetadataDocument?: string;
  readonly SAMLProviderArn: string;
  readonly AssertionEncryptionMode?: AssertionEncryptionModeType;
  readonly AddPrivateKey?: string;
  readonly RemovePrivateKey?: string;
};

export const UpdateSAMLProviderRequest = Schema.Struct({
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
});

export type UpdateSAMLProviderResponse = { readonly SAMLProviderArn?: string };

export const UpdateSAMLProviderResponse = Schema.Struct({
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
});

export type UpdateSSHPublicKeyRequest = {
  readonly UserName: string;
  readonly SSHPublicKeyId: string;
  readonly Status: StatusType;
};

export const UpdateSSHPublicKeyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
});

export type UpdateServerCertificateRequest = {
  readonly ServerCertificateName: string;
  readonly NewPath?: string;
  readonly NewServerCertificateName?: string;
};

export const UpdateServerCertificateRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type UpdateServiceSpecificCredentialRequest = {
  readonly UserName?: string;
  readonly ServiceSpecificCredentialId: string;
  readonly Status: StatusType;
};

export const UpdateServiceSpecificCredentialRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type UpdateSigningCertificateRequest = {
  readonly UserName?: string;
  readonly CertificateId: string;
  readonly Status: StatusType;
};

export const UpdateSigningCertificateRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
});

export type UpdateUserRequest = {
  readonly UserName: string;
  readonly NewPath?: string;
  readonly NewUserName?: string;
};

export const UpdateUserRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
});

export type UploadSSHPublicKeyRequest = {
  readonly UserName: string;
  readonly SSHPublicKeyBody: string;
};

export const UploadSSHPublicKeyRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type UploadSSHPublicKeyResponse = {
  readonly SSHPublicKey?: SSHPublicKey;
};

export const UploadSSHPublicKeyResponse = Schema.Struct({
  SSHPublicKey: Schema.optionalKey(SSHPublicKey),
});

export type DuplicateSSHPublicKeyException = { readonly message?: string };

export const DuplicateSSHPublicKeyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidPublicKeyException = { readonly message?: string };

export const InvalidPublicKeyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UploadServerCertificateRequest = {
  readonly Path?: string;
  readonly ServerCertificateName: string;
  readonly CertificateBody: string;
  readonly PrivateKey: string;
  readonly CertificateChain?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const UploadServerCertificateRequest = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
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
});

export type UploadServerCertificateResponse = {
  readonly ServerCertificateMetadata?: ServerCertificateMetadata;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const UploadServerCertificateResponse = Schema.Struct({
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
});

export type KeyPairMismatchException = { readonly message?: string };

export const KeyPairMismatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MalformedCertificateException = { readonly message?: string };

export const MalformedCertificateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UploadSigningCertificateRequest = {
  readonly UserName?: string;
  readonly CertificateBody: string;
};

export const UploadSigningCertificateRequest = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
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
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
});

export type UploadSigningCertificateResponse = {
  readonly Certificate: SigningCertificate;
};

export const UploadSigningCertificateResponse = Schema.Struct({
  Certificate: SigningCertificate,
});

export type DuplicateCertificateException = { readonly message?: string };

export const DuplicateCertificateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidCertificateException = { readonly message?: string };

export const InvalidCertificateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

const iamErrors = {
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModification",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  NoSuchEntityException: {
    name: "NoSuchEntityException",
    code: "NoSuchEntity",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchEntityException,
  },
  ServiceFailureException: {
    name: "ServiceFailureException",
    code: "ServiceFailure",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServiceFailureException,
  },
  EntityAlreadyExistsException: {
    name: "EntityAlreadyExistsException",
    code: "EntityAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: EntityAlreadyExistsException,
  },
  InvalidInputException: {
    name: "InvalidInputException",
    code: "InvalidInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInputException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceeded",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: LimitExceededException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    code: "MalformedPolicyDocument",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedPolicyDocumentException,
  },
  NameConflictException: {
    name: "NameConflictException",
    code: "NameConflict",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: NameConflictException,
  },
  RoleModifiedException: {
    name: "RoleModifiedException",
    code: "RoleModified",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: RoleModifiedException,
  },
  RoleTemplateDisabledException: {
    name: "RoleTemplateDisabledException",
    code: "RoleTemplateDisabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RoleTemplateDisabledException,
  },
  UnmodifiableEntityException: {
    name: "UnmodifiableEntityException",
    code: "UnmodifiableEntity",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnmodifiableEntityException,
  },
  PolicyNotAttachableException: {
    name: "PolicyNotAttachableException",
    code: "PolicyNotAttachable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyNotAttachableException,
  },
  EntityTemporarilyUnmodifiableException: {
    name: "EntityTemporarilyUnmodifiableException",
    code: "EntityTemporarilyUnmodifiable",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: EntityTemporarilyUnmodifiableException,
  },
  InvalidUserTypeException: {
    name: "InvalidUserTypeException",
    code: "InvalidUserType",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidUserTypeException,
  },
  PasswordPolicyViolationException: {
    name: "PasswordPolicyViolationException",
    code: "PasswordPolicyViolation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PasswordPolicyViolationException,
  },
  OpenIdIdpCommunicationErrorException: {
    name: "OpenIdIdpCommunicationErrorException",
    code: "OpenIdIdpCommunicationError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OpenIdIdpCommunicationErrorException,
  },
  ServiceNotSupportedException: {
    name: "ServiceNotSupportedException",
    code: "NotSupportedService",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ServiceNotSupportedException,
  },
  DeleteConflictException: {
    name: "DeleteConflictException",
    code: "DeleteConflict",
    fault: "client",
    httpStatus: 409,
    retryable: null,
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
    code: "FeatureDisabled",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: FeatureDisabledException,
  },
  InvalidAuthenticationCodeException: {
    name: "InvalidAuthenticationCodeException",
    code: "InvalidAuthenticationCode",
    fault: "client",
    httpStatus: 403,
    retryable: null,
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
    code: "FeatureEnabled",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: FeatureEnabledException,
  },
  ReportGenerationLimitExceededException: {
    name: "ReportGenerationLimitExceededException",
    code: "ReportGenerationLimitExceeded",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ReportGenerationLimitExceededException,
  },
  CredentialReportExpiredException: {
    name: "CredentialReportExpiredException",
    code: "ReportExpired",
    fault: "client",
    httpStatus: 410,
    retryable: null,
    schema: CredentialReportExpiredException,
  },
  CredentialReportNotPresentException: {
    name: "CredentialReportNotPresentException",
    code: "ReportNotPresent",
    fault: "client",
    httpStatus: 410,
    retryable: null,
    schema: CredentialReportNotPresentException,
  },
  CredentialReportNotReadyException: {
    name: "CredentialReportNotReadyException",
    code: "ReportInProgress",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: CredentialReportNotReadyException,
  },
  UnrecognizedPublicKeyEncodingException: {
    name: "UnrecognizedPublicKeyEncodingException",
    code: "UnrecognizedPublicKeyEncoding",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnrecognizedPublicKeyEncodingException,
  },
  PolicyEvaluationException: {
    name: "PolicyEvaluationException",
    code: "PolicyEvaluation",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: PolicyEvaluationException,
  },
  DuplicateSSHPublicKeyException: {
    name: "DuplicateSSHPublicKeyException",
    code: "DuplicateSSHPublicKey",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicateSSHPublicKeyException,
  },
  InvalidPublicKeyException: {
    name: "InvalidPublicKeyException",
    code: "InvalidPublicKey",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPublicKeyException,
  },
  KeyPairMismatchException: {
    name: "KeyPairMismatchException",
    code: "KeyPairMismatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KeyPairMismatchException,
  },
  MalformedCertificateException: {
    name: "MalformedCertificateException",
    code: "MalformedCertificate",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedCertificateException,
  },
  DuplicateCertificateException: {
    name: "DuplicateCertificateException",
    code: "DuplicateCertificate",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: DuplicateCertificateException,
  },
  InvalidCertificateException: {
    name: "InvalidCertificateException",
    code: "InvalidCertificate",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCertificateException,
  },
};

const acceptDelegationRequestOperation = {
  name: "AcceptDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AcceptDelegationRequestRequest,
      "AcceptDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
        ]),
    ),
  },
  input: AcceptDelegationRequestRequest,
  output: awsQueryEmptyOutput("AcceptDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const acquireRoleOperation = {
  name: "AcquireRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AcquireRoleRequest,
      "AcquireRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TemplateArn", String(_value.TemplateArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateMinorVersion),
              (_field) => [
                Fx.Tuple.make("TemplateMinorVersion", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ReplacementValues),
              (_field) =>
                Fx.Array.flatMap(
                  Fx.Record.toEntries(_field),
                  (entry1, index1) =>
                    Fx.Array.prepend(
                      Fx.Array.flatten([
                        Fx.Array.match(entry1[1].Values, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "ReplacementValues" +
                                "." +
                                "entry" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "value" +
                                "." +
                                "Values",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item3, index3) => [
                              Fx.Tuple.make(
                                "ReplacementValues" +
                                  "." +
                                  "entry" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "value" +
                                  "." +
                                  "Values" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index3 + 1),
                                String(_item3),
                              ),
                            ]),
                        }),
                      ]),
                      Fx.Tuple.make(
                        "ReplacementValues" +
                          "." +
                          "entry" +
                          "." +
                          (index1 + 1) +
                          "." +
                          "key",
                        entry1[0],
                      ),
                    ),
                ),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: AcquireRoleRequest,
  output: awsQueryOutput(
    "AcquireRole",
    AcquireRoleResponse.mapFields(
      Fx.Struct.evolve({
        Role: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              MaxSessionDuration: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              RoleLastUsed: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              SourceRoleTemplate: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      TemplateMinorVersion: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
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
  ],
} as const;

const addClientIDToOpenIDConnectProviderOperation = {
  name: "AddClientIDToOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddClientIDToOpenIDConnectProviderRequest,
      "AddClientIDToOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          [Fx.Tuple.make("ClientID", String(_value.ClientID))],
        ]),
    ),
  },
  input: AddClientIDToOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("AddClientIDToOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const addRoleToInstanceProfileOperation = {
  name: "AddRoleToInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddRoleToInstanceProfileRequest,
      "AddRoleToInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: AddRoleToInstanceProfileRequest,
  output: awsQueryEmptyOutput("AddRoleToInstanceProfile"),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const addUserToGroupOperation = {
  name: "AddUserToGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AddUserToGroupRequest,
      "AddUserToGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: AddUserToGroupRequest,
  output: awsQueryEmptyOutput("AddUserToGroup"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const associateDelegationRequestOperation = {
  name: "AssociateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AssociateDelegationRequestRequest,
      "AssociateDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
        ]),
    ),
  },
  input: AssociateDelegationRequestRequest,
  output: awsQueryEmptyOutput("AssociateDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const attachGroupPolicyOperation = {
  name: "AttachGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AttachGroupPolicyRequest,
      "AttachGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: AttachGroupPolicyRequest,
  output: awsQueryEmptyOutput("AttachGroupPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const attachRolePolicyOperation = {
  name: "AttachRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AttachRolePolicyRequest,
      "AttachRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: AttachRolePolicyRequest,
  output: awsQueryEmptyOutput("AttachRolePolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const attachUserPolicyOperation = {
  name: "AttachUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AttachUserPolicyRequest,
      "AttachUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: AttachUserPolicyRequest,
  output: awsQueryEmptyOutput("AttachUserPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const changePasswordOperation = {
  name: "ChangePassword",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ChangePasswordRequest,
      "ChangePassword",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("OldPassword", String(_value.OldPassword))],
          [Fx.Tuple.make("NewPassword", String(_value.NewPassword))],
        ]),
    ),
  },
  input: ChangePasswordRequest,
  output: awsQueryEmptyOutput("ChangePassword"),
  errors: [
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.InvalidUserTypeException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PasswordPolicyViolationException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createAccessKeyOperation = {
  name: "CreateAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateAccessKeyRequest,
      "CreateAccessKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateAccessKeyRequest,
  output: awsQueryOutput("CreateAccessKey", CreateAccessKeyResponse),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createAccountAliasOperation = {
  name: "CreateAccountAlias",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateAccountAliasRequest,
      "CreateAccountAlias",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AccountAlias", String(_value.AccountAlias))],
        ]),
    ),
  },
  input: CreateAccountAliasRequest,
  output: awsQueryEmptyOutput("CreateAccountAlias"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createDelegationRequestOperation = {
  name: "CreateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateDelegationRequestRequest,
      "CreateDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OwnerAccountId),
              (_field) => [Fx.Tuple.make("OwnerAccountId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("Description", String(_value.Description))],
          Fx.Array.flatten([
            Fx.Option.getOrElse(
              Fx.Option.map(
                Fx.Option.fromUndefinedOr(_value.Permissions.PolicyTemplateArn),
                (_field) => [
                  Fx.Tuple.make(
                    "Permissions" + "." + "PolicyTemplateArn",
                    String(_field),
                  ),
                ],
              ),
              Fx.Array.empty,
            ),
            Fx.Option.getOrElse(
              Fx.Option.map(
                Fx.Option.fromUndefinedOr(_value.Permissions.Parameters),
                (_field) =>
                  Fx.Array.match(_field, {
                    onEmpty: () => [
                      Fx.Tuple.make("Permissions" + "." + "Parameters", ""),
                    ],
                    onNonEmpty: (items) =>
                      Fx.Array.flatMap(items, (_item2, index2) =>
                        Fx.Array.flatten([
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_item2.Name),
                              (_field) => [
                                Fx.Tuple.make(
                                  "Permissions" +
                                    "." +
                                    "Parameters" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index2 + 1) +
                                    "." +
                                    "Name",
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_item2.Values),
                              (_field) =>
                                Fx.Array.match(_field, {
                                  onEmpty: () => [
                                    Fx.Tuple.make(
                                      "Permissions" +
                                        "." +
                                        "Parameters" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index2 + 1) +
                                        "." +
                                        "Values",
                                      "",
                                    ),
                                  ],
                                  onNonEmpty: (items) =>
                                    Fx.Array.flatMap(
                                      items,
                                      (_item4, index4) => [
                                        Fx.Tuple.make(
                                          "Permissions" +
                                            "." +
                                            "Parameters" +
                                            "." +
                                            "member" +
                                            "." +
                                            (index2 + 1) +
                                            "." +
                                            "Values" +
                                            "." +
                                            "member" +
                                            "." +
                                            (index4 + 1),
                                          String(_item4),
                                        ),
                                      ],
                                    ),
                                }),
                            ),
                            Fx.Array.empty,
                          ),
                          Fx.Option.getOrElse(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_item2.Type),
                              (_field) => [
                                Fx.Tuple.make(
                                  "Permissions" +
                                    "." +
                                    "Parameters" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index2 + 1) +
                                    "." +
                                    "Type",
                                  String(_field),
                                ),
                              ],
                            ),
                            Fx.Array.empty,
                          ),
                        ]),
                      ),
                  }),
              ),
              Fx.Array.empty,
            ),
          ]),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequestMessage),
              (_field) => [Fx.Tuple.make("RequestMessage", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "RequestorWorkflowId",
              String(_value.RequestorWorkflowId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RedirectUrl),
              (_field) => [Fx.Tuple.make("RedirectUrl", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "NotificationChannel",
              String(_value.NotificationChannel),
            ),
          ],
          [Fx.Tuple.make("SessionDuration", String(_value.SessionDuration))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OnlySendByOwner),
              (_field) => [Fx.Tuple.make("OnlySendByOwner", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateDelegationRequestRequest,
  output: awsQueryOutput(
    "CreateDelegationRequest",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateDelegationRequestResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateDelegationRequestResponse,
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createGroupOperation = {
  name: "CreateGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateGroupRequest,
      "CreateGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
        ]),
    ),
  },
  input: CreateGroupRequest,
  output: awsQueryOutput("CreateGroup", CreateGroupResponse),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createInstanceProfileOperation = {
  name: "CreateInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateInstanceProfileRequest,
      "CreateInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateInstanceProfileRequest,
  output: awsQueryOutput(
    "CreateInstanceProfile",
    CreateInstanceProfileResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              Roles: (field) =>
                Schema.Union([
                  Schema.Struct({
                    member: Schema.ArrayEnsure(
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          MaxSessionDuration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RoleLastUsed: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          SourceRoleTemplate: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  TemplateMinorVersion: (field) =>
                                    Schema.toCodecStringTree(field),
                                }),
                              ),
                            ),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field),
                      Fx.SchemaTransformation.transform({
                        decode: ({ member: content }) => content,
                        encode: (content) => ({
                          member: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createLoginProfileOperation = {
  name: "CreateLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateLoginProfileRequest,
      "CreateLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Password),
              (_field) => [Fx.Tuple.make("Password", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PasswordResetRequired),
              (_field) => [
                Fx.Tuple.make("PasswordResetRequired", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateLoginProfileRequest,
  output: awsQueryOutput(
    "CreateLoginProfile",
    CreateLoginProfileResponse.mapFields(
      Fx.Struct.evolve({
        LoginProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PasswordResetRequired: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PasswordPolicyViolationException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createOpenIDConnectProviderOperation = {
  name: "CreateOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateOpenIDConnectProviderRequest,
      "CreateOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Url", String(_value.Url))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientIDList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ClientIDList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ClientIDList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ThumbprintList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ThumbprintList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ThumbprintList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateOpenIDConnectProviderRequest,
  output: awsQueryOutput(
    "CreateOpenIDConnectProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateOpenIDConnectProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateOpenIDConnectProviderResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.OpenIdIdpCommunicationErrorException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createPolicyOperation = {
  name: "CreatePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreatePolicyRequest,
      "CreatePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreatePolicyRequest,
  output: awsQueryOutput(
    "CreatePolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreatePolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreatePolicyResponse.mapFields(
        Fx.Struct.evolve({
          Policy: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    AttachmentCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    PermissionsBoundaryUsageCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    IsAttachable: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createPolicyVersionOperation = {
  name: "CreatePolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreatePolicyVersionRequest,
      "CreatePolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SetAsDefault),
              (_field) => [Fx.Tuple.make("SetAsDefault", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreatePolicyVersionRequest,
  output: awsQueryOutput(
    "CreatePolicyVersion",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreatePolicyVersionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreatePolicyVersionResponse.mapFields(
        Fx.Struct.evolve({
          PolicyVersion: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    IsDefaultVersion: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createRoleOperation = {
  name: "CreateRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateRoleRequest,
      "CreateRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [
            Fx.Tuple.make(
              "AssumeRolePolicyDocument",
              String(_value.AssumeRolePolicyDocument),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxSessionDuration),
              (_field) => [Fx.Tuple.make("MaxSessionDuration", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PermissionsBoundary),
              (_field) => [
                Fx.Tuple.make("PermissionsBoundary", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateRoleRequest,
  output: awsQueryOutput(
    "CreateRole",
    CreateRoleResponse.mapFields(
      Fx.Struct.evolve({
        Role: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              MaxSessionDuration: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              RoleLastUsed: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              SourceRoleTemplate: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      TemplateMinorVersion: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createSAMLProviderOperation = {
  name: "CreateSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateSAMLProviderRequest,
      "CreateSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "SAMLMetadataDocument",
              String(_value.SAMLMetadataDocument),
            ),
          ],
          [Fx.Tuple.make("Name", String(_value.Name))],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AssertionEncryptionMode),
              (_field) => [
                Fx.Tuple.make("AssertionEncryptionMode", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AddPrivateKey),
              (_field) => [Fx.Tuple.make("AddPrivateKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateSAMLProviderRequest,
  output: awsQueryOutput(
    "CreateSAMLProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateSAMLProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateSAMLProviderResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createServiceLinkedRoleOperation = {
  name: "CreateServiceLinkedRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateServiceLinkedRoleRequest,
      "CreateServiceLinkedRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AWSServiceName", String(_value.AWSServiceName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CustomSuffix),
              (_field) => [Fx.Tuple.make("CustomSuffix", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateServiceLinkedRoleRequest,
  output: awsQueryOutput(
    "CreateServiceLinkedRole",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateServiceLinkedRoleResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateServiceLinkedRoleResponse.mapFields(
        Fx.Struct.evolve({
          Role: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  MaxSessionDuration: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  PermissionsBoundary: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(field.schema.value),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                  RoleLastUsed: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  SourceRoleTemplate: (field) =>
                    Schema.optionalKey(
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          TemplateMinorVersion: (field) =>
                            Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createServiceSpecificCredentialOperation = {
  name: "CreateServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateServiceSpecificCredentialRequest,
      "CreateServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("ServiceName", String(_value.ServiceName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CredentialAgeDays),
              (_field) => [Fx.Tuple.make("CredentialAgeDays", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateServiceSpecificCredentialRequest,
  output: awsQueryOutput(
    "CreateServiceSpecificCredential",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateServiceSpecificCredentialResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateServiceSpecificCredentialResponse,
    ]),
  ),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceNotSupportedException,
  ],
} as const;

const createUserOperation = {
  name: "CreateUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateUserRequest,
      "CreateUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PermissionsBoundary),
              (_field) => [
                Fx.Tuple.make("PermissionsBoundary", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateUserRequest,
  output: awsQueryOutput(
    "CreateUser",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateUserResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateUserResponse.mapFields(
        Fx.Struct.evolve({
          User: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  PermissionsBoundary: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(field.schema.value),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const createVirtualMFADeviceOperation = {
  name: "CreateVirtualMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateVirtualMFADeviceRequest,
      "CreateVirtualMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "VirtualMFADeviceName",
              String(_value.VirtualMFADeviceName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateVirtualMFADeviceRequest,
  output: awsQueryOutput(
    "CreateVirtualMFADevice",
    CreateVirtualMFADeviceResponse.mapFields(
      Fx.Struct.evolve({
        VirtualMFADevice: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              User: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      PermissionsBoundary: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema,
                          ]),
                        ),
                      Tags: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deactivateMFADeviceOperation = {
  name: "DeactivateMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeactivateMFADeviceRequest,
      "DeactivateMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
        ]),
    ),
  },
  input: DeactivateMFADeviceRequest,
  output: awsQueryEmptyOutput("DeactivateMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteAccessKeyOperation = {
  name: "DeleteAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteAccessKeyRequest,
      "DeleteAccessKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("AccessKeyId", String(_value.AccessKeyId))],
        ]),
    ),
  },
  input: DeleteAccessKeyRequest,
  output: awsQueryEmptyOutput("DeleteAccessKey"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteAccountAliasOperation = {
  name: "DeleteAccountAlias",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteAccountAliasRequest,
      "DeleteAccountAlias",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AccountAlias", String(_value.AccountAlias))],
        ]),
    ),
  },
  input: DeleteAccountAliasRequest,
  output: awsQueryEmptyOutput("DeleteAccountAlias"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteAccountPasswordPolicyOperation = {
  name: "DeleteAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "DeleteAccountPasswordPolicy",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryEmptyOutput("DeleteAccountPasswordPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteGroupOperation = {
  name: "DeleteGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteGroupRequest,
      "DeleteGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
        ]),
    ),
  },
  input: DeleteGroupRequest,
  output: awsQueryEmptyOutput("DeleteGroup"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteGroupPolicyOperation = {
  name: "DeleteGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteGroupPolicyRequest,
      "DeleteGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: DeleteGroupPolicyRequest,
  output: awsQueryEmptyOutput("DeleteGroupPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteInstanceProfileOperation = {
  name: "DeleteInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteInstanceProfileRequest,
      "DeleteInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
        ]),
    ),
  },
  input: DeleteInstanceProfileRequest,
  output: awsQueryEmptyOutput("DeleteInstanceProfile"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteLoginProfileOperation = {
  name: "DeleteLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteLoginProfileRequest,
      "DeleteLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeleteLoginProfileRequest,
  output: awsQueryEmptyOutput("DeleteLoginProfile"),
  errors: [
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteOpenIDConnectProviderOperation = {
  name: "DeleteOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteOpenIDConnectProviderRequest,
      "DeleteOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
        ]),
    ),
  },
  input: DeleteOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("DeleteOpenIDConnectProvider"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deletePolicyOperation = {
  name: "DeletePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeletePolicyRequest,
      "DeletePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DeletePolicyRequest,
  output: awsQueryEmptyOutput("DeletePolicy"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deletePolicyVersionOperation = {
  name: "DeletePolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeletePolicyVersionRequest,
      "DeletePolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("VersionId", String(_value.VersionId))],
        ]),
    ),
  },
  input: DeletePolicyVersionRequest,
  output: awsQueryEmptyOutput("DeletePolicyVersion"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteRoleOperation = {
  name: "DeleteRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteRoleRequest,
      "DeleteRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: DeleteRoleRequest,
  output: awsQueryEmptyOutput("DeleteRole"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteRolePermissionsBoundaryOperation = {
  name: "DeleteRolePermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteRolePermissionsBoundaryRequest,
      "DeleteRolePermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: DeleteRolePermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("DeleteRolePermissionsBoundary"),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteRolePolicyOperation = {
  name: "DeleteRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteRolePolicyRequest,
      "DeleteRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: DeleteRolePolicyRequest,
  output: awsQueryEmptyOutput("DeleteRolePolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteSAMLProviderOperation = {
  name: "DeleteSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSAMLProviderRequest,
      "DeleteSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
        ]),
    ),
  },
  input: DeleteSAMLProviderRequest,
  output: awsQueryEmptyOutput("DeleteSAMLProvider"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteSSHPublicKeyOperation = {
  name: "DeleteSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSSHPublicKeyRequest,
      "DeleteSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyId", String(_value.SSHPublicKeyId))],
        ]),
    ),
  },
  input: DeleteSSHPublicKeyRequest,
  output: awsQueryEmptyOutput("DeleteSSHPublicKey"),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const deleteServerCertificateOperation = {
  name: "DeleteServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteServerCertificateRequest,
      "DeleteServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
        ]),
    ),
  },
  input: DeleteServerCertificateRequest,
  output: awsQueryEmptyOutput("DeleteServerCertificate"),
  errors: [
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteServiceLinkedRoleOperation = {
  name: "DeleteServiceLinkedRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteServiceLinkedRoleRequest,
      "DeleteServiceLinkedRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: DeleteServiceLinkedRoleRequest,
  output: awsQueryOutput(
    "DeleteServiceLinkedRole",
    DeleteServiceLinkedRoleResponse,
  ),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteServiceSpecificCredentialOperation = {
  name: "DeleteServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteServiceSpecificCredentialRequest,
      "DeleteServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServiceSpecificCredentialId",
              String(_value.ServiceSpecificCredentialId),
            ),
          ],
        ]),
    ),
  },
  input: DeleteServiceSpecificCredentialRequest,
  output: awsQueryEmptyOutput("DeleteServiceSpecificCredential"),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const deleteSigningCertificateOperation = {
  name: "DeleteSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteSigningCertificateRequest,
      "DeleteSigningCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("CertificateId", String(_value.CertificateId))],
        ]),
    ),
  },
  input: DeleteSigningCertificateRequest,
  output: awsQueryEmptyOutput("DeleteSigningCertificate"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteUserOperation = {
  name: "DeleteUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteUserRequest,
      "DeleteUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: DeleteUserRequest,
  output: awsQueryEmptyOutput("DeleteUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteUserPermissionsBoundaryOperation = {
  name: "DeleteUserPermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteUserPermissionsBoundaryRequest,
      "DeleteUserPermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: DeleteUserPermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("DeleteUserPermissionsBoundary"),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const deleteUserPolicyOperation = {
  name: "DeleteUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteUserPolicyRequest,
      "DeleteUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: DeleteUserPolicyRequest,
  output: awsQueryEmptyOutput("DeleteUserPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const deleteVirtualMFADeviceOperation = {
  name: "DeleteVirtualMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteVirtualMFADeviceRequest,
      "DeleteVirtualMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
        ]),
    ),
  },
  input: DeleteVirtualMFADeviceRequest,
  output: awsQueryEmptyOutput("DeleteVirtualMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DeleteConflictException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const detachGroupPolicyOperation = {
  name: "DetachGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetachGroupPolicyRequest,
      "DetachGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DetachGroupPolicyRequest,
  output: awsQueryEmptyOutput("DetachGroupPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const detachRolePolicyOperation = {
  name: "DetachRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetachRolePolicyRequest,
      "DetachRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DetachRolePolicyRequest,
  output: awsQueryEmptyOutput("DetachRolePolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const detachUserPolicyOperation = {
  name: "DetachUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetachUserPolicyRequest,
      "DetachUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: DetachUserPolicyRequest,
  output: awsQueryEmptyOutput("DetachUserPolicy"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const disableOrganizationsRootCredentialsManagementOperation = {
  name: "DisableOrganizationsRootCredentialsManagement",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DisableOrganizationsRootCredentialsManagementRequest,
      "DisableOrganizationsRootCredentialsManagement",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: DisableOrganizationsRootCredentialsManagementRequest,
  output: awsQueryOutput(
    "DisableOrganizationsRootCredentialsManagement",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DisableOrganizationsRootCredentialsManagementResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DisableOrganizationsRootCredentialsManagementResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const disableOrganizationsRootSessionsOperation = {
  name: "DisableOrganizationsRootSessions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DisableOrganizationsRootSessionsRequest,
      "DisableOrganizationsRootSessions",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: DisableOrganizationsRootSessionsRequest,
  output: awsQueryOutput(
    "DisableOrganizationsRootSessions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DisableOrganizationsRootSessionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DisableOrganizationsRootSessionsResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const disableOutboundWebIdentityFederationOperation = {
  name: "DisableOutboundWebIdentityFederation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "DisableOutboundWebIdentityFederation",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryEmptyOutput("DisableOutboundWebIdentityFederation"),
  errors: [iamErrors.FeatureDisabledException],
} as const;

const enableMFADeviceOperation = {
  name: "EnableMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EnableMFADeviceRequest,
      "EnableMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          [
            Fx.Tuple.make(
              "AuthenticationCode1",
              String(_value.AuthenticationCode1),
            ),
          ],
          [
            Fx.Tuple.make(
              "AuthenticationCode2",
              String(_value.AuthenticationCode2),
            ),
          ],
        ]),
    ),
  },
  input: EnableMFADeviceRequest,
  output: awsQueryEmptyOutput("EnableMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.InvalidAuthenticationCodeException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const enableOrganizationsRootCredentialsManagementOperation = {
  name: "EnableOrganizationsRootCredentialsManagement",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EnableOrganizationsRootCredentialsManagementRequest,
      "EnableOrganizationsRootCredentialsManagement",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: EnableOrganizationsRootCredentialsManagementRequest,
  output: awsQueryOutput(
    "EnableOrganizationsRootCredentialsManagement",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EnableOrganizationsRootCredentialsManagementResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EnableOrganizationsRootCredentialsManagementResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.CallerIsNotManagementAccountException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const enableOrganizationsRootSessionsOperation = {
  name: "EnableOrganizationsRootSessions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EnableOrganizationsRootSessionsRequest,
      "EnableOrganizationsRootSessions",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: EnableOrganizationsRootSessionsRequest,
  output: awsQueryOutput(
    "EnableOrganizationsRootSessions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EnableOrganizationsRootSessionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EnableOrganizationsRootSessionsResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.CallerIsNotManagementAccountException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const enableOutboundWebIdentityFederationOperation = {
  name: "EnableOutboundWebIdentityFederation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "EnableOutboundWebIdentityFederation",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "EnableOutboundWebIdentityFederation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EnableOutboundWebIdentityFederationResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EnableOutboundWebIdentityFederationResponse,
    ]),
  ),
  errors: [iamErrors.FeatureEnabledException],
} as const;

const generateCredentialReportOperation = {
  name: "GenerateCredentialReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "GenerateCredentialReport",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GenerateCredentialReport",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GenerateCredentialReportResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GenerateCredentialReportResponse,
    ]),
  ),
  errors: [iamErrors.LimitExceededException, iamErrors.ServiceFailureException],
} as const;

const generateOrganizationsAccessReportOperation = {
  name: "GenerateOrganizationsAccessReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GenerateOrganizationsAccessReportRequest,
      "GenerateOrganizationsAccessReport",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EntityPath", String(_value.EntityPath))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OrganizationsPolicyId),
              (_field) => [
                Fx.Tuple.make("OrganizationsPolicyId", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GenerateOrganizationsAccessReportRequest,
  output: awsQueryOutput(
    "GenerateOrganizationsAccessReport",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GenerateOrganizationsAccessReportResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GenerateOrganizationsAccessReportResponse,
    ]),
  ),
  errors: [iamErrors.ReportGenerationLimitExceededException],
} as const;

const generateServiceLastAccessedDetailsOperation = {
  name: "GenerateServiceLastAccessedDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GenerateServiceLastAccessedDetailsRequest,
      "GenerateServiceLastAccessedDetails",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("Arn", String(_value.Arn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Granularity),
              (_field) => [Fx.Tuple.make("Granularity", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GenerateServiceLastAccessedDetailsRequest,
  output: awsQueryOutput(
    "GenerateServiceLastAccessedDetails",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GenerateServiceLastAccessedDetailsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GenerateServiceLastAccessedDetailsResponse,
    ]),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getAccessKeyLastUsedOperation = {
  name: "GetAccessKeyLastUsed",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetAccessKeyLastUsedRequest,
      "GetAccessKeyLastUsed",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("AccessKeyId", String(_value.AccessKeyId))],
        ]),
    ),
  },
  input: GetAccessKeyLastUsedRequest,
  output: awsQueryOutput(
    "GetAccessKeyLastUsed",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccessKeyLastUsedResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccessKeyLastUsedResponse,
    ]),
  ),
  errors: [],
} as const;

const getAccountAuthorizationDetailsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      GetAccountAuthorizationDetailsRequest,
      "GetAccountAuthorizationDetails",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Filter), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Filter", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(
                      "Filter" + "." + "member" + "." + (index1 + 1),
                      String(_item1),
                    ),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetAccountAuthorizationDetailsRequest,
  output: awsQueryOutput(
    "GetAccountAuthorizationDetails",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccountAuthorizationDetailsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccountAuthorizationDetailsResponse.mapFields(
        Fx.Struct.evolve({
          UserDetailList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          UserPolicyList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          GroupList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AttachedManagedPolicies: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          GroupDetailList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          GroupPolicyList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AttachedManagedPolicies: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          RoleDetailList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          InstanceProfileList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        Roles: (field) =>
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                field.value.mapFields(
                                                  Fx.Struct.evolve({
                                                    MaxSessionDuration: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        Schema.toCodecStringTree(
                                                          field.schema,
                                                        ),
                                                      ),
                                                    PermissionsBoundary: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Literal(
                                                            "",
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode:
                                                                    () => ({}),
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          field.schema,
                                                        ]),
                                                      ),
                                                    Tags: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                    RoleLastUsed: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Literal(
                                                            "",
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode:
                                                                    () => ({}),
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          field.schema,
                                                        ]),
                                                      ),
                                                    SourceRoleTemplate: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            TemplateMinorVersion:
                                                              (field) =>
                                                                Schema.toCodecStringTree(
                                                                  field,
                                                                ),
                                                          }),
                                                        ),
                                                      ),
                                                  }),
                                                ),
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        Tags: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Struct({
                                                member: Schema.ArrayEnsure(
                                                  field.schema.value,
                                                ),
                                              }).pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: ({
                                                        member: content,
                                                      }) => content,
                                                      encode: (content) => ({
                                                        member: content,
                                                      }),
                                                    },
                                                  ),
                                                ),
                                              ),
                                              Schema.Trim.check(
                                                Schema.isMaxLength(0),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Tuple([]),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => [] as const,
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RolePolicyList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          AttachedManagedPolicies: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value,
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RoleLastUsed: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Policies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          AttachmentCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundaryUsageCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          IsAttachable: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PolicyVersionList: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          IsDefaultVersion: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const getAccountPasswordPolicyOperation = {
  name: "GetAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "GetAccountPasswordPolicy",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetAccountPasswordPolicy",
    GetAccountPasswordPolicyResponse.mapFields(
      Fx.Struct.evolve({
        PasswordPolicy: (field) =>
          Schema.Union([
            Schema.Literal("").pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: () => ({}),
                  encode: () => "",
                }),
              ),
            ),
            field.mapFields(
              Fx.Struct.evolve({
                MinimumPasswordLength: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireSymbols: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireNumbers: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireUppercaseCharacters: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                RequireLowercaseCharacters: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                AllowUsersToChangePassword: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                ExpirePasswords: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                MaxPasswordAge: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                PasswordReusePrevention: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                HardExpiry: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              }),
            ),
          ]),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getAccountPropertiesOperation = {
  name: "GetAccountProperties",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetAccountPropertiesRequest,
      "GetAccountProperties",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: GetAccountPropertiesRequest,
  output: awsQueryOutput(
    "GetAccountProperties",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccountPropertiesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccountPropertiesResponse.mapFields(
        Fx.Struct.evolve({
          Properties: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: field.schema.value,
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.ServiceFailureException],
} as const;

const getAccountSummaryOperation = {
  name: "GetAccountSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(Unit, "GetAccountSummary", "2010-05-08", (_value) =>
      Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetAccountSummary",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetAccountSummaryResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetAccountSummaryResponse.mapFields(
        Fx.Struct.evolve({
          SummaryMap: (field) =>
            Schema.optionalKey(
              Schema.Struct({
                entry: Schema.ArrayEnsure(
                  Schema.Struct({
                    key: field.schema.key,
                    value: Schema.toCodecStringTree(field.schema.value),
                  }),
                ).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: (rows) =>
                        Fx.Record.fromEntries(
                          Fx.Array.map(rows, (row) =>
                            Fx.Tuple.make(row.key, row.value),
                          ),
                        ),
                      encode: (value) =>
                        Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                          key: pair[0],
                          value: pair[1],
                        })),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ entry: content }) => content,
                    encode: (content) => ({
                      entry: content,
                    }),
                  }),
                ),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const getContextKeysForCustomPolicyOperation = {
  name: "GetContextKeysForCustomPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetContextKeysForCustomPolicyRequest,
      "GetContextKeysForCustomPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.PolicyInputList, {
            onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: GetContextKeysForCustomPolicyRequest,
  output: awsQueryOutput(
    "GetContextKeysForCustomPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetContextKeysForPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetContextKeysForPolicyResponse.mapFields(
        Fx.Struct.evolve({
          ContextKeyNames: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.InvalidInputException],
} as const;

const getContextKeysForPrincipalPolicyOperation = {
  name: "GetContextKeysForPrincipalPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetContextKeysForPrincipalPolicyRequest,
      "GetContextKeysForPrincipalPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicySourceArn", String(_value.PolicySourceArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyInputList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetContextKeysForPrincipalPolicyRequest,
  output: awsQueryOutput(
    "GetContextKeysForPrincipalPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetContextKeysForPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetContextKeysForPolicyResponse.mapFields(
        Fx.Struct.evolve({
          ContextKeyNames: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getCredentialReportOperation = {
  name: "GetCredentialReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(Unit, "GetCredentialReport", "2010-05-08", (_value) =>
      Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetCredentialReport",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetCredentialReportResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetCredentialReportResponse,
    ]),
  ),
  errors: [
    iamErrors.CredentialReportExpiredException,
    iamErrors.CredentialReportNotPresentException,
    iamErrors.CredentialReportNotReadyException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getDelegationRequestOperation = {
  name: "GetDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetDelegationRequestRequest,
      "GetDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DelegationPermissionCheck),
              (_field) => [
                Fx.Tuple.make("DelegationPermissionCheck", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetDelegationRequestRequest,
  output: awsQueryOutput(
    "GetDelegationRequest",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetDelegationRequestResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetDelegationRequestResponse.mapFields(
        Fx.Struct.evolve({
          DelegationRequest: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    Permissions: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Parameters: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      member: Schema.ArrayEnsure(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema.value),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema.value.mapFields(
                                            Fx.Struct.evolve({
                                              Values: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Struct({
                                                      member:
                                                        Schema.ArrayEnsure(
                                                          field.schema.value,
                                                        ),
                                                    }).pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: ({
                                                              member: content,
                                                            }) => content,
                                                            encode: (
                                                              content,
                                                            ) => ({
                                                              member: content,
                                                            }),
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    Schema.Trim.check(
                                                      Schema.isMaxLength(0),
                                                    ).pipe(
                                                      Schema.decodeTo(
                                                        Schema.Tuple([]),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () =>
                                                              [] as const,
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                  ]),
                                                ),
                                            }),
                                          ),
                                        ]),
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ member: content }) =>
                                            content,
                                          encode: (content) => ({
                                            member: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    RolePermissionRestrictionArns: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    SessionDuration: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    OnlySendByOwner: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getGroupOperation = {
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
  requestFields: {
    payload: awsQueryForm(GetGroupRequest, "GetGroup", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("GroupName", String(_value.GroupName))],
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Marker), (_field) => [
            Fx.Tuple.make("Marker", String(_field)),
          ]),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MaxItems),
            (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: GetGroupRequest,
  output: awsQueryOutput(
    "GetGroup",
    GetGroupResponse.mapFields(
      Fx.Struct.evolve({
        Users: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    PermissionsBoundary: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getGroupPolicyOperation = {
  name: "GetGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetGroupPolicyRequest,
      "GetGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: GetGroupPolicyRequest,
  output: awsQueryOutput("GetGroupPolicy", GetGroupPolicyResponse),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getHumanReadableSummaryOperation = {
  name: "GetHumanReadableSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetHumanReadableSummaryRequest,
      "GetHumanReadableSummary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("EntityArn", String(_value.EntityArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Locale),
              (_field) => [Fx.Tuple.make("Locale", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetHumanReadableSummaryRequest,
  output: awsQueryOutput(
    "GetHumanReadableSummary",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetHumanReadableSummaryResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetHumanReadableSummaryResponse,
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getInstanceProfileOperation = {
  name: "GetInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetInstanceProfileRequest,
      "GetInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
        ]),
    ),
  },
  input: GetInstanceProfileRequest,
  output: awsQueryOutput(
    "GetInstanceProfile",
    GetInstanceProfileResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              Roles: (field) =>
                Schema.Union([
                  Schema.Struct({
                    member: Schema.ArrayEnsure(
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          MaxSessionDuration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundary: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          RoleLastUsed: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          SourceRoleTemplate: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  TemplateMinorVersion: (field) =>
                                    Schema.toCodecStringTree(field),
                                }),
                              ),
                            ),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field),
                      Fx.SchemaTransformation.transform({
                        decode: ({ member: content }) => content,
                        encode: (content) => ({
                          member: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getLoginProfileOperation = {
  name: "GetLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetLoginProfileRequest,
      "GetLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetLoginProfileRequest,
  output: awsQueryOutput(
    "GetLoginProfile",
    GetLoginProfileResponse.mapFields(
      Fx.Struct.evolve({
        LoginProfile: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PasswordResetRequired: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getMFADeviceOperation = {
  name: "GetMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetMFADeviceRequest,
      "GetMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetMFADeviceRequest,
  output: awsQueryOutput(
    "GetMFADevice",
    GetMFADeviceResponse.mapFields(
      Fx.Struct.evolve({
        Certifications: (field) =>
          Schema.optionalKey(
            Schema.Struct({
              entry: Schema.ArrayEnsure(
                Schema.Struct({
                  key: field.schema.key,
                  value: field.schema.value,
                }),
              ).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: (rows) =>
                      Fx.Record.fromEntries(
                        Fx.Array.map(rows, (row) =>
                          Fx.Tuple.make(row.key, row.value),
                        ),
                      ),
                    encode: (value) =>
                      Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                        key: pair[0],
                        value: pair[1],
                      })),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field.schema),
                Fx.SchemaTransformation.transform({
                  decode: ({ entry: content }) => content,
                  encode: (content) => ({
                    entry: content,
                  }),
                }),
              ),
            ),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getOpenIDConnectProviderOperation = {
  name: "GetOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetOpenIDConnectProviderRequest,
      "GetOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
        ]),
    ),
  },
  input: GetOpenIDConnectProviderRequest,
  output: awsQueryOutput(
    "GetOpenIDConnectProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetOpenIDConnectProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetOpenIDConnectProviderResponse.mapFields(
        Fx.Struct.evolve({
          ClientIDList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          ThumbprintList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getOrganizationsAccessReportOperation = {
  name: "GetOrganizationsAccessReport",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetOrganizationsAccessReportRequest,
      "GetOrganizationsAccessReport",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("JobId", String(_value.JobId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SortKey),
              (_field) => [Fx.Tuple.make("SortKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetOrganizationsAccessReportRequest,
  output: awsQueryOutput(
    "GetOrganizationsAccessReport",
    GetOrganizationsAccessReportResponse.mapFields(
      Fx.Struct.evolve({
        NumberOfServicesAccessible: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        NumberOfServicesNotAccessed: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        AccessDetails: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                member: Schema.ArrayEnsure(
                  field.schema.value.mapFields(
                    Fx.Struct.evolve({
                      TotalAuthenticatedEntities: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: ({ member: content }) => content,
                    encode: (content) => ({
                      member: content,
                    }),
                  }),
                ),
              ),
              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                Schema.decodeTo(
                  Schema.Tuple([]),
                  Fx.SchemaTransformation.transform({
                    decode: () => [] as const,
                    encode: () => "",
                  }),
                ),
              ),
            ]),
          ),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const getOutboundWebIdentityFederationInfoOperation = {
  name: "GetOutboundWebIdentityFederationInfo",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      Unit,
      "GetOutboundWebIdentityFederationInfo",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: Unit,
  output: awsQueryOutput(
    "GetOutboundWebIdentityFederationInfo",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetOutboundWebIdentityFederationInfoResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetOutboundWebIdentityFederationInfoResponse.mapFields(
        Fx.Struct.evolve({
          JwtVendingEnabled: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.FeatureDisabledException],
} as const;

const getPolicyOperation = {
  name: "GetPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetPolicyRequest,
      "GetPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
        ]),
    ),
  },
  input: GetPolicyRequest,
  output: awsQueryOutput(
    "GetPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetPolicyResponse.mapFields(
        Fx.Struct.evolve({
          Policy: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    AttachmentCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    PermissionsBoundaryUsageCount: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    IsAttachable: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getPolicyVersionOperation = {
  name: "GetPolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetPolicyVersionRequest,
      "GetPolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("VersionId", String(_value.VersionId))],
        ]),
    ),
  },
  input: GetPolicyVersionRequest,
  output: awsQueryOutput(
    "GetPolicyVersion",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetPolicyVersionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetPolicyVersionResponse.mapFields(
        Fx.Struct.evolve({
          PolicyVersion: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    IsDefaultVersion: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getRoleOperation = {
  name: "GetRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(GetRoleRequest, "GetRole", "2010-05-08", (_value) =>
      Fx.Array.flatten([[Fx.Tuple.make("RoleName", String(_value.RoleName))]]),
    ),
  },
  input: GetRoleRequest,
  output: awsQueryOutput(
    "GetRole",
    GetRoleResponse.mapFields(
      Fx.Struct.evolve({
        Role: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              MaxSessionDuration: (field) =>
                Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              RoleLastUsed: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              SourceRoleTemplate: (field) =>
                Schema.optionalKey(
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      TemplateMinorVersion: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getRolePolicyOperation = {
  name: "GetRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetRolePolicyRequest,
      "GetRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: GetRolePolicyRequest,
  output: awsQueryOutput("GetRolePolicy", GetRolePolicyResponse),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getRoleTemplateVersionOperation = {
  name: "GetRoleTemplateVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetRoleTemplateVersionRequest,
      "GetRoleTemplateVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("TemplateArn", String(_value.TemplateArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MinorVersion),
              (_field) => [Fx.Tuple.make("MinorVersion", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetRoleTemplateVersionRequest,
  output: awsQueryOutput(
    "GetRoleTemplateVersion",
    GetRoleTemplateVersionResponse.mapFields(
      Fx.Struct.evolve({
        RoleTemplateVersion: (field) =>
          Schema.Union([
            Schema.Literal("").pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: () => ({}),
                  encode: () => "",
                }),
              ),
            ),
            field.mapFields(
              Fx.Struct.evolve({
                MajorVersion: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                DefaultMinorVersion: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                Enabled: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                MinorVersion: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                InlinePolicyTemplates: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                ManagedPolicyArns: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                ParametersDefinition: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(
                          field.schema.value.mapFields(
                            Fx.Struct.evolve({
                              IsRequired: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              Immutable: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                RoleTagsTemplate: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        member: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ member: content }) => content,
                            encode: (content) => ({
                              member: content,
                            }),
                          }),
                        ),
                      ),
                      Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                        Schema.decodeTo(
                          Schema.Tuple([]),
                          Fx.SchemaTransformation.transform({
                            decode: () => [] as const,
                            encode: () => "",
                          }),
                        ),
                      ),
                    ]),
                  ),
                MaxSessionDuration: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                VersionEnabled: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
              }),
            ),
          ]),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getSAMLProviderOperation = {
  name: "GetSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSAMLProviderRequest,
      "GetSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
        ]),
    ),
  },
  input: GetSAMLProviderRequest,
  output: awsQueryOutput(
    "GetSAMLProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetSAMLProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetSAMLProviderResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          PrivateKeyList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getSSHPublicKeyOperation = {
  name: "GetSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetSSHPublicKeyRequest,
      "GetSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyId", String(_value.SSHPublicKeyId))],
          [Fx.Tuple.make("Encoding", String(_value.Encoding))],
        ]),
    ),
  },
  input: GetSSHPublicKeyRequest,
  output: awsQueryOutput(
    "GetSSHPublicKey",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetSSHPublicKeyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetSSHPublicKeyResponse,
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.UnrecognizedPublicKeyEncodingException,
  ],
} as const;

const getServerCertificateOperation = {
  name: "GetServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServerCertificateRequest,
      "GetServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
        ]),
    ),
  },
  input: GetServerCertificateRequest,
  output: awsQueryOutput(
    "GetServerCertificate",
    GetServerCertificateResponse.mapFields(
      Fx.Struct.evolve({
        ServerCertificate: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getServiceLastAccessedDetailsOperation = {
  name: "GetServiceLastAccessedDetails",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServiceLastAccessedDetailsRequest,
      "GetServiceLastAccessedDetails",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("JobId", String(_value.JobId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetServiceLastAccessedDetailsRequest,
  output: awsQueryOutput(
    "GetServiceLastAccessedDetails",
    GetServiceLastAccessedDetailsResponse.mapFields(
      Fx.Struct.evolve({
        ServicesLastAccessed: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    TotalAuthenticatedEntities: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    TrackedActionsLastAccessed: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema.value),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.value,
                              ]),
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getServiceLastAccessedDetailsWithEntitiesOperation = {
  name: "GetServiceLastAccessedDetailsWithEntities",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServiceLastAccessedDetailsWithEntitiesRequest,
      "GetServiceLastAccessedDetailsWithEntities",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("JobId", String(_value.JobId))],
          [Fx.Tuple.make("ServiceNamespace", String(_value.ServiceNamespace))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetServiceLastAccessedDetailsWithEntitiesRequest,
  output: awsQueryOutput(
    "GetServiceLastAccessedDetailsWithEntities",
    GetServiceLastAccessedDetailsWithEntitiesResponse.mapFields(
      Fx.Struct.evolve({
        EntityDetailsList: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const getServiceLinkedRoleDeletionStatusOperation = {
  name: "GetServiceLinkedRoleDeletionStatus",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetServiceLinkedRoleDeletionStatusRequest,
      "GetServiceLinkedRoleDeletionStatus",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("DeletionTaskId", String(_value.DeletionTaskId))],
        ]),
    ),
  },
  input: GetServiceLinkedRoleDeletionStatusRequest,
  output: awsQueryOutput(
    "GetServiceLinkedRoleDeletionStatus",
    GetServiceLinkedRoleDeletionStatusResponse.mapFields(
      Fx.Struct.evolve({
        Reason: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  RoleUsageList: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema.value),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.value.mapFields(
                                Fx.Struct.evolve({
                                  Resources: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          member: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ member: content }) =>
                                                content,
                                              encode: (content) => ({
                                                member: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const getUserOperation = {
  name: "GetUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(GetUserRequest, "GetUser", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.UserName),
            (_field) => [Fx.Tuple.make("UserName", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: GetUserRequest,
  output: awsQueryOutput(
    "GetUser",
    GetUserResponse.mapFields(
      Fx.Struct.evolve({
        User: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PermissionsBoundary: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
              Tags: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const getUserPolicyOperation = {
  name: "GetUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetUserPolicyRequest,
      "GetUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
        ]),
    ),
  },
  input: GetUserPolicyRequest,
  output: awsQueryOutput("GetUserPolicy", GetUserPolicyResponse),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listAccessKeysOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListAccessKeysRequest,
      "ListAccessKeys",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAccessKeysRequest,
  output: awsQueryOutput(
    "ListAccessKeys",
    ListAccessKeysResponse.mapFields(
      Fx.Struct.evolve({
        AccessKeyMetadata: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value,
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listAccountAliasesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListAccountAliasesRequest,
      "ListAccountAliases",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAccountAliasesRequest,
  output: awsQueryOutput(
    "ListAccountAliases",
    ListAccountAliasesResponse.mapFields(
      Fx.Struct.evolve({
        AccountAliases: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listAttachedGroupPoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListAttachedGroupPoliciesRequest,
      "ListAttachedGroupPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAttachedGroupPoliciesRequest,
  output: awsQueryOutput(
    "ListAttachedGroupPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListAttachedGroupPoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListAttachedGroupPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          AttachedPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listAttachedRolePoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListAttachedRolePoliciesRequest,
      "ListAttachedRolePolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAttachedRolePoliciesRequest,
  output: awsQueryOutput(
    "ListAttachedRolePolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListAttachedRolePoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListAttachedRolePoliciesResponse.mapFields(
        Fx.Struct.evolve({
          AttachedPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listAttachedUserPoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListAttachedUserPoliciesRequest,
      "ListAttachedUserPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListAttachedUserPoliciesRequest,
  output: awsQueryOutput(
    "ListAttachedUserPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListAttachedUserPoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListAttachedUserPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          AttachedPolicies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listDelegationRequestsOperation = {
  name: "ListDelegationRequests",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListDelegationRequestsRequest,
      "ListDelegationRequests",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OwnerId),
              (_field) => [Fx.Tuple.make("OwnerId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListDelegationRequestsRequest,
  output: awsQueryOutput(
    "ListDelegationRequests",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListDelegationRequestsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListDelegationRequestsResponse.mapFields(
        Fx.Struct.evolve({
          DelegationRequests: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Permissions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    Parameters: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(
                                                      field.schema.value,
                                                    ),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.value.mapFields(
                                                  Fx.Struct.evolve({
                                                    Values: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          RolePermissionRestrictionArns: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          SessionDuration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          OnlySendByOwner: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          isTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listEntitiesForPolicyOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListEntitiesForPolicyRequest,
      "ListEntitiesForPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.EntityFilter),
              (_field) => [Fx.Tuple.make("EntityFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyUsageFilter),
              (_field) => [Fx.Tuple.make("PolicyUsageFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListEntitiesForPolicyRequest,
  output: awsQueryOutput(
    "ListEntitiesForPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListEntitiesForPolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListEntitiesForPolicyResponse.mapFields(
        Fx.Struct.evolve({
          PolicyGroups: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          PolicyUsers: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          PolicyRoles: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listGroupPoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListGroupPoliciesRequest,
      "ListGroupPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGroupPoliciesRequest,
  output: awsQueryOutput(
    "ListGroupPolicies",
    ListGroupPoliciesResponse.mapFields(
      Fx.Struct.evolve({
        PolicyNames: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listGroupsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListGroupsRequest,
      "ListGroups",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGroupsRequest,
  output: awsQueryOutput(
    "ListGroups",
    ListGroupsResponse.mapFields(
      Fx.Struct.evolve({
        Groups: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listGroupsForUserOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListGroupsForUserRequest,
      "ListGroupsForUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGroupsForUserRequest,
  output: awsQueryOutput(
    "ListGroupsForUser",
    ListGroupsForUserResponse.mapFields(
      Fx.Struct.evolve({
        Groups: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listInstanceProfileTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListInstanceProfileTagsRequest,
      "ListInstanceProfileTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListInstanceProfileTagsRequest,
  output: awsQueryOutput(
    "ListInstanceProfileTags",
    ListInstanceProfileTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listInstanceProfilesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListInstanceProfilesRequest,
      "ListInstanceProfiles",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListInstanceProfilesRequest,
  output: awsQueryOutput(
    "ListInstanceProfiles",
    ListInstanceProfilesResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfiles: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    Roles: (field) =>
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                MaxSessionDuration: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                PermissionsBoundary: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                Tags: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        member: Schema.ArrayEnsure(
                                          field.schema.value,
                                        ),
                                      }).pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: ({ member: content }) =>
                                              content,
                                            encode: (content) => ({
                                              member: content,
                                            }),
                                          }),
                                        ),
                                      ),
                                      Schema.Trim.check(
                                        Schema.isMaxLength(0),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Tuple([]),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => [] as const,
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                    ]),
                                  ),
                                RoleLastUsed: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                SourceRoleTemplate: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        TemplateMinorVersion: (field) =>
                                          Schema.toCodecStringTree(field),
                                      }),
                                    ),
                                  ),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listInstanceProfilesForRoleOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListInstanceProfilesForRoleRequest,
      "ListInstanceProfilesForRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListInstanceProfilesForRoleRequest,
  output: awsQueryOutput(
    "ListInstanceProfilesForRole",
    ListInstanceProfilesForRoleResponse.mapFields(
      Fx.Struct.evolve({
        InstanceProfiles: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    Roles: (field) =>
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                MaxSessionDuration: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                PermissionsBoundary: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                Tags: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        member: Schema.ArrayEnsure(
                                          field.schema.value,
                                        ),
                                      }).pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: ({ member: content }) =>
                                              content,
                                            encode: (content) => ({
                                              member: content,
                                            }),
                                          }),
                                        ),
                                      ),
                                      Schema.Trim.check(
                                        Schema.isMaxLength(0),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Tuple([]),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => [] as const,
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                    ]),
                                  ),
                                RoleLastUsed: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                SourceRoleTemplate: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        TemplateMinorVersion: (field) =>
                                          Schema.toCodecStringTree(field),
                                      }),
                                    ),
                                  ),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listMFADeviceTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListMFADeviceTagsRequest,
      "ListMFADeviceTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListMFADeviceTagsRequest,
  output: awsQueryOutput(
    "ListMFADeviceTags",
    ListMFADeviceTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listMFADevicesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListMFADevicesRequest,
      "ListMFADevices",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListMFADevicesRequest,
  output: awsQueryOutput(
    "ListMFADevices",
    ListMFADevicesResponse.mapFields(
      Fx.Struct.evolve({
        MFADevices: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listOpenIDConnectProviderTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListOpenIDConnectProviderTagsRequest,
      "ListOpenIDConnectProviderTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListOpenIDConnectProviderTagsRequest,
  output: awsQueryOutput(
    "ListOpenIDConnectProviderTags",
    ListOpenIDConnectProviderTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listOpenIDConnectProvidersOperation = {
  name: "ListOpenIDConnectProviders",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListOpenIDConnectProvidersRequest,
      "ListOpenIDConnectProviders",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ListOpenIDConnectProvidersRequest,
  output: awsQueryOutput(
    "ListOpenIDConnectProviders",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListOpenIDConnectProvidersResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListOpenIDConnectProvidersResponse.mapFields(
        Fx.Struct.evolve({
          OpenIDConnectProviderList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listOrganizationsFeaturesOperation = {
  name: "ListOrganizationsFeatures",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListOrganizationsFeaturesRequest,
      "ListOrganizationsFeatures",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ListOrganizationsFeaturesRequest,
  output: awsQueryOutput(
    "ListOrganizationsFeatures",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListOrganizationsFeaturesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListOrganizationsFeaturesResponse.mapFields(
        Fx.Struct.evolve({
          EnabledFeatures: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.AccountNotManagementOrDelegatedAdministratorException,
    iamErrors.OrganizationNotFoundException,
    iamErrors.OrganizationNotInAllFeaturesModeException,
    iamErrors.ServiceAccessNotEnabledException,
  ],
} as const;

const listPoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListPoliciesRequest,
      "ListPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Scope), (_field) => [
              Fx.Tuple.make("Scope", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OnlyAttached),
              (_field) => [Fx.Tuple.make("OnlyAttached", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyUsageFilter),
              (_field) => [Fx.Tuple.make("PolicyUsageFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPoliciesRequest,
  output: awsQueryOutput(
    "ListPolicies",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListPoliciesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          Policies: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          AttachmentCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          PermissionsBoundaryUsageCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          IsAttachable: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Tags: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listPoliciesGrantingServiceAccessOperation = {
  name: "ListPoliciesGrantingServiceAccess",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListPoliciesGrantingServiceAccessRequest,
      "ListPoliciesGrantingServiceAccess",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("Arn", String(_value.Arn))],
          Fx.Array.match(_value.ServiceNamespaces, {
            onEmpty: () => [Fx.Tuple.make("ServiceNamespaces", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ServiceNamespaces" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: ListPoliciesGrantingServiceAccessRequest,
  output: awsQueryOutput(
    "ListPoliciesGrantingServiceAccess",
    ListPoliciesGrantingServiceAccessResponse.mapFields(
      Fx.Struct.evolve({
        PoliciesGrantingServiceAccess: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      Policies: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const listPolicyTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListPolicyTagsRequest,
      "ListPolicyTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPolicyTagsRequest,
  output: awsQueryOutput(
    "ListPolicyTags",
    ListPolicyTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listPolicyVersionsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListPolicyVersionsRequest,
      "ListPolicyVersions",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListPolicyVersionsRequest,
  output: awsQueryOutput(
    "ListPolicyVersions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListPolicyVersionsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListPolicyVersionsResponse.mapFields(
        Fx.Struct.evolve({
          Versions: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsDefaultVersion: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listRolePoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListRolePoliciesRequest,
      "ListRolePolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListRolePoliciesRequest,
  output: awsQueryOutput(
    "ListRolePolicies",
    ListRolePoliciesResponse.mapFields(
      Fx.Struct.evolve({
        PolicyNames: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listRoleTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListRoleTagsRequest,
      "ListRoleTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListRoleTagsRequest,
  output: awsQueryOutput(
    "ListRoleTags",
    ListRoleTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listRolesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListRolesRequest,
      "ListRoles",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListRolesRequest,
  output: awsQueryOutput(
    "ListRoles",
    ListRolesResponse.mapFields(
      Fx.Struct.evolve({
        Roles: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    MaxSessionDuration: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    PermissionsBoundary: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    RoleLastUsed: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    SourceRoleTemplate: (field) =>
                      Schema.optionalKey(
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            TemplateMinorVersion: (field) =>
                              Schema.toCodecStringTree(field),
                          }),
                        ),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listSAMLProviderTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListSAMLProviderTagsRequest,
      "ListSAMLProviderTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSAMLProviderTagsRequest,
  output: awsQueryOutput(
    "ListSAMLProviderTags",
    ListSAMLProviderTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const listSAMLProvidersOperation = {
  name: "ListSAMLProviders",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListSAMLProvidersRequest,
      "ListSAMLProviders",
      "2010-05-08",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ListSAMLProvidersRequest,
  output: awsQueryOutput(
    "ListSAMLProviders",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListSAMLProvidersResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListSAMLProvidersResponse.mapFields(
        Fx.Struct.evolve({
          SAMLProviderList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listSSHPublicKeysOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListSSHPublicKeysRequest,
      "ListSSHPublicKeys",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSSHPublicKeysRequest,
  output: awsQueryOutput(
    "ListSSHPublicKeys",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListSSHPublicKeysResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListSSHPublicKeysResponse.mapFields(
        Fx.Struct.evolve({
          SSHPublicKeys: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const listServerCertificateTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListServerCertificateTagsRequest,
      "ListServerCertificateTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListServerCertificateTagsRequest,
  output: awsQueryOutput(
    "ListServerCertificateTags",
    ListServerCertificateTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listServerCertificatesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListServerCertificatesRequest,
      "ListServerCertificates",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListServerCertificatesRequest,
  output: awsQueryOutput(
    "ListServerCertificates",
    ListServerCertificatesResponse.mapFields(
      Fx.Struct.evolve({
        ServerCertificateMetadataList: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listServiceSpecificCredentialsOperation = {
  name: "ListServiceSpecificCredentials",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListServiceSpecificCredentialsRequest,
      "ListServiceSpecificCredentials",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ServiceName),
              (_field) => [Fx.Tuple.make("ServiceName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AllUsers),
              (_field) => [Fx.Tuple.make("AllUsers", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListServiceSpecificCredentialsRequest,
  output: awsQueryOutput(
    "ListServiceSpecificCredentials",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListServiceSpecificCredentialsResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListServiceSpecificCredentialsResponse.mapFields(
        Fx.Struct.evolve({
          ServiceSpecificCredentials: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceNotSupportedException,
  ],
} as const;

const listSigningCertificatesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListSigningCertificatesRequest,
      "ListSigningCertificates",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListSigningCertificatesRequest,
  output: awsQueryOutput(
    "ListSigningCertificates",
    ListSigningCertificatesResponse.mapFields(
      Fx.Struct.evolve({
        Certificates: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listUserPoliciesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListUserPoliciesRequest,
      "ListUserPolicies",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListUserPoliciesRequest,
  output: awsQueryOutput(
    "ListUserPolicies",
    ListUserPoliciesResponse.mapFields(
      Fx.Struct.evolve({
        PolicyNames: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listUserTagsOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListUserTagsRequest,
      "ListUserTags",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListUserTagsRequest,
  output: awsQueryOutput(
    "ListUserTags",
    ListUserTagsResponse.mapFields(
      Fx.Struct.evolve({
        Tags: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(field.value),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.NoSuchEntityException, iamErrors.ServiceFailureException],
} as const;

const listUsersOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListUsersRequest,
      "ListUsers",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PathPrefix),
              (_field) => [Fx.Tuple.make("PathPrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListUsersRequest,
  output: awsQueryOutput(
    "ListUsers",
    ListUsersResponse.mapFields(
      Fx.Struct.evolve({
        Users: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    PermissionsBoundary: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [iamErrors.ServiceFailureException],
} as const;

const listVirtualMFADevicesOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      ListVirtualMFADevicesRequest,
      "ListVirtualMFADevices",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AssignmentStatus),
              (_field) => [Fx.Tuple.make("AssignmentStatus", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListVirtualMFADevicesRequest,
  output: awsQueryOutput(
    "ListVirtualMFADevices",
    ListVirtualMFADevicesResponse.mapFields(
      Fx.Struct.evolve({
        VirtualMFADevices: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    User: (field) =>
                      Schema.optionalKey(
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            PermissionsBoundary: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema,
                                ]),
                              ),
                            Tags: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Struct({
                                    member: Schema.ArrayEnsure(
                                      field.schema.value,
                                    ),
                                  }).pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: ({ member: content }) =>
                                          content,
                                        encode: (content) => ({
                                          member: content,
                                        }),
                                      }),
                                    ),
                                  ),
                                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                    Schema.decodeTo(
                                      Schema.Tuple([]),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => [] as const,
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                ]),
                              ),
                          }),
                        ),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
        IsTruncated: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [],
} as const;

const putAccountPropertiesOperation = {
  name: "PutAccountProperties",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutAccountPropertiesRequest,
      "PutAccountProperties",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.flatMap(
            Fx.Record.toEntries(_value.Properties),
            (entry1, index1) =>
              Fx.Array.prepend(
                [
                  Fx.Tuple.make(
                    "Properties" +
                      "." +
                      "entry" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "value",
                    String(entry1[1]),
                  ),
                ],
                Fx.Tuple.make(
                  "Properties" +
                    "." +
                    "entry" +
                    "." +
                    (index1 + 1) +
                    "." +
                    "key",
                  entry1[0],
                ),
              ),
          ),
        ]),
    ),
  },
  input: PutAccountPropertiesRequest,
  output: awsQueryOutput(
    "PutAccountProperties",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(PutAccountPropertiesResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      PutAccountPropertiesResponse,
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const putGroupPolicyOperation = {
  name: "PutGroupPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutGroupPolicyRequest,
      "PutGroupPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: PutGroupPolicyRequest,
  output: awsQueryEmptyOutput("PutGroupPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const putRolePermissionsBoundaryOperation = {
  name: "PutRolePermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutRolePermissionsBoundaryRequest,
      "PutRolePermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [
            Fx.Tuple.make(
              "PermissionsBoundary",
              String(_value.PermissionsBoundary),
            ),
          ],
        ]),
    ),
  },
  input: PutRolePermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("PutRolePermissionsBoundary"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const putRolePolicyOperation = {
  name: "PutRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutRolePolicyRequest,
      "PutRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: PutRolePolicyRequest,
  output: awsQueryEmptyOutput("PutRolePolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const putUserPermissionsBoundaryOperation = {
  name: "PutUserPermissionsBoundary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutUserPermissionsBoundaryRequest,
      "PutUserPermissionsBoundary",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [
            Fx.Tuple.make(
              "PermissionsBoundary",
              String(_value.PermissionsBoundary),
            ),
          ],
        ]),
    ),
  },
  input: PutUserPermissionsBoundaryRequest,
  output: awsQueryEmptyOutput("PutUserPermissionsBoundary"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyNotAttachableException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const putUserPolicyOperation = {
  name: "PutUserPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PutUserPolicyRequest,
      "PutUserPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("PolicyName", String(_value.PolicyName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: PutUserPolicyRequest,
  output: awsQueryEmptyOutput("PutUserPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const rejectDelegationRequestOperation = {
  name: "RejectDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RejectDelegationRequestRequest,
      "RejectDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Notes), (_field) => [
              Fx.Tuple.make("Notes", String(_field)),
            ]),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: RejectDelegationRequestRequest,
  output: awsQueryEmptyOutput("RejectDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const removeClientIDFromOpenIDConnectProviderOperation = {
  name: "RemoveClientIDFromOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemoveClientIDFromOpenIDConnectProviderRequest,
      "RemoveClientIDFromOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          [Fx.Tuple.make("ClientID", String(_value.ClientID))],
        ]),
    ),
  },
  input: RemoveClientIDFromOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("RemoveClientIDFromOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const removeRoleFromInstanceProfileOperation = {
  name: "RemoveRoleFromInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemoveRoleFromInstanceProfileRequest,
      "RemoveRoleFromInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        ]),
    ),
  },
  input: RemoveRoleFromInstanceProfileRequest,
  output: awsQueryEmptyOutput("RemoveRoleFromInstanceProfile"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const removeUserFromGroupOperation = {
  name: "RemoveUserFromGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RemoveUserFromGroupRequest,
      "RemoveUserFromGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          [Fx.Tuple.make("UserName", String(_value.UserName))],
        ]),
    ),
  },
  input: RemoveUserFromGroupRequest,
  output: awsQueryEmptyOutput("RemoveUserFromGroup"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const resetServiceSpecificCredentialOperation = {
  name: "ResetServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ResetServiceSpecificCredentialRequest,
      "ResetServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServiceSpecificCredentialId",
              String(_value.ServiceSpecificCredentialId),
            ),
          ],
        ]),
    ),
  },
  input: ResetServiceSpecificCredentialRequest,
  output: awsQueryOutput(
    "ResetServiceSpecificCredential",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ResetServiceSpecificCredentialResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ResetServiceSpecificCredentialResponse,
    ]),
  ),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const resyncMFADeviceOperation = {
  name: "ResyncMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ResyncMFADeviceRequest,
      "ResyncMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          [
            Fx.Tuple.make(
              "AuthenticationCode1",
              String(_value.AuthenticationCode1),
            ),
          ],
          [
            Fx.Tuple.make(
              "AuthenticationCode2",
              String(_value.AuthenticationCode2),
            ),
          ],
        ]),
    ),
  },
  input: ResyncMFADeviceRequest,
  output: awsQueryEmptyOutput("ResyncMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidAuthenticationCodeException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const sendDelegationTokenOperation = {
  name: "SendDelegationToken",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SendDelegationTokenRequest,
      "SendDelegationToken",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
        ]),
    ),
  },
  input: SendDelegationTokenRequest,
  output: awsQueryEmptyOutput("SendDelegationToken"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const setDefaultPolicyVersionOperation = {
  name: "SetDefaultPolicyVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetDefaultPolicyVersionRequest,
      "SetDefaultPolicyVersion",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          [Fx.Tuple.make("VersionId", String(_value.VersionId))],
        ]),
    ),
  },
  input: SetDefaultPolicyVersionRequest,
  output: awsQueryEmptyOutput("SetDefaultPolicyVersion"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const setSecurityTokenServicePreferencesOperation = {
  name: "SetSecurityTokenServicePreferences",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetSecurityTokenServicePreferencesRequest,
      "SetSecurityTokenServicePreferences",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "GlobalEndpointTokenVersion",
              String(_value.GlobalEndpointTokenVersion),
            ),
          ],
        ]),
    ),
  },
  input: SetSecurityTokenServicePreferencesRequest,
  output: awsQueryEmptyOutput("SetSecurityTokenServicePreferences"),
  errors: [iamErrors.ServiceFailureException],
} as const;

const simulateCustomPolicyOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      SimulateCustomPolicyRequest,
      "SimulateCustomPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.PolicyInputList, {
            onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.PermissionsBoundaryPolicyInputList,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("PermissionsBoundaryPolicyInputList", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PermissionsBoundaryPolicyInputList" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.OrderedOrganizationPolicyInputList,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("OrderedOrganizationPolicyInputList", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _item1.ServiceControlPolicyInputList,
                            ),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "OrderedOrganizationPolicyInputList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "ServiceControlPolicyInputList",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "OrderedOrganizationPolicyInputList" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "ServiceControlPolicyInputList" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.ActionNames, {
            onEmpty: () => [Fx.Tuple.make("ActionNames", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ActionNames" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceArns" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourcePolicy),
              (_field) => [Fx.Tuple.make("ResourcePolicy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceOwner),
              (_field) => [Fx.Tuple.make("ResourceOwner", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallerArn),
              (_field) => [Fx.Tuple.make("CallerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ContextEntries),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ContextEntries", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyName),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyName",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyValues),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "ContextEntries" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "ContextKeyValues",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "ContextEntries" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "ContextKeyValues" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyType),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyType",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceHandlingOption),
              (_field) => [
                Fx.Tuple.make("ResourceHandlingOption", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SimulateCustomPolicyRequest,
  output: awsQueryOutput(
    "SimulateCustomPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SimulatePolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SimulatePolicyResponse.mapFields(
        Fx.Struct.evolve({
          EvaluationResults: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        MatchedStatements: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        StartPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        EndPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MissingContextValues: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        OrganizationsDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByOrganizations: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        PermissionsBoundaryDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByPermissionsBoundary: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        EvalDecisionDetails: (field) =>
                          Schema.optionalKey(
                            Schema.Struct({
                              entry: Schema.ArrayEnsure(
                                Schema.Struct({
                                  key: field.schema.key,
                                  value: field.schema.value,
                                }),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: (rows) =>
                                      Fx.Record.fromEntries(
                                        Fx.Array.map(rows, (row) =>
                                          Fx.Tuple.make(row.key, row.value),
                                        ),
                                      ),
                                    encode: (value) =>
                                      Fx.Array.map(
                                        Fx.Record.toEntries(value),
                                        (pair) => ({
                                          key: pair[0],
                                          value: pair[1],
                                        }),
                                      ),
                                  }),
                                ),
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ entry: content }) => content,
                                  encode: (content) => ({
                                    entry: content,
                                  }),
                                }),
                              ),
                            ),
                          ),
                        ResourceSpecificResults: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  field.schema.value.mapFields(
                                    Fx.Struct.evolve({
                                      MatchedStatements: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                Schema.Union([
                                                  Schema.Literal("").pipe(
                                                    Schema.decodeTo(
                                                      Schema.toType(
                                                        field.schema.value,
                                                      ),
                                                      Fx.SchemaTransformation.transform(
                                                        {
                                                          decode: () => ({}),
                                                          encode: () => "",
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                  field.schema.value.mapFields(
                                                    Fx.Struct.evolve({
                                                      StartPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                      EndPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                    }),
                                                  ),
                                                ]),
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      MissingContextValues: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                field.schema.value,
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      EvalDecisionDetails: (field) =>
                                        Schema.optionalKey(
                                          Schema.Struct({
                                            entry: Schema.ArrayEnsure(
                                              Schema.Struct({
                                                key: field.schema.key,
                                                value: field.schema.value,
                                              }),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: (rows) =>
                                                      Fx.Record.fromEntries(
                                                        Fx.Array.map(
                                                          rows,
                                                          (row) =>
                                                            Fx.Tuple.make(
                                                              row.key,
                                                              row.value,
                                                            ),
                                                        ),
                                                      ),
                                                    encode: (value) =>
                                                      Fx.Array.map(
                                                        Fx.Record.toEntries(
                                                          value,
                                                        ),
                                                        (pair) => ({
                                                          key: pair[0],
                                                          value: pair[1],
                                                        }),
                                                      ),
                                                  },
                                                ),
                                              ),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    entry: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    entry: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                        ),
                                      PermissionsBoundaryDecisionDetail: (
                                        field,
                                      ) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AllowedByPermissionsBoundary: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.PolicyEvaluationException,
  ],
} as const;

const simulatePrincipalPolicyOperation = {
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
  requestFields: {
    payload: awsQueryForm(
      SimulatePrincipalPolicyRequest,
      "SimulatePrincipalPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicySourceArn", String(_value.PolicySourceArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyInputList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyInputList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PolicyInputList" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.PermissionsBoundaryPolicyInputList,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("PermissionsBoundaryPolicyInputList", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "PermissionsBoundaryPolicyInputList" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyExclusionList),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyExclusionList", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Match.value(_item1).pipe(
                        Fx.Match.when({ PolicyType: Fx.Match.any }, (variant) =>
                          Fx.Array.flatten([
                            [
                              Fx.Tuple.make(
                                "PolicyExclusionList" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "PolicyType",
                                String(variant.PolicyType),
                              ),
                            ],
                          ]),
                        ),
                        Fx.Match.when({ PolicyArn: Fx.Match.any }, (variant) =>
                          Fx.Array.flatten([
                            [
                              Fx.Tuple.make(
                                "PolicyExclusionList" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "PolicyArn",
                                String(variant.PolicyArn),
                              ),
                            ],
                          ]),
                        ),
                        Fx.Match.when(
                          { InlinePolicyIdentifier: Fx.Match.any },
                          (variant) =>
                            Fx.Array.flatten([
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    "PolicyExclusionList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "InlinePolicyIdentifier" +
                                      "." +
                                      "PolicyName",
                                    String(
                                      variant.InlinePolicyIdentifier.PolicyName,
                                    ),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "PolicyExclusionList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "InlinePolicyIdentifier" +
                                      "." +
                                      "AttachmentType",
                                    String(
                                      variant.InlinePolicyIdentifier
                                        .AttachmentType,
                                    ),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "PolicyExclusionList" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "InlinePolicyIdentifier" +
                                      "." +
                                      "AttachmentName",
                                    String(
                                      variant.InlinePolicyIdentifier
                                        .AttachmentName,
                                    ),
                                  ),
                                ],
                              ]),
                            ]),
                        ),
                        Fx.Match.exhaustive,
                      ),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.ActionNames, {
            onEmpty: () => [Fx.Tuple.make("ActionNames", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ActionNames" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceArns" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourcePolicy),
              (_field) => [Fx.Tuple.make("ResourcePolicy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceOwner),
              (_field) => [Fx.Tuple.make("ResourceOwner", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallerArn),
              (_field) => [Fx.Tuple.make("CallerArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ContextEntries),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ContextEntries", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyName),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyName",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyValues),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "ContextEntries" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "ContextKeyValues",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "ContextEntries" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "ContextKeyValues" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextKeyType),
                            (_field) => [
                              Fx.Tuple.make(
                                "ContextEntries" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextKeyType",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceHandlingOption),
              (_field) => [
                Fx.Tuple.make("ResourceHandlingOption", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxItems),
              (_field) => [Fx.Tuple.make("MaxItems", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Marker),
              (_field) => [Fx.Tuple.make("Marker", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SimulatePrincipalPolicyRequest,
  output: awsQueryOutput(
    "SimulatePrincipalPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SimulatePolicyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SimulatePolicyResponse.mapFields(
        Fx.Struct.evolve({
          EvaluationResults: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        MatchedStatements: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        StartPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        EndPosition: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Line: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  Column: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MissingContextValues: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        OrganizationsDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByOrganizations: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        PermissionsBoundaryDecisionDetail: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  AllowedByPermissionsBoundary: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        EvalDecisionDetails: (field) =>
                          Schema.optionalKey(
                            Schema.Struct({
                              entry: Schema.ArrayEnsure(
                                Schema.Struct({
                                  key: field.schema.key,
                                  value: field.schema.value,
                                }),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: (rows) =>
                                      Fx.Record.fromEntries(
                                        Fx.Array.map(rows, (row) =>
                                          Fx.Tuple.make(row.key, row.value),
                                        ),
                                      ),
                                    encode: (value) =>
                                      Fx.Array.map(
                                        Fx.Record.toEntries(value),
                                        (pair) => ({
                                          key: pair[0],
                                          value: pair[1],
                                        }),
                                      ),
                                  }),
                                ),
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ entry: content }) => content,
                                  encode: (content) => ({
                                    entry: content,
                                  }),
                                }),
                              ),
                            ),
                          ),
                        ResourceSpecificResults: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  field.schema.value.mapFields(
                                    Fx.Struct.evolve({
                                      MatchedStatements: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                Schema.Union([
                                                  Schema.Literal("").pipe(
                                                    Schema.decodeTo(
                                                      Schema.toType(
                                                        field.schema.value,
                                                      ),
                                                      Fx.SchemaTransformation.transform(
                                                        {
                                                          decode: () => ({}),
                                                          encode: () => "",
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                  field.schema.value.mapFields(
                                                    Fx.Struct.evolve({
                                                      StartPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                      EndPosition: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.Union([
                                                            Schema.Literal(
                                                              "",
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode:
                                                                      () => ({}),
                                                                    encode:
                                                                      () => "",
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                            field.schema.mapFields(
                                                              Fx.Struct.evolve({
                                                                Line: (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                                Column: (
                                                                  field,
                                                                ) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                              }),
                                                            ),
                                                          ]),
                                                        ),
                                                    }),
                                                  ),
                                                ]),
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      MissingContextValues: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Struct({
                                              member: Schema.ArrayEnsure(
                                                field.schema.value,
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      member: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      member: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                        ),
                                      EvalDecisionDetails: (field) =>
                                        Schema.optionalKey(
                                          Schema.Struct({
                                            entry: Schema.ArrayEnsure(
                                              Schema.Struct({
                                                key: field.schema.key,
                                                value: field.schema.value,
                                              }),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: (rows) =>
                                                      Fx.Record.fromEntries(
                                                        Fx.Array.map(
                                                          rows,
                                                          (row) =>
                                                            Fx.Tuple.make(
                                                              row.key,
                                                              row.value,
                                                            ),
                                                        ),
                                                      ),
                                                    encode: (value) =>
                                                      Fx.Array.map(
                                                        Fx.Record.toEntries(
                                                          value,
                                                        ),
                                                        (pair) => ({
                                                          key: pair[0],
                                                          value: pair[1],
                                                        }),
                                                      ),
                                                  },
                                                ),
                                              ),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    entry: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    entry: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                        ),
                                      PermissionsBoundaryDecisionDetail: (
                                        field,
                                      ) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                AllowedByPermissionsBoundary: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsTruncated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.PolicyEvaluationException,
  ],
} as const;

const tagInstanceProfileOperation = {
  name: "TagInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagInstanceProfileRequest,
      "TagInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagInstanceProfileRequest,
  output: awsQueryEmptyOutput("TagInstanceProfile"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagMFADeviceOperation = {
  name: "TagMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagMFADeviceRequest,
      "TagMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagMFADeviceRequest,
  output: awsQueryEmptyOutput("TagMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagOpenIDConnectProviderOperation = {
  name: "TagOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagOpenIDConnectProviderRequest,
      "TagOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("TagOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagPolicyOperation = {
  name: "TagPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagPolicyRequest,
      "TagPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagPolicyRequest,
  output: awsQueryEmptyOutput("TagPolicy"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagRoleOperation = {
  name: "TagRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(TagRoleRequest, "TagRole", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("RoleName", String(_value.RoleName))],
        Fx.Array.match(_value.Tags, {
          onEmpty: () => [Fx.Tuple.make("Tags", "")],
          onNonEmpty: (items) =>
            Fx.Array.flatMap(items, (_item1, index1) =>
              Fx.Array.flatten([
                [
                  Fx.Tuple.make(
                    "Tags" + "." + "member" + "." + (index1 + 1) + "." + "Key",
                    String(_item1.Key),
                  ),
                ],
                [
                  Fx.Tuple.make(
                    "Tags" +
                      "." +
                      "member" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "Value",
                    String(_item1.Value),
                  ),
                ],
              ]),
            ),
        }),
      ]),
    ),
  },
  input: TagRoleRequest,
  output: awsQueryEmptyOutput("TagRole"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagSAMLProviderOperation = {
  name: "TagSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagSAMLProviderRequest,
      "TagSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagSAMLProviderRequest,
  output: awsQueryEmptyOutput("TagSAMLProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagServerCertificateOperation = {
  name: "TagServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      TagServerCertificateRequest,
      "TagServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Array.match(_value.Tags, {
            onEmpty: () => [Fx.Tuple.make("Tags", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Key",
                      String(_item1.Key),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "Tags" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "Value",
                      String(_item1.Value),
                    ),
                  ],
                ]),
              ),
          }),
        ]),
    ),
  },
  input: TagServerCertificateRequest,
  output: awsQueryEmptyOutput("TagServerCertificate"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const tagUserOperation = {
  name: "TagUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(TagUserRequest, "TagUser", "2010-05-08", (_value) =>
      Fx.Array.flatten([
        [Fx.Tuple.make("UserName", String(_value.UserName))],
        Fx.Array.match(_value.Tags, {
          onEmpty: () => [Fx.Tuple.make("Tags", "")],
          onNonEmpty: (items) =>
            Fx.Array.flatMap(items, (_item1, index1) =>
              Fx.Array.flatten([
                [
                  Fx.Tuple.make(
                    "Tags" + "." + "member" + "." + (index1 + 1) + "." + "Key",
                    String(_item1.Key),
                  ),
                ],
                [
                  Fx.Tuple.make(
                    "Tags" +
                      "." +
                      "member" +
                      "." +
                      (index1 + 1) +
                      "." +
                      "Value",
                    String(_item1.Value),
                  ),
                ],
              ]),
            ),
        }),
      ]),
    ),
  },
  input: TagUserRequest,
  output: awsQueryEmptyOutput("TagUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagInstanceProfileOperation = {
  name: "UntagInstanceProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagInstanceProfileRequest,
      "UntagInstanceProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "InstanceProfileName",
              String(_value.InstanceProfileName),
            ),
          ],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagInstanceProfileRequest,
  output: awsQueryEmptyOutput("UntagInstanceProfile"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagMFADeviceOperation = {
  name: "UntagMFADevice",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagMFADeviceRequest,
      "UntagMFADevice",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SerialNumber", String(_value.SerialNumber))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagMFADeviceRequest,
  output: awsQueryEmptyOutput("UntagMFADevice"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagOpenIDConnectProviderOperation = {
  name: "UntagOpenIDConnectProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagOpenIDConnectProviderRequest,
      "UntagOpenIDConnectProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagOpenIDConnectProviderRequest,
  output: awsQueryEmptyOutput("UntagOpenIDConnectProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagPolicyOperation = {
  name: "UntagPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagPolicyRequest,
      "UntagPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("PolicyArn", String(_value.PolicyArn))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagPolicyRequest,
  output: awsQueryEmptyOutput("UntagPolicy"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagRoleOperation = {
  name: "UntagRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagRoleRequest,
      "UntagRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagRoleRequest,
  output: awsQueryEmptyOutput("UntagRole"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagSAMLProviderOperation = {
  name: "UntagSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagSAMLProviderRequest,
      "UntagSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagSAMLProviderRequest,
  output: awsQueryEmptyOutput("UntagSAMLProvider"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagServerCertificateOperation = {
  name: "UntagServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagServerCertificateRequest,
      "UntagServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagServerCertificateRequest,
  output: awsQueryEmptyOutput("UntagServerCertificate"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const untagUserOperation = {
  name: "UntagUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UntagUserRequest,
      "UntagUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Array.match(_value.TagKeys, {
            onEmpty: () => [Fx.Tuple.make("TagKeys", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "TagKeys" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UntagUserRequest,
  output: awsQueryEmptyOutput("UntagUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateAccessKeyOperation = {
  name: "UpdateAccessKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateAccessKeyRequest,
      "UpdateAccessKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("AccessKeyId", String(_value.AccessKeyId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateAccessKeyRequest,
  output: awsQueryEmptyOutput("UpdateAccessKey"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateAccountPasswordPolicyOperation = {
  name: "UpdateAccountPasswordPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateAccountPasswordPolicyRequest,
      "UpdateAccountPasswordPolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MinimumPasswordLength),
              (_field) => [
                Fx.Tuple.make("MinimumPasswordLength", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireSymbols),
              (_field) => [Fx.Tuple.make("RequireSymbols", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireNumbers),
              (_field) => [Fx.Tuple.make("RequireNumbers", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireUppercaseCharacters),
              (_field) => [
                Fx.Tuple.make("RequireUppercaseCharacters", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RequireLowercaseCharacters),
              (_field) => [
                Fx.Tuple.make("RequireLowercaseCharacters", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AllowUsersToChangePassword),
              (_field) => [
                Fx.Tuple.make("AllowUsersToChangePassword", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxPasswordAge),
              (_field) => [Fx.Tuple.make("MaxPasswordAge", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PasswordReusePrevention),
              (_field) => [
                Fx.Tuple.make("PasswordReusePrevention", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HardExpiry),
              (_field) => [Fx.Tuple.make("HardExpiry", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateAccountPasswordPolicyRequest,
  output: awsQueryEmptyOutput("UpdateAccountPasswordPolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateAssumeRolePolicyOperation = {
  name: "UpdateAssumeRolePolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateAssumeRolePolicyRequest,
      "UpdateAssumeRolePolicy",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("PolicyDocument", String(_value.PolicyDocument))],
        ]),
    ),
  },
  input: UpdateAssumeRolePolicyRequest,
  output: awsQueryEmptyOutput("UpdateAssumeRolePolicy"),
  errors: [
    iamErrors.LimitExceededException,
    iamErrors.MalformedPolicyDocumentException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const updateDelegationRequestOperation = {
  name: "UpdateDelegationRequest",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateDelegationRequestRequest,
      "UpdateDelegationRequest",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "DelegationRequestId",
              String(_value.DelegationRequestId),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Notes), (_field) => [
              Fx.Tuple.make("Notes", String(_field)),
            ]),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateDelegationRequestRequest,
  output: awsQueryEmptyOutput("UpdateDelegationRequest"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateGroupOperation = {
  name: "UpdateGroup",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateGroupRequest,
      "UpdateGroup",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("GroupName", String(_value.GroupName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewPath),
              (_field) => [Fx.Tuple.make("NewPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewGroupName),
              (_field) => [Fx.Tuple.make("NewGroupName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateGroupRequest,
  output: awsQueryEmptyOutput("UpdateGroup"),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateLoginProfileOperation = {
  name: "UpdateLoginProfile",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateLoginProfileRequest,
      "UpdateLoginProfile",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Password),
              (_field) => [Fx.Tuple.make("Password", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PasswordResetRequired),
              (_field) => [
                Fx.Tuple.make("PasswordResetRequired", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateLoginProfileRequest,
  output: awsQueryEmptyOutput("UpdateLoginProfile"),
  errors: [
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.PasswordPolicyViolationException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateOpenIDConnectProviderThumbprintOperation = {
  name: "UpdateOpenIDConnectProviderThumbprint",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateOpenIDConnectProviderThumbprintRequest,
      "UpdateOpenIDConnectProviderThumbprint",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "OpenIDConnectProviderArn",
              String(_value.OpenIDConnectProviderArn),
            ),
          ],
          Fx.Array.match(_value.ThumbprintList, {
            onEmpty: () => [Fx.Tuple.make("ThumbprintList", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "ThumbprintList" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
        ]),
    ),
  },
  input: UpdateOpenIDConnectProviderThumbprintRequest,
  output: awsQueryEmptyOutput("UpdateOpenIDConnectProviderThumbprint"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateRoleOperation = {
  name: "UpdateRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateRoleRequest,
      "UpdateRole",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxSessionDuration),
              (_field) => [Fx.Tuple.make("MaxSessionDuration", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateRoleRequest,
  output: awsQueryOutput(
    "UpdateRole",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateRoleResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateRoleResponse,
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const updateRoleDescriptionOperation = {
  name: "UpdateRoleDescription",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateRoleDescriptionRequest,
      "UpdateRoleDescription",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleName", String(_value.RoleName))],
          [Fx.Tuple.make("Description", String(_value.Description))],
        ]),
    ),
  },
  input: UpdateRoleDescriptionRequest,
  output: awsQueryOutput(
    "UpdateRoleDescription",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateRoleDescriptionResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateRoleDescriptionResponse.mapFields(
        Fx.Struct.evolve({
          Role: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  MaxSessionDuration: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  PermissionsBoundary: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          member: Schema.ArrayEnsure(field.schema.value),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ member: content }) => content,
                              encode: (content) => ({
                                member: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                    ),
                  RoleLastUsed: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  SourceRoleTemplate: (field) =>
                    Schema.optionalKey(
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          TemplateMinorVersion: (field) =>
                            Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
    iamErrors.UnmodifiableEntityException,
  ],
} as const;

const updateSAMLProviderOperation = {
  name: "UpdateSAMLProvider",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateSAMLProviderRequest,
      "UpdateSAMLProvider",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SAMLMetadataDocument),
              (_field) => [
                Fx.Tuple.make("SAMLMetadataDocument", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("SAMLProviderArn", String(_value.SAMLProviderArn))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AssertionEncryptionMode),
              (_field) => [
                Fx.Tuple.make("AssertionEncryptionMode", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AddPrivateKey),
              (_field) => [Fx.Tuple.make("AddPrivateKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RemovePrivateKey),
              (_field) => [Fx.Tuple.make("RemovePrivateKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateSAMLProviderRequest,
  output: awsQueryOutput(
    "UpdateSAMLProvider",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateSAMLProviderResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateSAMLProviderResponse,
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateSSHPublicKeyOperation = {
  name: "UpdateSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateSSHPublicKeyRequest,
      "UpdateSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyId", String(_value.SSHPublicKeyId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateSSHPublicKeyRequest,
  output: awsQueryEmptyOutput("UpdateSSHPublicKey"),
  errors: [iamErrors.InvalidInputException, iamErrors.NoSuchEntityException],
} as const;

const updateServerCertificateOperation = {
  name: "UpdateServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateServerCertificateRequest,
      "UpdateServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewPath),
              (_field) => [Fx.Tuple.make("NewPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewServerCertificateName),
              (_field) => [
                Fx.Tuple.make("NewServerCertificateName", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateServerCertificateRequest,
  output: awsQueryEmptyOutput("UpdateServerCertificate"),
  errors: [
    iamErrors.EntityAlreadyExistsException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateServiceSpecificCredentialOperation = {
  name: "UpdateServiceSpecificCredential",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateServiceSpecificCredentialRequest,
      "UpdateServiceSpecificCredential",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServiceSpecificCredentialId",
              String(_value.ServiceSpecificCredentialId),
            ),
          ],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateServiceSpecificCredentialRequest,
  output: awsQueryEmptyOutput("UpdateServiceSpecificCredential"),
  errors: [iamErrors.NoSuchEntityException],
} as const;

const updateSigningCertificateOperation = {
  name: "UpdateSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateSigningCertificateRequest,
      "UpdateSigningCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("CertificateId", String(_value.CertificateId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: UpdateSigningCertificateRequest,
  output: awsQueryEmptyOutput("UpdateSigningCertificate"),
  errors: [
    iamErrors.InvalidInputException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const updateUserOperation = {
  name: "UpdateUser",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateUserRequest,
      "UpdateUser",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewPath),
              (_field) => [Fx.Tuple.make("NewPath", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewUserName),
              (_field) => [Fx.Tuple.make("NewUserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateUserRequest,
  output: awsQueryEmptyOutput("UpdateUser"),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.EntityTemporarilyUnmodifiableException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const uploadSSHPublicKeyOperation = {
  name: "UploadSSHPublicKey",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UploadSSHPublicKeyRequest,
      "UploadSSHPublicKey",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("UserName", String(_value.UserName))],
          [Fx.Tuple.make("SSHPublicKeyBody", String(_value.SSHPublicKeyBody))],
        ]),
    ),
  },
  input: UploadSSHPublicKeyRequest,
  output: awsQueryOutput(
    "UploadSSHPublicKey",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UploadSSHPublicKeyResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UploadSSHPublicKeyResponse,
    ]),
  ),
  errors: [
    iamErrors.DuplicateSSHPublicKeyException,
    iamErrors.InvalidPublicKeyException,
    iamErrors.LimitExceededException,
    iamErrors.NoSuchEntityException,
    iamErrors.UnrecognizedPublicKeyEncodingException,
  ],
} as const;

const uploadServerCertificateOperation = {
  name: "UploadServerCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UploadServerCertificateRequest,
      "UploadServerCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Path), (_field) => [
              Fx.Tuple.make("Path", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "ServerCertificateName",
              String(_value.ServerCertificateName),
            ),
          ],
          [Fx.Tuple.make("CertificateBody", String(_value.CertificateBody))],
          [Fx.Tuple.make("PrivateKey", String(_value.PrivateKey))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CertificateChain),
              (_field) => [Fx.Tuple.make("CertificateChain", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UploadServerCertificateRequest,
  output: awsQueryOutput(
    "UploadServerCertificate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UploadServerCertificateResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UploadServerCertificateResponse.mapFields(
        Fx.Struct.evolve({
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidInputException,
    iamErrors.KeyPairMismatchException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedCertificateException,
    iamErrors.ServiceFailureException,
  ],
} as const;

const uploadSigningCertificateOperation = {
  name: "UploadSigningCertificate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UploadSigningCertificateRequest,
      "UploadSigningCertificate",
      "2010-05-08",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UserName),
              (_field) => [Fx.Tuple.make("UserName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("CertificateBody", String(_value.CertificateBody))],
        ]),
    ),
  },
  input: UploadSigningCertificateRequest,
  output: awsQueryOutput(
    "UploadSigningCertificate",
    UploadSigningCertificateResponse,
  ),
  errors: [
    iamErrors.ConcurrentModificationException,
    iamErrors.DuplicateCertificateException,
    iamErrors.EntityAlreadyExistsException,
    iamErrors.InvalidCertificateException,
    iamErrors.LimitExceededException,
    iamErrors.MalformedCertificateException,
    iamErrors.NoSuchEntityException,
    iamErrors.ServiceFailureException,
  ],
} as const;

/** The makeIAMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIAMClient = Fx.Effect.map(AwsClient, (aws) => {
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
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAccountAuthorizationDetailsPages: bindOperationPages(
      getAccountAuthorizationDetailsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getGroupPages: bindOperationPages(getGroupOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessKeysPages: bindOperationPages(listAccessKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccountAliasesPages: bindOperationPages(listAccountAliasesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedGroupPoliciesPages: bindOperationPages(
      listAttachedGroupPoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedRolePoliciesPages: bindOperationPages(
      listAttachedRolePoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedUserPoliciesPages: bindOperationPages(
      listAttachedUserPoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEntitiesForPolicyPages: bindOperationPages(
      listEntitiesForPolicyOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupPoliciesPages: bindOperationPages(listGroupPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsPages: bindOperationPages(listGroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsForUserPages: bindOperationPages(listGroupsForUserOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfileTagsPages: bindOperationPages(
      listInstanceProfileTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfilesPages: bindOperationPages(
      listInstanceProfilesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceProfilesForRolePages: bindOperationPages(
      listInstanceProfilesForRoleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMFADeviceTagsPages: bindOperationPages(listMFADeviceTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMFADevicesPages: bindOperationPages(listMFADevicesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpenIDConnectProviderTagsPages: bindOperationPages(
      listOpenIDConnectProviderTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyTagsPages: bindOperationPages(listPolicyTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyVersionsPages: bindOperationPages(listPolicyVersionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRolePoliciesPages: bindOperationPages(listRolePoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoleTagsPages: bindOperationPages(listRoleTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRolesPages: bindOperationPages(listRolesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSAMLProviderTagsPages: bindOperationPages(
      listSAMLProviderTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSSHPublicKeysPages: bindOperationPages(listSSHPublicKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServerCertificateTagsPages: bindOperationPages(
      listServerCertificateTagsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listServerCertificatesPages: bindOperationPages(
      listServerCertificatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSigningCertificatesPages: bindOperationPages(
      listSigningCertificatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserPoliciesPages: bindOperationPages(listUserPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserTagsPages: bindOperationPages(listUserTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVirtualMFADevicesPages: bindOperationPages(
      listVirtualMFADevicesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    simulateCustomPolicyPages: bindOperationPages(
      simulateCustomPolicyOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    simulatePrincipalPolicyPages: bindOperationPages(
      simulatePrincipalPolicyOperation,
    ),
  };
});
