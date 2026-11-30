// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ValidationExceptionReason =
  | "KMS_INVALID_ARN"
  | "KMS_INVALID_KEY_USAGE"
  | "KMS_INVALID_STATE"
  | "KMS_DISABLED";

export const ValidationExceptionReason = Schema.Literals([
  "KMS_INVALID_ARN",
  "KMS_INVALID_KEY_USAGE",
  "KMS_INVALID_STATE",
  "KMS_DISABLED",
]).annotate({ identifier: "ValidationExceptionReason" });

export type AccessDeniedExceptionReason = "KMS_ACCESS_DENIED";

export const AccessDeniedExceptionReason = Schema.Literal(
  "KMS_ACCESS_DENIED",
).annotate({ identifier: "AccessDeniedExceptionReason" });

export type ResourceType =
  | "GROUP"
  | "USER"
  | "IDENTITY_STORE"
  | "GROUP_MEMBERSHIP"
  | "RESOURCE_POLICY";

export const ResourceType = Schema.Literals([
  "GROUP",
  "USER",
  "IDENTITY_STORE",
  "GROUP_MEMBERSHIP",
  "RESOURCE_POLICY",
]).annotate({ identifier: "ResourceType" });

export type ResourceNotFoundExceptionReason = "KMS_KEY_NOT_FOUND";

export const ResourceNotFoundExceptionReason = Schema.Literal(
  "KMS_KEY_NOT_FOUND",
).annotate({ identifier: "ResourceNotFoundExceptionReason" });

export type ConflictExceptionReason =
  | "UNIQUENESS_CONSTRAINT_VIOLATION"
  | "CONCURRENT_MODIFICATION";

export const ConflictExceptionReason = Schema.Literals([
  "UNIQUENESS_CONSTRAINT_VIOLATION",
  "CONCURRENT_MODIFICATION",
]).annotate({ identifier: "ConflictExceptionReason" });

export type ThrottlingExceptionReason = "KMS_THROTTLING";

export const ThrottlingExceptionReason = Schema.Literal(
  "KMS_THROTTLING",
).annotate({ identifier: "ThrottlingExceptionReason" });

export type MemberId = { readonly UserId: string };

export const MemberId = Schema.Union(
  [
    Schema.Struct({
      UserId: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          }),
        ),
    }).annotate({ title: "UserId" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MemberId" });

export type Name = {
  readonly Formatted?: string;
  readonly FamilyName?: string;
  readonly GivenName?: string;
  readonly MiddleName?: string;
  readonly HonorificPrefix?: string;
  readonly HonorificSuffix?: string;
};

export const Name = Schema.Struct({
  Formatted: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  FamilyName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  GivenName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  MiddleName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  HonorificPrefix: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  HonorificSuffix: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
}).annotate({ identifier: "Name" });

export type Email = {
  readonly Value?: string;
  readonly Type?: string;
  readonly Primary?: boolean;
};

export const Email = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "Email" });

export type Address = {
  readonly StreetAddress?: string;
  readonly Locality?: string;
  readonly Region?: string;
  readonly PostalCode?: string;
  readonly Country?: string;
  readonly Formatted?: string;
  readonly Type?: string;
  readonly Primary?: boolean;
};

export const Address = Schema.Struct({
  StreetAddress: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Locality: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  PostalCode: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Country: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Formatted: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "Address" });

export type PhoneNumber = {
  readonly Value?: string;
  readonly Type?: string;
  readonly Primary?: boolean;
};

export const PhoneNumber = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "PhoneNumber" });

export type Photo = {
  readonly Value: string;
  readonly Type?: string;
  readonly Display?: string;
  readonly Primary?: boolean;
};

export const Photo = Schema.Struct({
  Value: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
      }),
    ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Display: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "Photo" });

export type Role = {
  readonly Value?: string;
  readonly Type?: string;
  readonly Primary?: boolean;
};

export const Role = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Primary: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "Role" });

export type Extensions = { readonly [x: string]: Schema.Json };

export const Extensions = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
  )
  .check(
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
            new globalThis.RegExp("^aws:identitystore:[a-z]{1,20}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^aws:identitystore:[a-z]{1,20}$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "Extensions",
    }),
  );

export type ExternalId = { readonly Issuer: string; readonly Id: string };

export const ExternalId = Schema.Struct({
  Issuer: Schema.String.annotate({ format: "password" })
    .check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  Id: Schema.String.annotate({ format: "password" })
    .check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
}).annotate({ identifier: "ExternalId" });

export type NetworkConfigurationDetails = {
  readonly VpceAccessRequired: boolean;
  readonly ApiRestrictSourceVpcs?: globalThis.ReadonlyArray<string>;
  readonly ApiAllowSourceIps?: globalThis.ReadonlyArray<string>;
  readonly ScimAllowSourceIps?: globalThis.ReadonlyArray<string>;
};

export const NetworkConfigurationDetails = Schema.Struct({
  VpceAccessRequired: Schema.Boolean,
  ApiRestrictSourceVpcs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ApiAllowSourceIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(43).annotate({
            expected: "a string with at most 43 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ScimAllowSourceIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(43).annotate({
            expected: "a string with at most 43 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({ identifier: "NetworkConfigurationDetails" });

export type UserStatus = "ENABLED" | "DISABLED";

export const UserStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "UserStatus",
});

export type UniqueAttribute = {
  readonly AttributePath: string;
  readonly AttributeValue: Schema.Json;
};

export const UniqueAttribute = Schema.Struct({
  AttributePath: Schema.String.check(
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
          "^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
      }),
    ),
  AttributeValue: Schema.Json.annotate({ expected: "JSON value" }),
}).annotate({ identifier: "UniqueAttribute" });

export type AlternateIdentifier =
  | { readonly ExternalId: ExternalId }
  | { readonly UniqueAttribute: UniqueAttribute };

export const AlternateIdentifier = Schema.Union(
  [
    Schema.Struct({ ExternalId: ExternalId }).annotate({ title: "ExternalId" }),
    Schema.Struct({ UniqueAttribute: UniqueAttribute }).annotate({
      title: "UniqueAttribute",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AlternateIdentifier" });

export type GroupMembershipExistenceResult = {
  readonly GroupId?: string;
  readonly MemberId?: MemberId;
  readonly MembershipExists?: boolean;
};

export const GroupMembershipExistenceResult = Schema.Struct({
  GroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  MemberId: Schema.optionalKey(MemberId),
  MembershipExists: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "GroupMembershipExistenceResult" });

export type GroupMembership = {
  readonly IdentityStoreId: string;
  readonly MembershipId: string;
  readonly MembershipArn: string;
  readonly GroupId?: string;
  readonly MemberId?: MemberId;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
  readonly CreatedBy?: string;
  readonly UpdatedBy?: string;
};

export const GroupMembership = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MembershipId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MembershipArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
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
}).annotate({ identifier: "GroupMembership" });

export type Filter = {
  readonly AttributePath: string;
  readonly AttributeValue: string;
};

export const Filter = Schema.Struct({
  AttributePath: Schema.String.check(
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
          "^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
      }),
    ),
  AttributeValue: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
      }),
    ),
}).annotate({ identifier: "Filter" });

export type Group = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly GroupArn: string;
  readonly Revision: string;
  readonly DisplayName?: string;
  readonly ExternalIds?: globalThis.ReadonlyArray<ExternalId>;
  readonly Description?: string;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
  readonly CreatedBy?: string;
  readonly UpdatedBy?: string;
};

export const Group = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  ExternalIds: Schema.optionalKey(
    Schema.Array(ExternalId)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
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
}).annotate({ identifier: "Group" });

export type IdentityStore = {
  readonly IdentityStoreId: string;
  readonly IdentityStoreArn: string;
};

export const IdentityStore = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  IdentityStoreArn: Schema.String.check(
    Schema.isMinCodePoints(62).annotate({
      expected: "a string with at least 62 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
}).annotate({ identifier: "IdentityStore" });

export type User = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly UserArn: string;
  readonly Revision: string;
  readonly UserName?: string;
  readonly ExternalIds?: globalThis.ReadonlyArray<ExternalId>;
  readonly Name?: Name;
  readonly DisplayName?: string;
  readonly NickName?: string;
  readonly ProfileUrl?: string;
  readonly Emails?: globalThis.ReadonlyArray<Email>;
  readonly Addresses?: globalThis.ReadonlyArray<Address>;
  readonly PhoneNumbers?: globalThis.ReadonlyArray<PhoneNumber>;
  readonly UserType?: string;
  readonly Title?: string;
  readonly PreferredLanguage?: string;
  readonly Locale?: string;
  readonly Timezone?: string;
  readonly UserStatus?: UserStatus;
  readonly Photos?: globalThis.ReadonlyArray<Photo>;
  readonly Website?: string;
  readonly Birthdate?: string;
  readonly Roles?: globalThis.ReadonlyArray<Role>;
  readonly CreatedAt?: number;
  readonly CreatedBy?: string;
  readonly UpdatedAt?: number;
  readonly UpdatedBy?: string;
  readonly Extensions?: Extensions;
};

export const User = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  UserArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
  UserName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  ExternalIds: Schema.optionalKey(
    Schema.Array(ExternalId)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Name: Schema.optionalKey(Name),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  NickName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  ProfileUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Emails: Schema.optionalKey(
    Schema.Array(Email)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Addresses: Schema.optionalKey(
    Schema.Array(Address)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  PhoneNumbers: Schema.optionalKey(
    Schema.Array(PhoneNumber)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserType: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  PreferredLanguage: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Locale: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Timezone: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  UserStatus: Schema.optionalKey(UserStatus),
  Photos: Schema.optionalKey(
    Schema.Array(Photo)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  Website: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Birthdate: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Roles: Schema.optionalKey(
    Schema.Array(Role)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
}).annotate({ identifier: "User" });

export type AttributeOperation = {
  readonly AttributePath: string;
  readonly AttributeValue?: Schema.Json;
};

export const AttributeOperation = Schema.Struct({
  AttributePath: Schema.String.check(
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
          "^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:\\p{L}+:\\p{L}+:\\p{L}+(?:\\.\\p{L}+){0,3}|\\p{L}+(?:\\.\\p{L}+){0,2})$",
      }),
    ),
  AttributeValue: Schema.optionalKey(
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
}).annotate({ identifier: "AttributeOperation" });

export type NetworkConfiguration = {
  readonly VpceAccessRequired: boolean;
  readonly ApiRestrictSourceVpcs?: globalThis.ReadonlyArray<string>;
  readonly ApiAllowSourceIps?: globalThis.ReadonlyArray<string>;
  readonly ScimAllowSourceIps?: globalThis.ReadonlyArray<string>;
};

export const NetworkConfiguration = Schema.Struct({
  VpceAccessRequired: Schema.Boolean,
  ApiRestrictSourceVpcs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(21).annotate({
            expected: "a string with at most 21 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ApiAllowSourceIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(43).annotate({
            expected: "a string with at most 43 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  ScimAllowSourceIps: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(43).annotate({
            expected: "a string with at most 43 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))?|(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}|:((:[0-9a-fA-F]{1,4}){1,7}|:))(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))?)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({ identifier: "NetworkConfiguration" });

export type CreateGroupRequest = {
  readonly IdentityStoreId: string;
  readonly DisplayName?: string;
  readonly Description?: string;
};

export const CreateGroupRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
});

export type CreateGroupResponse = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly GroupArn: string;
  readonly Revision: string;
};

export const CreateGroupResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
});

export type ValidationException = {
  readonly Message?: string;
  readonly RequestId?: string;
  readonly Reason?: ValidationExceptionReason;
};

export const ValidationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  Reason: Schema.optionalKey(ValidationExceptionReason),
});

export type ServiceQuotaExceededException = {
  readonly Message?: string;
  readonly RequestId?: string;
};

export const ServiceQuotaExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
});

export type AccessDeniedException = {
  readonly Message?: string;
  readonly RequestId?: string;
  readonly Reason?: AccessDeniedExceptionReason;
};

export const AccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  Reason: Schema.optionalKey(AccessDeniedExceptionReason),
});

export type ResourceNotFoundException = {
  readonly ResourceType?: ResourceType;
  readonly ResourceId?: string;
  readonly Reason?: ResourceNotFoundExceptionReason;
  readonly Message?: string;
  readonly RequestId?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  ResourceType: Schema.optionalKey(ResourceType),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  Reason: Schema.optionalKey(ResourceNotFoundExceptionReason),
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
});

export type ConflictException = {
  readonly Message?: string;
  readonly RequestId?: string;
  readonly Reason?: ConflictExceptionReason;
};

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  Reason: Schema.optionalKey(ConflictExceptionReason),
});

export type ThrottlingException = {
  readonly Message?: string;
  readonly RequestId?: string;
  readonly RetryAfterSeconds?: number;
  readonly Reason?: ThrottlingExceptionReason;
};

export const ThrottlingException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  RetryAfterSeconds: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Reason: Schema.optionalKey(ThrottlingExceptionReason),
});

export type InternalServerException = {
  readonly Message?: string;
  readonly RequestId?: string;
  readonly RetryAfterSeconds?: number;
};

export const InternalServerException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  RetryAfterSeconds: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
});

export type CreateGroupMembershipRequest = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly MemberId: MemberId;
};

export const CreateGroupMembershipRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MemberId: MemberId,
});

export type CreateGroupMembershipResponse = {
  readonly IdentityStoreId: string;
  readonly MembershipId: string;
  readonly MembershipArn: string;
};

export const CreateGroupMembershipResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MembershipId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MembershipArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type CreateUserRequest = {
  readonly IdentityStoreId: string;
  readonly UserName?: string;
  readonly Name?: Name;
  readonly DisplayName?: string;
  readonly NickName?: string;
  readonly ProfileUrl?: string;
  readonly Emails?: globalThis.ReadonlyArray<Email>;
  readonly Addresses?: globalThis.ReadonlyArray<Address>;
  readonly PhoneNumbers?: globalThis.ReadonlyArray<PhoneNumber>;
  readonly UserType?: string;
  readonly Title?: string;
  readonly PreferredLanguage?: string;
  readonly Locale?: string;
  readonly Timezone?: string;
  readonly Photos?: globalThis.ReadonlyArray<Photo>;
  readonly Website?: string;
  readonly Birthdate?: string;
  readonly Roles?: globalThis.ReadonlyArray<Role>;
  readonly Extensions?: Extensions;
};

export const CreateUserRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(Name),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  NickName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  ProfileUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Emails: Schema.optionalKey(
    Schema.Array(Email)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Addresses: Schema.optionalKey(
    Schema.Array(Address)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  PhoneNumbers: Schema.optionalKey(
    Schema.Array(PhoneNumber)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserType: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  PreferredLanguage: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Locale: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Timezone: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Photos: Schema.optionalKey(
    Schema.Array(Photo)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  Website: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Birthdate: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Roles: Schema.optionalKey(
    Schema.Array(Role)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Extensions: Schema.optionalKey(Extensions),
});

export type CreateUserResponse = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly UserArn: string;
  readonly Revision: string;
};

export const CreateUserResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  UserArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
});

export type DeleteGroupRequest = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly Revision?: string;
};

export const DeleteGroupRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]+$",
        }),
      ),
  ),
});

export type DeleteGroupMembershipRequest = {
  readonly IdentityStoreId: string;
  readonly MembershipId: string;
};

export const DeleteGroupMembershipRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MembershipId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type DeleteUserRequest = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly Revision?: string;
};

export const DeleteUserRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]+$",
        }),
      ),
  ),
});

export type DescribeGroupRequest = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
};

export const DescribeGroupRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type DescribeGroupResponse = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly GroupArn: string;
  readonly Revision: string;
  readonly DisplayName?: string;
  readonly ExternalIds?: globalThis.ReadonlyArray<ExternalId>;
  readonly Description?: string;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
  readonly CreatedBy?: string;
  readonly UpdatedBy?: string;
};

export const DescribeGroupResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  ExternalIds: Schema.optionalKey(
    Schema.Array(ExternalId)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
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
});

export type DescribeGroupMembershipRequest = {
  readonly IdentityStoreId: string;
  readonly MembershipId: string;
};

export const DescribeGroupMembershipRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MembershipId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type DescribeGroupMembershipResponse = {
  readonly IdentityStoreId: string;
  readonly MembershipId: string;
  readonly MembershipArn: string;
  readonly GroupId: string;
  readonly MemberId: MemberId;
  readonly CreatedAt?: number;
  readonly UpdatedAt?: number;
  readonly CreatedBy?: string;
  readonly UpdatedBy?: string;
};

export const DescribeGroupMembershipResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MembershipId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MembershipArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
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
});

export type DescribeIdentityStoreRequest = { readonly IdentityStoreId: string };

export const DescribeIdentityStoreRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
});

export type DescribeIdentityStoreResponse = {
  readonly IdentityStoreId: string;
  readonly IdentityStoreArn: string;
  readonly NetworkConfiguration?: NetworkConfigurationDetails;
};

export const DescribeIdentityStoreResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  IdentityStoreArn: Schema.String.check(
    Schema.isMinCodePoints(62).annotate({
      expected: "a string with at least 62 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  NetworkConfiguration: Schema.optionalKey(NetworkConfigurationDetails),
});

export type DescribeUserRequest = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly Extensions?: globalThis.ReadonlyArray<string>;
};

export const DescribeUserRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Extensions: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^aws:identitystore:[a-z]{1,20}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^aws:identitystore:[a-z]{1,20}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});

export type DescribeUserResponse = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly UserArn: string;
  readonly Revision: string;
  readonly UserName?: string;
  readonly ExternalIds?: globalThis.ReadonlyArray<ExternalId>;
  readonly Name?: Name;
  readonly DisplayName?: string;
  readonly NickName?: string;
  readonly ProfileUrl?: string;
  readonly Emails?: globalThis.ReadonlyArray<Email>;
  readonly Addresses?: globalThis.ReadonlyArray<Address>;
  readonly PhoneNumbers?: globalThis.ReadonlyArray<PhoneNumber>;
  readonly UserType?: string;
  readonly Title?: string;
  readonly PreferredLanguage?: string;
  readonly Locale?: string;
  readonly Timezone?: string;
  readonly UserStatus?: UserStatus;
  readonly Photos?: globalThis.ReadonlyArray<Photo>;
  readonly Website?: string;
  readonly Birthdate?: string;
  readonly Roles?: globalThis.ReadonlyArray<Role>;
  readonly CreatedAt?: number;
  readonly CreatedBy?: string;
  readonly UpdatedAt?: number;
  readonly UpdatedBy?: string;
  readonly Extensions?: Extensions;
};

export const DescribeUserResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  UserArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
  UserName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  ExternalIds: Schema.optionalKey(
    Schema.Array(ExternalId)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Name: Schema.optionalKey(Name),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  NickName: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  ProfileUrl: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Emails: Schema.optionalKey(
    Schema.Array(Email)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  Addresses: Schema.optionalKey(
    Schema.Array(Address)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  PhoneNumbers: Schema.optionalKey(
    Schema.Array(PhoneNumber)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  UserType: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  PreferredLanguage: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Locale: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Timezone: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  UserStatus: Schema.optionalKey(UserStatus),
  Photos: Schema.optionalKey(
    Schema.Array(Photo)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  Website: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Birthdate: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r  　]+$",
        }),
      ),
  ),
  Roles: Schema.optionalKey(
    Schema.Array(Role)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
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
});

export type GetGroupIdRequest = {
  readonly IdentityStoreId: string;
  readonly AlternateIdentifier: AlternateIdentifier;
};

export const GetGroupIdRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  AlternateIdentifier: AlternateIdentifier,
});

export type GetGroupIdResponse = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly GroupArn: string;
};

export const GetGroupIdResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type GetGroupMembershipIdRequest = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly MemberId: MemberId;
};

export const GetGroupMembershipIdRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MemberId: MemberId,
});

export type GetGroupMembershipIdResponse = {
  readonly IdentityStoreId: string;
  readonly MembershipId: string;
  readonly MembershipArn: string;
};

export const GetGroupMembershipIdResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MembershipId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MembershipArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type GetUserIdRequest = {
  readonly IdentityStoreId: string;
  readonly AlternateIdentifier: AlternateIdentifier;
};

export const GetUserIdRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  AlternateIdentifier: AlternateIdentifier,
});

export type GetUserIdResponse = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly UserArn: string;
};

export const GetUserIdResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  UserArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type IsMemberInGroupsRequest = {
  readonly IdentityStoreId: string;
  readonly MemberId: MemberId;
  readonly GroupIds: globalThis.ReadonlyArray<string>;
};

export const IsMemberInGroupsRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MemberId: MemberId,
  GroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type IsMemberInGroupsResponse = {
  readonly Results: globalThis.ReadonlyArray<GroupMembershipExistenceResult>;
};

export const IsMemberInGroupsResponse = Schema.Struct({
  Results: Schema.Array(GroupMembershipExistenceResult),
});

export type ListGroupMembershipsRequest = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListGroupMembershipsRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListGroupMembershipsResponse = {
  readonly GroupMemberships: globalThis.ReadonlyArray<GroupMembership>;
  readonly NextToken?: string;
};

export const ListGroupMembershipsResponse = Schema.Struct({
  GroupMemberships: Schema.Array(GroupMembership),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListGroupMembershipsForMemberRequest = {
  readonly IdentityStoreId: string;
  readonly MemberId: MemberId;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListGroupMembershipsForMemberRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MemberId: MemberId,
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListGroupMembershipsForMemberResponse = {
  readonly GroupMemberships: globalThis.ReadonlyArray<GroupMembership>;
  readonly NextToken?: string;
};

export const ListGroupMembershipsForMemberResponse = Schema.Struct({
  GroupMemberships: Schema.Array(GroupMembership),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListGroupsRequest = {
  readonly IdentityStoreId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListGroupsRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type ListGroupsResponse = {
  readonly Groups: globalThis.ReadonlyArray<Group>;
  readonly NextToken?: string;
};

export const ListGroupsResponse = Schema.Struct({
  Groups: Schema.Array(Group),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListIdentityStoresRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListIdentityStoresRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListIdentityStoresResponse = {
  readonly IdentityStores: globalThis.ReadonlyArray<IdentityStore>;
  readonly NextToken?: string;
};

export const ListIdentityStoresResponse = Schema.Struct({
  IdentityStores: Schema.Array(IdentityStore),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type ListUsersRequest = {
  readonly IdentityStoreId: string;
  readonly Extensions?: globalThis.ReadonlyArray<string>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListUsersRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  Extensions: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^aws:identitystore:[a-z]{1,20}$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^aws:identitystore:[a-z]{1,20}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 100, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
});

export type ListUsersResponse = {
  readonly Users: globalThis.ReadonlyArray<User>;
  readonly NextToken?: string;
};

export const ListUsersResponse = Schema.Struct({
  Users: Schema.Array(User),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/:_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/:_]*$",
        }),
      ),
  ),
});

export type UpdateGroupRequest = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly Operations: globalThis.ReadonlyArray<AttributeOperation>;
  readonly Revision?: string;
};

export const UpdateGroupRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Operations: Schema.Array(AttributeOperation)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  Revision: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]+$",
        }),
      ),
  ),
});

export type UpdateGroupResponse = {
  readonly IdentityStoreId: string;
  readonly GroupId: string;
  readonly GroupArn: string;
  readonly Revision: string;
};

export const UpdateGroupResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  GroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  GroupArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
});

export type UpdateIdentityStoreRequest = {
  readonly IdentityStoreId: string;
  readonly NetworkConfiguration?: NetworkConfiguration;
};

export const UpdateIdentityStoreRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
});

export type UpdateIdentityStoreResponse = {
  readonly IdentityStoreId: string;
  readonly IdentityStoreArn: string;
};

export const UpdateIdentityStoreResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  IdentityStoreArn: Schema.String.check(
    Schema.isMinCodePoints(62).annotate({
      expected: "a string with at least 62 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
});

export type UpdateUserRequest = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly Operations: globalThis.ReadonlyArray<AttributeOperation>;
  readonly Revision?: string;
};

export const UpdateUserRequest = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Operations: Schema.Array(AttributeOperation)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  Revision: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]+$",
        }),
      ),
  ),
});

export type UpdateUserResponse = {
  readonly IdentityStoreId: string;
  readonly UserId: string;
  readonly UserArn: string;
  readonly Revision: string;
};

export const UpdateUserResponse = Schema.Struct({
  IdentityStoreId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(93).annotate({
        expected: "a string with at most 93 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore::\\d{12}:identitystore\\/)?(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      }),
    ),
  UserId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/)?([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  UserArn: Schema.String.check(
    Schema.isMinCodePoints(60).annotate({
      expected: "a string with at least 60 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:identitystore:::(user|group|membership)\\/([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  Revision: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
});
