// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type ReplacementValueEntry = {
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const ReplacementValueEntry = Schema.Struct({
  Values: awsXmlList(
    Schema.Array(Schema.String)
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
    "member",
    true,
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

export const AttachedPermissionsBoundary = awsXmlStruct(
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
  }).annotate({ identifier: "AttachedPermissionsBoundary" }),
);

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

export const RoleLastUsed = awsXmlStruct(
  Schema.Struct({
    LastUsedDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Region: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RoleLastUsed" }),
);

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
    awsXmlList(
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
      "member",
      true,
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

export const PolicyParameter = awsXmlStruct(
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
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
              expected: "a string matching the RegExp ^[ -~]+$",
            }),
          ),
        ),
        "member",
        true,
      ),
    ),
    Type: Schema.optionalKey(PolicyParameterTypeEnum),
  }).annotate({ identifier: "PolicyParameter" }),
);

export type DelegationPermission = {
  readonly PolicyTemplateArn?: string;
  readonly Parameters?: globalThis.ReadonlyArray<PolicyParameter>;
};

export const DelegationPermission = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "DelegationPermission" }),
);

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
  Roles: awsXmlList(Schema.Array(Role), "member", true),
  Tags: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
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

export const Policy = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "Policy" }),
);

export type PolicyVersion = {
  readonly Document?: string;
  readonly VersionId?: string;
  readonly IsDefaultVersion?: boolean;
  readonly CreateDate?: string;
};

export const PolicyVersion = awsXmlStruct(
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
  }).annotate({ identifier: "PolicyVersion" }),
);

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
    awsXmlList(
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
      "member",
      true,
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
    awsXmlList(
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
      "member",
      true,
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

export const PolicyDetail = awsXmlStruct(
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
  }).annotate({ identifier: "PolicyDetail" }),
);

export type AttachedPolicy = {
  readonly PolicyName?: string;
  readonly PolicyArn?: string;
};

export const AttachedPolicy = awsXmlStruct(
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
  }).annotate({ identifier: "AttachedPolicy" }),
);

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

export const UserDetail = awsXmlStruct(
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
    UserPolicyList: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyDetail), "member", true),
    ),
    GroupList: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
    AttachedManagedPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(AttachedPolicy), "member", true),
    ),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "UserDetail" }),
);

export type GroupDetail = {
  readonly Path?: string;
  readonly GroupName?: string;
  readonly GroupId?: string;
  readonly Arn?: string;
  readonly CreateDate?: string;
  readonly GroupPolicyList?: globalThis.ReadonlyArray<PolicyDetail>;
  readonly AttachedManagedPolicies?: globalThis.ReadonlyArray<AttachedPolicy>;
};

export const GroupDetail = awsXmlStruct(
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
    GroupPolicyList: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyDetail), "member", true),
    ),
    AttachedManagedPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(AttachedPolicy), "member", true),
    ),
  }).annotate({ identifier: "GroupDetail" }),
);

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

export const RoleDetail = awsXmlStruct(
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
    InstanceProfileList: Schema.optionalKey(
      awsXmlList(Schema.Array(InstanceProfile), "member", true),
    ),
    RolePolicyList: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyDetail), "member", true),
    ),
    AttachedManagedPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(AttachedPolicy), "member", true),
    ),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
    RoleLastUsed: Schema.optionalKey(RoleLastUsed),
  }).annotate({ identifier: "RoleDetail" }),
);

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

export const ManagedPolicyDetail = awsXmlStruct(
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
    PolicyVersionList: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyVersion), "member", true),
    ),
  }).annotate({ identifier: "ManagedPolicyDetail" }),
);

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

export const PasswordPolicy = awsXmlStruct(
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
  }).annotate({ identifier: "PasswordPolicy" }),
);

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

export const DelegationRequest = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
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
  }).annotate({ identifier: "DelegationRequest" }),
);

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

export const RoleTemplateVersion = awsXmlStruct(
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
    InlinePolicyTemplates: Schema.optionalKey(
      awsXmlList(Schema.Array(InlinePolicy), "member", true),
    ),
    ManagedPolicyArns: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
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
    ParametersDefinition: Schema.optionalKey(
      awsXmlList(Schema.Array(ParameterDefinition), "member", true),
    ),
    RoleTagsTemplate: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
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
  }).annotate({ identifier: "RoleTemplateVersion" }),
);

export type SAMLPrivateKey = {
  readonly KeyId?: string;
  readonly Timestamp?: string;
};

export const SAMLPrivateKey = awsXmlStruct(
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
  }).annotate({ identifier: "SAMLPrivateKey" }),
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
}).annotate({ identifier: "ServerCertificate" });

export type TrackedActionLastAccessed = {
  readonly ActionName?: string;
  readonly LastAccessedEntity?: string;
  readonly LastAccessedTime?: string;
  readonly LastAccessedRegion?: string;
};

export const TrackedActionLastAccessed = awsXmlStruct(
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
  }).annotate({ identifier: "TrackedActionLastAccessed" }),
);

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
    awsXmlList(Schema.Array(TrackedActionLastAccessed), "member", true),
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

export const RoleUsageType = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "RoleUsageType" }),
);

export type DeletionTaskFailureReasonType = {
  readonly Reason?: string;
  readonly RoleUsageList?: globalThis.ReadonlyArray<RoleUsageType>;
};

export const DeletionTaskFailureReasonType = awsXmlStruct(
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
    RoleUsageList: Schema.optionalKey(
      awsXmlList(Schema.Array(RoleUsageType), "member", true),
    ),
  }).annotate({ identifier: "DeletionTaskFailureReasonType" }),
);

export type AccessKeyMetadata = {
  readonly UserName?: string;
  readonly AccessKeyId?: string;
  readonly Status?: StatusType;
  readonly CreateDate?: string;
};

export const AccessKeyMetadata = awsXmlStruct(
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
  }).annotate({ identifier: "AccessKeyMetadata" }),
);

export type PolicyUsageType = "PermissionsPolicy" | "PermissionsBoundary";

export const PolicyUsageType = Schema.Literals([
  "PermissionsPolicy",
  "PermissionsBoundary",
]).annotate({ identifier: "PolicyUsageType" });

export type PolicyGroup = {
  readonly GroupName?: string;
  readonly GroupId?: string;
};

export const PolicyGroup = awsXmlStruct(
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
  }).annotate({ identifier: "PolicyGroup" }),
);

export type PolicyUser = {
  readonly UserName?: string;
  readonly UserId?: string;
};

export const PolicyUser = awsXmlStruct(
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
  }).annotate({ identifier: "PolicyUser" }),
);

export type PolicyRole = {
  readonly RoleName?: string;
  readonly RoleId?: string;
};

export const PolicyRole = awsXmlStruct(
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
  }).annotate({ identifier: "PolicyRole" }),
);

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

export const OpenIDConnectProviderListEntry = awsXmlStruct(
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
  }).annotate({ identifier: "OpenIDConnectProviderListEntry" }),
);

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

export const ListPoliciesGrantingServiceAccessEntry = awsXmlStruct(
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
    Policies: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyGrantingServiceAccess), "member", true),
    ),
  }).annotate({ identifier: "ListPoliciesGrantingServiceAccessEntry" }),
);

export type SAMLProviderListEntry = {
  readonly Arn?: string;
  readonly ValidUntil?: string;
  readonly CreateDate?: string;
};

export const SAMLProviderListEntry = awsXmlStruct(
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
  }).annotate({ identifier: "SAMLProviderListEntry" }),
);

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

export const OrderedOrganizationPolicyType = awsXmlStruct(
  Schema.Struct({
    ServiceControlPolicyInputList: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "OrderedOrganizationPolicyType" }),
);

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

export const ContextEntry = awsXmlStruct(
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
    ContextKeyValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    ContextKeyType: Schema.optionalKey(ContextKeyTypeEnum),
  }).annotate({ identifier: "ContextEntry" }),
);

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

export const Position = awsXmlStruct(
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
  }).annotate({ identifier: "Position" }),
);

export type Statement = {
  readonly SourcePolicyId?: string;
  readonly SourcePolicyType?: PolicySourceType;
  readonly StartPosition?: Position;
  readonly EndPosition?: Position;
};

export const Statement = awsXmlStruct(
  Schema.Struct({
    SourcePolicyId: Schema.optionalKey(Schema.String),
    SourcePolicyType: Schema.optionalKey(PolicySourceType),
    StartPosition: Schema.optionalKey(Position),
    EndPosition: Schema.optionalKey(Position),
  }).annotate({ identifier: "Statement" }),
);

export type OrganizationsDecisionDetail = {
  readonly AllowedByOrganizations?: boolean;
};

export const OrganizationsDecisionDetail = awsXmlStruct(
  Schema.Struct({
    AllowedByOrganizations: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "OrganizationsDecisionDetail" }),
);

export type PermissionsBoundaryDecisionDetail = {
  readonly AllowedByPermissionsBoundary?: boolean;
};

export const PermissionsBoundaryDecisionDetail = awsXmlStruct(
  Schema.Struct({
    AllowedByPermissionsBoundary: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "PermissionsBoundaryDecisionDetail" }),
);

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
  MatchedStatements: Schema.optionalKey(
    awsXmlList(Schema.Array(Statement), "member", true),
  ),
  MissingContextValues: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  EvalDecisionDetails: Schema.optionalKey(
    awsXmlMap(EvalDecisionDetailsType, "key", "value", false, true),
  ),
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
  MatchedStatements: Schema.optionalKey(
    awsXmlList(Schema.Array(Statement), "member", true),
  ),
  MissingContextValues: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  OrganizationsDecisionDetail: Schema.optionalKey(OrganizationsDecisionDetail),
  PermissionsBoundaryDecisionDetail: Schema.optionalKey(
    PermissionsBoundaryDecisionDetail,
  ),
  EvalDecisionDetails: Schema.optionalKey(
    awsXmlMap(EvalDecisionDetailsType, "key", "value", false, true),
  ),
  ResourceSpecificResults: Schema.optionalKey(
    awsXmlList(Schema.Array(ResourceSpecificResult), "member", true),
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

export const ConcurrentModificationException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchEntityException = { readonly message?: string };

export const NoSuchEntityException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ServiceFailureException = { readonly message?: string };

export const ServiceFailureException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
  ReplacementValues: Schema.optionalKey(
    awsXmlMap(MapStringReplacementValueEntry, "key", "value", false, true),
  ),
});

export type AcquireRoleResponse = { readonly Role: Role };

export const AcquireRoleResponse = Schema.Struct({ Role: Role });

export type EntityAlreadyExistsException = { readonly message?: string };

export const EntityAlreadyExistsException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidInputException = { readonly message?: string };

export const InvalidInputException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type MalformedPolicyDocumentException = { readonly message?: string };

export const MalformedPolicyDocumentException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type NameConflictException = { readonly message?: string };

export const NameConflictException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RoleModifiedException = { readonly message?: string };

export const RoleModifiedException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RoleTemplateDisabledException = { readonly message?: string };

export const RoleTemplateDisabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const UnmodifiableEntityException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const PolicyNotAttachableException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const EntityTemporarilyUnmodifiableException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidUserTypeException = { readonly message?: string };

export const InvalidUserTypeException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type PasswordPolicyViolationException = { readonly message?: string };

export const PasswordPolicyViolationException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateAccessKeyRequest = { readonly UserName?: string };

export const CreateAccessKeyRequest = awsXmlStruct(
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
);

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

export const CreateDelegationRequestResponse = awsXmlStruct(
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
);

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
    awsXmlList(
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
      "member",
      true,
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

export const CreateLoginProfileRequest = awsXmlStruct(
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
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  ThumbprintList: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
});

export type CreateOpenIDConnectProviderResponse = {
  readonly OpenIDConnectProviderArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOpenIDConnectProviderResponse = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }),
);

export type OpenIdIdpCommunicationErrorException = {
  readonly message?: string;
};

export const OpenIdIdpCommunicationErrorException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
});

export type CreatePolicyResponse = { readonly Policy?: Policy };

export const CreatePolicyResponse = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Policy) }),
);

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

export const CreatePolicyVersionResponse = awsXmlStruct(
  Schema.Struct({ PolicyVersion: Schema.optionalKey(PolicyVersion) }),
);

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
    awsXmlList(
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
      "member",
      true,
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
    awsXmlList(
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
      "member",
      true,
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

export const CreateSAMLProviderResponse = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }),
);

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

export const CreateServiceLinkedRoleResponse = awsXmlStruct(
  Schema.Struct({ Role: Schema.optionalKey(Role) }),
);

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

export const CreateServiceSpecificCredentialResponse = awsXmlStruct(
  Schema.Struct({
    ServiceSpecificCredential: Schema.optionalKey(ServiceSpecificCredential),
  }),
);

export type ServiceNotSupportedException = { readonly message?: string };

export const ServiceNotSupportedException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
});

export type CreateUserResponse = { readonly User?: User };

export const CreateUserResponse = awsXmlStruct(
  Schema.Struct({ User: Schema.optionalKey(User) }),
);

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
    awsXmlList(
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
      "member",
      true,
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

export const DeleteConflictException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const DeleteLoginProfileRequest = awsXmlStruct(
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
);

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
  awsXmlStruct(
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
      EnabledFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(FeatureType), "member", true),
      ),
    }),
  );

export type AccountNotManagementOrDelegatedAdministratorException = {
  readonly Message?: string;
};

export const AccountNotManagementOrDelegatedAdministratorException =
  awsXmlStruct(Schema.Struct({ Message: Schema.optionalKey(Schema.String) }));

export type OrganizationNotFoundException = { readonly Message?: string };

export const OrganizationNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type OrganizationNotInAllFeaturesModeException = {
  readonly Message?: string;
};

export const OrganizationNotInAllFeaturesModeException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type ServiceAccessNotEnabledException = { readonly Message?: string };

export const ServiceAccessNotEnabledException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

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

export const DisableOrganizationsRootSessionsResponse = awsXmlStruct(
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
    EnabledFeatures: Schema.optionalKey(
      awsXmlList(Schema.Array(FeatureType), "member", true),
    ),
  }),
);

export type FeatureDisabledException = { readonly message?: string };

export const FeatureDisabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const InvalidAuthenticationCodeException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
  awsXmlStruct(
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
      EnabledFeatures: Schema.optionalKey(
        awsXmlList(Schema.Array(FeatureType), "member", true),
      ),
    }),
  );

export type CallerIsNotManagementAccountException = {
  readonly Message?: string;
};

export const CallerIsNotManagementAccountException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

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

export const EnableOrganizationsRootSessionsResponse = awsXmlStruct(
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
    EnabledFeatures: Schema.optionalKey(
      awsXmlList(Schema.Array(FeatureType), "member", true),
    ),
  }),
);

export type EnableOutboundWebIdentityFederationResponse = {
  readonly IssuerIdentifier?: string;
};

export const EnableOutboundWebIdentityFederationResponse = awsXmlStruct(
  Schema.Struct({ IssuerIdentifier: Schema.optionalKey(Schema.String) }),
);

export type FeatureEnabledException = { readonly message?: string };

export const FeatureEnabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type GenerateCredentialReportResponse = {
  readonly State?: ReportStateType;
  readonly Description?: string;
};

export const GenerateCredentialReportResponse = awsXmlStruct(
  Schema.Struct({
    State: Schema.optionalKey(ReportStateType),
    Description: Schema.optionalKey(Schema.String),
  }),
);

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

export const GenerateOrganizationsAccessReportResponse = awsXmlStruct(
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
);

export type ReportGenerationLimitExceededException = {
  readonly message?: string;
};

export const ReportGenerationLimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const GenerateServiceLastAccessedDetailsResponse = awsXmlStruct(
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
);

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

export const GetAccessKeyLastUsedResponse = awsXmlStruct(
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
);

export type GetAccountAuthorizationDetailsRequest = {
  readonly Filter?: globalThis.ReadonlyArray<EntityType>;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const GetAccountAuthorizationDetailsRequest = awsXmlStruct(
  Schema.Struct({
    Filter: Schema.optionalKey(
      awsXmlList(Schema.Array(EntityType), "member", true),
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
);

export type GetAccountAuthorizationDetailsResponse = {
  readonly UserDetailList?: globalThis.ReadonlyArray<UserDetail>;
  readonly GroupDetailList?: globalThis.ReadonlyArray<GroupDetail>;
  readonly RoleDetailList?: globalThis.ReadonlyArray<RoleDetail>;
  readonly Policies?: globalThis.ReadonlyArray<ManagedPolicyDetail>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const GetAccountAuthorizationDetailsResponse = awsXmlStruct(
  Schema.Struct({
    UserDetailList: Schema.optionalKey(
      awsXmlList(Schema.Array(UserDetail), "member", true),
    ),
    GroupDetailList: Schema.optionalKey(
      awsXmlList(Schema.Array(GroupDetail), "member", true),
    ),
    RoleDetailList: Schema.optionalKey(
      awsXmlList(Schema.Array(RoleDetail), "member", true),
    ),
    Policies: Schema.optionalKey(
      awsXmlList(Schema.Array(ManagedPolicyDetail), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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

export const GetAccountPropertiesResponse = awsXmlStruct(
  Schema.Struct({
    Properties: Schema.optionalKey(
      awsXmlMap(AccountPropertiesMapType, "key", "value", false, true),
    ),
  }),
);

export type GetAccountSummaryResponse = {
  readonly SummaryMap?: SummaryMapType;
};

export const GetAccountSummaryResponse = awsXmlStruct(
  Schema.Struct({
    SummaryMap: Schema.optionalKey(
      awsXmlMap(SummaryMapType, "key", "value", false, true),
    ),
  }),
);

export type GetContextKeysForCustomPolicyRequest = {
  readonly PolicyInputList: globalThis.ReadonlyArray<string>;
};

export const GetContextKeysForCustomPolicyRequest = Schema.Struct({
  PolicyInputList: awsXmlList(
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
    "member",
    true,
  ),
});

export type GetContextKeysForPolicyResponse = {
  readonly ContextKeyNames?: globalThis.ReadonlyArray<string>;
};

export const GetContextKeysForPolicyResponse = awsXmlStruct(
  Schema.Struct({
    ContextKeyNames: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }),
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
});

export type GetCredentialReportResponse = {
  readonly Content?: string;
  readonly ReportFormat?: ReportFormatType;
  readonly GeneratedTime?: string;
};

export const GetCredentialReportResponse = awsXmlStruct(
  Schema.Struct({
    Content: Schema.optionalKey(
      Schema.String.annotate({ contentEncoding: "byte" }),
    ),
    ReportFormat: Schema.optionalKey(ReportFormatType),
    GeneratedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
);

export type CredentialReportExpiredException = { readonly message?: string };

export const CredentialReportExpiredException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CredentialReportNotPresentException = { readonly message?: string };

export const CredentialReportNotPresentException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CredentialReportNotReadyException = { readonly message?: string };

export const CredentialReportNotReadyException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const GetDelegationRequestResponse = awsXmlStruct(
  Schema.Struct({
    DelegationRequest: Schema.optionalKey(DelegationRequest),
    PermissionCheckStatus: Schema.optionalKey(PermissionCheckStatusType),
    PermissionCheckResult: Schema.optionalKey(PermissionCheckResultType),
  }),
);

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
  Users: awsXmlList(Schema.Array(User), "member", true),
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

export const GetHumanReadableSummaryResponse = awsXmlStruct(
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
);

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

export const GetLoginProfileRequest = awsXmlStruct(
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
);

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
  Certifications: Schema.optionalKey(
    awsXmlMap(CertificationMapType, "key", "value", false, true),
  ),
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

export const GetOpenIDConnectProviderResponse = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
    ThumbprintList: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }),
);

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
  AccessDetails: Schema.optionalKey(
    awsXmlList(Schema.Array(AccessDetail), "member", true),
  ),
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

export const GetOutboundWebIdentityFederationInfoResponse = awsXmlStruct(
  Schema.Struct({
    IssuerIdentifier: Schema.optionalKey(Schema.String),
    JwtVendingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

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

export const GetPolicyResponse = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Policy) }),
);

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

export const GetPolicyVersionResponse = awsXmlStruct(
  Schema.Struct({ PolicyVersion: Schema.optionalKey(PolicyVersion) }),
);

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

export const GetSAMLProviderResponse = awsXmlStruct(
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
      awsXmlList(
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
        "member",
        true,
      ),
    ),
    AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
    PrivateKeyList: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }),
);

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

export const GetSSHPublicKeyResponse = awsXmlStruct(
  Schema.Struct({ SSHPublicKey: Schema.optionalKey(SSHPublicKey) }),
);

export type UnrecognizedPublicKeyEncodingException = {
  readonly message?: string;
};

export const UnrecognizedPublicKeyEncodingException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
  ServicesLastAccessed: awsXmlList(
    Schema.Array(ServiceLastAccessed),
    "member",
    true,
  ),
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
  EntityDetailsList: awsXmlList(Schema.Array(EntityDetails), "member", true),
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

export const GetUserRequest = awsXmlStruct(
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
);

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

export const ListAccessKeysRequest = awsXmlStruct(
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
);

export type ListAccessKeysResponse = {
  readonly AccessKeyMetadata: globalThis.ReadonlyArray<AccessKeyMetadata>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAccessKeysResponse = Schema.Struct({
  AccessKeyMetadata: awsXmlList(
    Schema.Array(AccessKeyMetadata),
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListAccountAliasesRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAccountAliasesRequest = awsXmlStruct(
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
);

export type ListAccountAliasesResponse = {
  readonly AccountAliases: globalThis.ReadonlyArray<string>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListAccountAliasesResponse = Schema.Struct({
  AccountAliases: awsXmlList(
    Schema.Array(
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
    "member",
    true,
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

export const ListAttachedGroupPoliciesResponse = awsXmlStruct(
  Schema.Struct({
    AttachedPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(AttachedPolicy), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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

export const ListAttachedRolePoliciesResponse = awsXmlStruct(
  Schema.Struct({
    AttachedPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(AttachedPolicy), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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

export const ListAttachedUserPoliciesResponse = awsXmlStruct(
  Schema.Struct({
    AttachedPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(AttachedPolicy), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListDelegationRequestsRequest = {
  readonly OwnerId?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDelegationRequestsRequest = awsXmlStruct(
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
);

export type ListDelegationRequestsResponse = {
  readonly DelegationRequests?: globalThis.ReadonlyArray<DelegationRequest>;
  readonly Marker?: string;
  readonly isTruncated?: boolean;
};

export const ListDelegationRequestsResponse = awsXmlStruct(
  Schema.Struct({
    DelegationRequests: Schema.optionalKey(
      awsXmlList(Schema.Array(DelegationRequest), "member", true),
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
    isTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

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

export const ListEntitiesForPolicyResponse = awsXmlStruct(
  Schema.Struct({
    PolicyGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyGroup), "member", true),
    ),
    PolicyUsers: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyUser), "member", true),
    ),
    PolicyRoles: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyRole), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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
  PolicyNames: awsXmlList(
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
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListGroupsRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListGroupsRequest = awsXmlStruct(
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
);

export type ListGroupsResponse = {
  readonly Groups: globalThis.ReadonlyArray<Group>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListGroupsResponse = Schema.Struct({
  Groups: awsXmlList(Schema.Array(Group), "member", true),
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
  Groups: awsXmlList(Schema.Array(Group), "member", true),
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
  Tags: awsXmlList(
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
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListInstanceProfilesRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListInstanceProfilesRequest = awsXmlStruct(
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
);

export type ListInstanceProfilesResponse = {
  readonly InstanceProfiles: globalThis.ReadonlyArray<InstanceProfile>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListInstanceProfilesResponse = Schema.Struct({
  InstanceProfiles: awsXmlList(Schema.Array(InstanceProfile), "member", true),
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
  InstanceProfiles: awsXmlList(Schema.Array(InstanceProfile), "member", true),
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
  Tags: awsXmlList(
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
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListMFADevicesRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListMFADevicesRequest = awsXmlStruct(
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
);

export type ListMFADevicesResponse = {
  readonly MFADevices: globalThis.ReadonlyArray<MFADevice>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListMFADevicesResponse = Schema.Struct({
  MFADevices: awsXmlList(Schema.Array(MFADevice), "member", true),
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
  Tags: awsXmlList(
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
    "member",
    true,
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

export const ListOpenIDConnectProvidersResponse = awsXmlStruct(
  Schema.Struct({
    OpenIDConnectProviderList: Schema.optionalKey(
      awsXmlList(Schema.Array(OpenIDConnectProviderListEntry), "member", true),
    ),
  }),
);

export type ListOrganizationsFeaturesRequest = { readonly [x: string]: never };

export const ListOrganizationsFeaturesRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type ListOrganizationsFeaturesResponse = {
  readonly OrganizationId?: string;
  readonly EnabledFeatures?: globalThis.ReadonlyArray<FeatureType>;
};

export const ListOrganizationsFeaturesResponse = awsXmlStruct(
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
    EnabledFeatures: Schema.optionalKey(
      awsXmlList(Schema.Array(FeatureType), "member", true),
    ),
  }),
);

export type ListPoliciesRequest = {
  readonly Scope?: PolicyScopeType;
  readonly OnlyAttached?: boolean;
  readonly PathPrefix?: string;
  readonly PolicyUsageFilter?: PolicyUsageType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListPoliciesRequest = awsXmlStruct(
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
);

export type ListPoliciesResponse = {
  readonly Policies?: globalThis.ReadonlyArray<Policy>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListPoliciesResponse = awsXmlStruct(
  Schema.Struct({
    Policies: Schema.optionalKey(
      awsXmlList(Schema.Array(Policy), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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
  ServiceNamespaces: awsXmlList(
    Schema.Array(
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
    "member",
    true,
  ),
});

export type ListPoliciesGrantingServiceAccessResponse = {
  readonly PoliciesGrantingServiceAccess: globalThis.ReadonlyArray<ListPoliciesGrantingServiceAccessEntry>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListPoliciesGrantingServiceAccessResponse = Schema.Struct({
  PoliciesGrantingServiceAccess: awsXmlList(
    Schema.Array(ListPoliciesGrantingServiceAccessEntry),
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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

export const ListPolicyVersionsResponse = awsXmlStruct(
  Schema.Struct({
    Versions: Schema.optionalKey(
      awsXmlList(Schema.Array(PolicyVersion), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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
  PolicyNames: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListRolesRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListRolesRequest = awsXmlStruct(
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
);

export type ListRolesResponse = {
  readonly Roles: globalThis.ReadonlyArray<Role>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListRolesResponse = Schema.Struct({
  Roles: awsXmlList(Schema.Array(Role), "member", true),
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
  Tags: awsXmlList(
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
    "member",
    true,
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

export const ListSAMLProvidersResponse = awsXmlStruct(
  Schema.Struct({
    SAMLProviderList: Schema.optionalKey(
      awsXmlList(Schema.Array(SAMLProviderListEntry), "member", true),
    ),
  }),
);

export type ListSSHPublicKeysRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListSSHPublicKeysRequest = awsXmlStruct(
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
);

export type ListSSHPublicKeysResponse = {
  readonly SSHPublicKeys?: globalThis.ReadonlyArray<SSHPublicKeyMetadata>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListSSHPublicKeysResponse = awsXmlStruct(
  Schema.Struct({
    SSHPublicKeys: Schema.optionalKey(
      awsXmlList(Schema.Array(SSHPublicKeyMetadata), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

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
  Tags: awsXmlList(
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
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListServerCertificatesRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListServerCertificatesRequest = awsXmlStruct(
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
);

export type ListServerCertificatesResponse = {
  readonly ServerCertificateMetadataList: globalThis.ReadonlyArray<ServerCertificateMetadata>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListServerCertificatesResponse = Schema.Struct({
  ServerCertificateMetadataList: awsXmlList(
    Schema.Array(ServerCertificateMetadata),
    "member",
    true,
  ),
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

export const ListServiceSpecificCredentialsRequest = awsXmlStruct(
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
);

export type ListServiceSpecificCredentialsResponse = {
  readonly ServiceSpecificCredentials?: globalThis.ReadonlyArray<ServiceSpecificCredentialMetadata>;
  readonly Marker?: string;
  readonly IsTruncated?: boolean;
};

export const ListServiceSpecificCredentialsResponse = awsXmlStruct(
  Schema.Struct({
    ServiceSpecificCredentials: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ServiceSpecificCredentialMetadata),
        "member",
        true,
      ),
    ),
    Marker: Schema.optionalKey(Schema.String),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type ListSigningCertificatesRequest = {
  readonly UserName?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListSigningCertificatesRequest = awsXmlStruct(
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
);

export type ListSigningCertificatesResponse = {
  readonly Certificates: globalThis.ReadonlyArray<SigningCertificate>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListSigningCertificatesResponse = Schema.Struct({
  Certificates: awsXmlList(Schema.Array(SigningCertificate), "member", true),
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
  PolicyNames: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListUsersRequest = {
  readonly PathPrefix?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListUsersRequest = awsXmlStruct(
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
);

export type ListUsersResponse = {
  readonly Users: globalThis.ReadonlyArray<User>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListUsersResponse = Schema.Struct({
  Users: awsXmlList(Schema.Array(User), "member", true),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type ListVirtualMFADevicesRequest = {
  readonly AssignmentStatus?: AssignmentStatusType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListVirtualMFADevicesRequest = awsXmlStruct(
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
);

export type ListVirtualMFADevicesResponse = {
  readonly VirtualMFADevices: globalThis.ReadonlyArray<VirtualMFADevice>;
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
};

export const ListVirtualMFADevicesResponse = Schema.Struct({
  VirtualMFADevices: awsXmlList(Schema.Array(VirtualMFADevice), "member", true),
  IsTruncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Marker: Schema.optionalKey(Schema.String),
});

export type PutAccountPropertiesRequest = {
  readonly Properties: AccountPropertiesMapType;
};

export const PutAccountPropertiesRequest = Schema.Struct({
  Properties: awsXmlMap(AccountPropertiesMapType, "key", "value", false, true),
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

export const ResetServiceSpecificCredentialResponse = awsXmlStruct(
  Schema.Struct({
    ServiceSpecificCredential: Schema.optionalKey(ServiceSpecificCredential),
  }),
);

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
  PolicyInputList: awsXmlList(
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
    "member",
    true,
  ),
  PermissionsBoundaryPolicyInputList: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  OrderedOrganizationPolicyInputList: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  ActionNames: awsXmlList(
    Schema.Array(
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
    "member",
    true,
  ),
  ResourceArns: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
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
  ContextEntries: Schema.optionalKey(
    awsXmlList(Schema.Array(ContextEntry), "member", true),
  ),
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

export const SimulatePolicyResponse = awsXmlStruct(
  Schema.Struct({
    EvaluationResults: Schema.optionalKey(
      awsXmlList(Schema.Array(EvaluationResult), "member", true),
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type PolicyEvaluationException = { readonly message?: string };

export const PolicyEvaluationException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  PermissionsBoundaryPolicyInputList: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  PolicyExclusionList: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
    ),
  ),
  ActionNames: awsXmlList(
    Schema.Array(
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
    "member",
    true,
  ),
  ResourceArns: Schema.optionalKey(
    awsXmlList(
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
      "member",
      true,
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
  ContextEntries: Schema.optionalKey(
    awsXmlList(Schema.Array(ContextEntry), "member", true),
  ),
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  Tags: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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
  TagKeys: awsXmlList(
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
    "member",
    true,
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

export const UpdateAccountPasswordPolicyRequest = awsXmlStruct(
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
);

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
  ThumbprintList: awsXmlList(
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
    "member",
    true,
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

export const UpdateRoleDescriptionResponse = awsXmlStruct(
  Schema.Struct({ Role: Schema.optionalKey(Role) }),
);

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

export const UpdateSAMLProviderResponse = awsXmlStruct(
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
);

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

export const UploadSSHPublicKeyResponse = awsXmlStruct(
  Schema.Struct({ SSHPublicKey: Schema.optionalKey(SSHPublicKey) }),
);

export type DuplicateSSHPublicKeyException = { readonly message?: string };

export const DuplicateSSHPublicKeyException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidPublicKeyException = { readonly message?: string };

export const InvalidPublicKeyException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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
    awsXmlList(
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
      "member",
      true,
    ),
  ),
});

export type UploadServerCertificateResponse = {
  readonly ServerCertificateMetadata?: ServerCertificateMetadata;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const UploadServerCertificateResponse = awsXmlStruct(
  Schema.Struct({
    ServerCertificateMetadata: Schema.optionalKey(ServerCertificateMetadata),
    Tags: Schema.optionalKey(
      awsXmlList(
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
        "member",
        true,
      ),
    ),
  }),
);

export type KeyPairMismatchException = { readonly message?: string };

export const KeyPairMismatchException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type MalformedCertificateException = { readonly message?: string };

export const MalformedCertificateException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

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

export const DuplicateCertificateException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidCertificateException = { readonly message?: string };

export const InvalidCertificateException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);
