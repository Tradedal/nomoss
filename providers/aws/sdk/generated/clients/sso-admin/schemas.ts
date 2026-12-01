// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type RegionStatus = "ACTIVE" | "ADDING" | "REMOVING";

export const RegionStatus = Schema.Literals([
  "ACTIVE",
  "ADDING",
  "REMOVING",
]).annotate({ identifier: "RegionStatus" });

export type ValidationExceptionReason =
  | "KMS_InvalidKeyUsageException"
  | "KMS_InvalidStateException"
  | "KMS_DisabledException";

export const ValidationExceptionReason = Schema.Literals([
  "KMS_InvalidKeyUsageException",
  "KMS_InvalidStateException",
  "KMS_DisabledException",
]).annotate({ identifier: "ValidationExceptionReason" });

export type AccessDeniedExceptionReason = "KMS_AccessDeniedException";

export const AccessDeniedExceptionReason = Schema.Literal(
  "KMS_AccessDeniedException",
).annotate({ identifier: "AccessDeniedExceptionReason" });

export type ThrottlingExceptionReason = "KMS_ThrottlingException";

export const ThrottlingExceptionReason = Schema.Literal(
  "KMS_ThrottlingException",
).annotate({ identifier: "ThrottlingExceptionReason" });

export type CustomerManagedPolicyReference = {
  readonly Name: string;
  readonly Path?: string;
};

export const CustomerManagedPolicyReference = Schema.Struct({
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
}).annotate({ identifier: "CustomerManagedPolicyReference" });

export type ResourceNotFoundExceptionReason = "KMS_NotFoundException";

export const ResourceNotFoundExceptionReason = Schema.Literal(
  "KMS_NotFoundException",
).annotate({ identifier: "ResourceNotFoundExceptionReason" });

export type TargetType = "AWS_ACCOUNT";

export const TargetType = Schema.Literal("AWS_ACCOUNT").annotate({
  identifier: "TargetType",
});

export type PrincipalType = "USER" | "GROUP";

export const PrincipalType = Schema.Literals(["USER", "GROUP"]).annotate({
  identifier: "PrincipalType",
});

export type StatusValues = "IN_PROGRESS" | "FAILED" | "SUCCEEDED";

export const StatusValues = Schema.Literals([
  "IN_PROGRESS",
  "FAILED",
  "SUCCEEDED",
]).annotate({ identifier: "StatusValues" });

export type AccountAssignmentOperationStatus = {
  readonly Status?: StatusValues;
  readonly RequestId?: string;
  readonly FailureReason?: string;
  readonly TargetId?: string;
  readonly TargetType?: TargetType;
  readonly PermissionSetArn?: string;
  readonly PrincipalType?: PrincipalType;
  readonly PrincipalId?: string;
  readonly CreatedDate?: number;
};

export const AccountAssignmentOperationStatus = Schema.Struct({
  Status: Schema.optionalKey(StatusValues),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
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
            "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
        }),
      ),
  ),
  FailureReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$",
      }),
    ),
  ),
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  TargetType: Schema.optionalKey(TargetType),
  PermissionSetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
  ),
  PrincipalType: Schema.optionalKey(PrincipalType),
  PrincipalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AccountAssignmentOperationStatus" });

export type SignInOrigin = "IDENTITY_CENTER" | "APPLICATION";

export const SignInOrigin = Schema.Literals([
  "IDENTITY_CENTER",
  "APPLICATION",
]).annotate({ identifier: "SignInOrigin" });

export type SignInOptions = {
  readonly Origin: SignInOrigin;
  readonly ApplicationUrl?: string;
};

export const SignInOptions = Schema.Struct({
  Origin: SignInOrigin,
  ApplicationUrl: Schema.optionalKey(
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
            "^http(s)?:\\/\\/[-a-zA-Z0-9+&@#\\/%?=~_|!:,.;]*[-a-zA-Z0-9+&bb@#\\/%?=~_|]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^http(s)?:\\/\\/[-a-zA-Z0-9+&@#\\/%?=~_|!:,.;]*[-a-zA-Z0-9+&bb@#\\/%?=~_|]$",
        }),
      ),
  ),
}).annotate({ identifier: "SignInOptions" });

export type ApplicationVisibility = "ENABLED" | "DISABLED";

export const ApplicationVisibility = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ default: "ENABLED", identifier: "ApplicationVisibility" });

export type PortalOptions = {
  readonly SignInOptions?: SignInOptions;
  readonly Visibility?: ApplicationVisibility;
};

export const PortalOptions = Schema.Struct({
  SignInOptions: Schema.optionalKey(SignInOptions),
  Visibility: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<ApplicationVisibility> => ApplicationVisibility,
    ).annotate({ default: "ENABLED" }),
  ),
}).annotate({ identifier: "PortalOptions" });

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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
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
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type ApplicationStatus = "ENABLED" | "DISABLED";

export const ApplicationStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ApplicationStatus" });

export type AccessControlAttributeValue = {
  readonly Source: globalThis.ReadonlyArray<string>;
};

export const AccessControlAttributeValue = Schema.Struct({
  Source: Schema.Array(
    Schema.String.check(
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
          new globalThis.RegExp(
            '^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*$',
            "u",
          ),
        ).annotate({
          expected:
            'a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*$',
        }),
      ),
  )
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
}).annotate({ identifier: "AccessControlAttributeValue" });

export type AccessControlAttribute = {
  readonly Key: string;
  readonly Value: AccessControlAttributeValue;
};

export const AccessControlAttribute = Schema.Struct({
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
        new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]+$",
      }),
    ),
  Value: AccessControlAttributeValue,
}).annotate({ identifier: "AccessControlAttribute" });

export type InstanceAccessControlAttributeConfiguration = {
  readonly AccessControlAttributes: globalThis.ReadonlyArray<AccessControlAttribute>;
};

export const InstanceAccessControlAttributeConfiguration = Schema.Struct({
  AccessControlAttributes: Schema.Array(AccessControlAttribute)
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
}).annotate({ identifier: "InstanceAccessControlAttributeConfiguration" });

export type PermissionSet = {
  readonly Name?: string;
  readonly PermissionSetArn?: string;
  readonly Description?: string;
  readonly CreatedDate?: number;
  readonly SessionDuration?: string;
  readonly RelayState?: string;
};

export const PermissionSet = Schema.Struct({
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  PermissionSetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(700).annotate({
          expected: "a string with at most 700 code points",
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
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SessionDuration: Schema.optionalKey(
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
            "^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
        }),
      ),
  ),
  RelayState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(240).annotate({
          expected: "a string with at most 240 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
        }),
      ),
  ),
}).annotate({ identifier: "PermissionSet" });

export type TrustedTokenIssuerType = "OIDC_JWT";

export const TrustedTokenIssuerType = Schema.Literal("OIDC_JWT").annotate({
  identifier: "TrustedTokenIssuerType",
});

export type JwksRetrievalOption = "OPEN_ID_DISCOVERY";

export const JwksRetrievalOption = Schema.Literal("OPEN_ID_DISCOVERY").annotate(
  { identifier: "JwksRetrievalOption" },
);

export type OidcJwtConfiguration = {
  readonly IssuerUrl: string;
  readonly ClaimAttributePath: string;
  readonly IdentityStoreAttributePath: string;
  readonly JwksRetrievalOption: JwksRetrievalOption;
};

export const OidcJwtConfiguration = Schema.Struct({
  IssuerUrl: Schema.String.check(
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
          "^https?:\\/\\/[-a-zA-Z0-9+&@\\/%=~_|!:,.;]*[-a-zA-Z0-9+&@\\/%=~_|]$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https?:\\/\\/[-a-zA-Z0-9+&@\\/%=~_|!:,.;]*[-a-zA-Z0-9+&@\\/%=~_|]$",
      }),
    ),
  ClaimAttributePath: Schema.String.check(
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
        new globalThis.RegExp("^\\p{L}+(?:(\\.|_)\\p{L}+){0,2}$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^\\p{L}+(?:(\\.|_)\\p{L}+){0,2}$",
      }),
    ),
  IdentityStoreAttributePath: Schema.String.check(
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
        new globalThis.RegExp("^\\p{L}+(?:\\.\\p{L}+){0,2}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^\\p{L}+(?:\\.\\p{L}+){0,2}$",
      }),
    ),
  JwksRetrievalOption: JwksRetrievalOption,
}).annotate({ identifier: "OidcJwtConfiguration" });

export type TrustedTokenIssuerConfiguration = {
  readonly OidcJwtConfiguration: OidcJwtConfiguration;
};

export const TrustedTokenIssuerConfiguration = Schema.Union(
  [
    Schema.Struct({ OidcJwtConfiguration: OidcJwtConfiguration }).annotate({
      title: "OidcJwtConfiguration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TrustedTokenIssuerConfiguration" });

export type AuthenticationMethodType = "IAM";

export const AuthenticationMethodType = Schema.Literal("IAM").annotate({
  identifier: "AuthenticationMethodType",
});

export type GrantType =
  | "authorization_code"
  | "refresh_token"
  | "urn:ietf:params:oauth:grant-type:jwt-bearer"
  | "urn:ietf:params:oauth:grant-type:token-exchange";

export const GrantType = Schema.Literals([
  "authorization_code",
  "refresh_token",
  "urn:ietf:params:oauth:grant-type:jwt-bearer",
  "urn:ietf:params:oauth:grant-type:token-exchange",
]).annotate({ identifier: "GrantType" });

export type FederationProtocol = "SAML" | "OAUTH";

export const FederationProtocol = Schema.Literals(["SAML", "OAUTH"]).annotate({
  identifier: "FederationProtocol",
});

export type DisplayData = {
  readonly DisplayName?: string;
  readonly IconUrl?: string;
  readonly Description?: string;
};

export const DisplayData = Schema.Struct({
  DisplayName: Schema.optionalKey(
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
  IconUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(768).annotate({
          expected: "a string with at most 768 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(http|https):\\/\\/.*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(http|https):\\/\\/.*$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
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
}).annotate({ identifier: "DisplayData" });

export type ResourceServerScopeDetails = {
  readonly LongDescription?: string;
  readonly DetailedTitle?: string;
};

export const ResourceServerScopeDetails = Schema.Struct({
  LongDescription: Schema.optionalKey(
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
  DetailedTitle: Schema.optionalKey(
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
}).annotate({ identifier: "ResourceServerScopeDetails" });

export type ResourceServerScopes = {
  readonly [x: string]: ResourceServerScopeDetails;
};

export const ResourceServerScopes = Schema.Record(
  Schema.String,
  ResourceServerScopeDetails,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^:=\\-\\.\\s][0-9a-zA-Z_:\\-\\.]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^:=\\-\\.\\s][0-9a-zA-Z_:\\-\\.]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ResourceServerScopes",
  }),
);

export type ResourceServerConfig = { readonly Scopes?: ResourceServerScopes };

export const ResourceServerConfig = Schema.Struct({
  Scopes: Schema.optionalKey(ResourceServerScopes),
}).annotate({ identifier: "ResourceServerConfig" });

export type InstanceStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "ACTIVE";

export const InstanceStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "DELETE_IN_PROGRESS",
  "ACTIVE",
]).annotate({ identifier: "InstanceStatus" });

export type RegionMetadata = {
  readonly RegionName?: string;
  readonly Status?: RegionStatus;
  readonly AddedDate?: number;
  readonly IsPrimaryRegion?: boolean;
};

export const RegionMetadata = Schema.Struct({
  RegionName: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
        }),
      ),
  ),
  Status: Schema.optionalKey(RegionStatus),
  AddedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  IsPrimaryRegion: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "RegionMetadata" });

export type KmsKeyType = "AWS_OWNED_KMS_KEY" | "CUSTOMER_MANAGED_KEY";

export const KmsKeyType = Schema.Literals([
  "AWS_OWNED_KMS_KEY",
  "CUSTOMER_MANAGED_KEY",
]).annotate({ identifier: "KmsKeyType" });

export type KmsKeyStatus = "UPDATING" | "ENABLED" | "UPDATE_FAILED";

export const KmsKeyStatus = Schema.Literals([
  "UPDATING",
  "ENABLED",
  "UPDATE_FAILED",
]).annotate({ identifier: "KmsKeyStatus" });

export type EncryptionConfigurationDetails = {
  readonly KeyType?: KmsKeyType;
  readonly KmsKeyArn?: string;
  readonly EncryptionStatus?: KmsKeyStatus;
  readonly EncryptionStatusReason?: string;
};

export const EncryptionConfigurationDetails = Schema.Struct({
  KeyType: Schema.optionalKey(KmsKeyType),
  KmsKeyArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:kms:([a-z]{2,}(-[a-z0-9]+)+){1}:[0-9]{12}:key\\/(mrk-[a-f0-9]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:kms:([a-z]{2,}(-[a-z0-9]+)+){1}:[0-9]{12}:key\\/(mrk-[a-f0-9]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
        }),
      ),
  ),
  EncryptionStatus: Schema.optionalKey(KmsKeyStatus),
  EncryptionStatusReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$",
      }),
    ),
  ),
}).annotate({ identifier: "EncryptionConfigurationDetails" });

export type InstanceAccessControlAttributeConfigurationStatus =
  | "ENABLED"
  | "CREATION_IN_PROGRESS"
  | "CREATION_FAILED";

export const InstanceAccessControlAttributeConfigurationStatus =
  Schema.Literals([
    "ENABLED",
    "CREATION_IN_PROGRESS",
    "CREATION_FAILED",
  ]).annotate({
    identifier: "InstanceAccessControlAttributeConfigurationStatus",
  });

export type PermissionSetProvisioningStatus = {
  readonly Status?: StatusValues;
  readonly RequestId?: string;
  readonly AccountId?: string;
  readonly PermissionSetArn?: string;
  readonly FailureReason?: string;
  readonly CreatedDate?: number;
};

export const PermissionSetProvisioningStatus = Schema.Struct({
  Status: Schema.optionalKey(StatusValues),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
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
            "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
        }),
      ),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  PermissionSetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
  ),
  FailureReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$",
      }),
    ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PermissionSetProvisioningStatus" });

export type IamAuthenticationMethod = { readonly ActorPolicy: Schema.Json };

export const IamAuthenticationMethod = Schema.Struct({
  ActorPolicy: Schema.Json.annotate({ expected: "JSON value" }),
}).annotate({ identifier: "IamAuthenticationMethod" });

export type AuthenticationMethod = { readonly Iam: IamAuthenticationMethod };

export const AuthenticationMethod = Schema.Union(
  [Schema.Struct({ Iam: IamAuthenticationMethod }).annotate({ title: "Iam" })],
  { mode: "oneOf" },
).annotate({ identifier: "AuthenticationMethod" });

export type AuthorizationCodeGrant = {
  readonly RedirectUris?: globalThis.ReadonlyArray<string>;
};

export const AuthorizationCodeGrant = Schema.Struct({
  RedirectUris: Schema.optionalKey(
    Schema.Array(Schema.String)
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
}).annotate({ identifier: "AuthorizationCodeGrant" });

export type AuthorizedTokenIssuer = {
  readonly TrustedTokenIssuerArn?: string;
  readonly AuthorizedAudiences?: globalThis.ReadonlyArray<string>;
};

export const AuthorizedTokenIssuer = Schema.Struct({
  TrustedTokenIssuerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
        }),
      ),
  ),
  AuthorizedAudiences: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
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
      ),
  ),
}).annotate({ identifier: "AuthorizedTokenIssuer" });

export type JwtBearerGrant = {
  readonly AuthorizedTokenIssuers?: globalThis.ReadonlyArray<AuthorizedTokenIssuer>;
};

export const JwtBearerGrant = Schema.Struct({
  AuthorizedTokenIssuers: Schema.optionalKey(
    Schema.Array(AuthorizedTokenIssuer)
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
}).annotate({ identifier: "JwtBearerGrant" });

export type RefreshTokenGrant = { readonly [x: string]: Schema.Json };

export const RefreshTokenGrant = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "RefreshTokenGrant" });

export type TokenExchangeGrant = { readonly [x: string]: Schema.Json };

export const TokenExchangeGrant = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "TokenExchangeGrant" });

export type Grant =
  | { readonly AuthorizationCode: AuthorizationCodeGrant }
  | { readonly JwtBearer: JwtBearerGrant }
  | { readonly RefreshToken: RefreshTokenGrant }
  | { readonly TokenExchange: TokenExchangeGrant };

export const Grant = Schema.Union(
  [
    Schema.Struct({ AuthorizationCode: AuthorizationCodeGrant }).annotate({
      title: "AuthorizationCode",
    }),
    Schema.Struct({ JwtBearer: JwtBearerGrant }).annotate({
      title: "JwtBearer",
    }),
    Schema.Struct({ RefreshToken: RefreshTokenGrant }).annotate({
      title: "RefreshToken",
    }),
    Schema.Struct({ TokenExchange: TokenExchangeGrant }).annotate({
      title: "TokenExchange",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Grant" });

export type UserBackgroundSessionApplicationStatus = "ENABLED" | "DISABLED";

export const UserBackgroundSessionApplicationStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "UserBackgroundSessionApplicationStatus" });

export type PermissionsBoundary = {
  readonly CustomerManagedPolicyReference?: CustomerManagedPolicyReference;
  readonly ManagedPolicyArn?: string;
};

export const PermissionsBoundary = Schema.Struct({
  CustomerManagedPolicyReference: Schema.optionalKey(
    CustomerManagedPolicyReference,
  ),
  ManagedPolicyArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
        }),
      ),
  ),
}).annotate({ identifier: "PermissionsBoundary" });

export type OperationStatusFilter = { readonly Status?: StatusValues };

export const OperationStatusFilter = Schema.Struct({
  Status: Schema.optionalKey(StatusValues),
}).annotate({ identifier: "OperationStatusFilter" });

export type AccountAssignmentOperationStatusMetadata = {
  readonly Status?: StatusValues;
  readonly RequestId?: string;
  readonly CreatedDate?: number;
};

export const AccountAssignmentOperationStatusMetadata = Schema.Struct({
  Status: Schema.optionalKey(StatusValues),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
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
            "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
        }),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AccountAssignmentOperationStatusMetadata" });

export type AccountAssignment = {
  readonly AccountId?: string;
  readonly PermissionSetArn?: string;
  readonly PrincipalType?: PrincipalType;
  readonly PrincipalId?: string;
};

export const AccountAssignment = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  PermissionSetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
  ),
  PrincipalType: Schema.optionalKey(PrincipalType),
  PrincipalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
}).annotate({ identifier: "AccountAssignment" });

export type ListAccountAssignmentsFilter = { readonly AccountId?: string };

export const ListAccountAssignmentsFilter = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
}).annotate({ identifier: "ListAccountAssignmentsFilter" });

export type AccountAssignmentForPrincipal = {
  readonly AccountId?: string;
  readonly PermissionSetArn?: string;
  readonly PrincipalId?: string;
  readonly PrincipalType?: PrincipalType;
};

export const AccountAssignmentForPrincipal = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  PermissionSetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
  ),
  PrincipalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  PrincipalType: Schema.optionalKey(PrincipalType),
}).annotate({ identifier: "AccountAssignmentForPrincipal" });

export type ProvisioningStatus =
  | "LATEST_PERMISSION_SET_PROVISIONED"
  | "LATEST_PERMISSION_SET_NOT_PROVISIONED";

export const ProvisioningStatus = Schema.Literals([
  "LATEST_PERMISSION_SET_PROVISIONED",
  "LATEST_PERMISSION_SET_NOT_PROVISIONED",
]).annotate({ identifier: "ProvisioningStatus" });

export type ScopeDetails = {
  readonly Scope: string;
  readonly AuthorizedTargets?: globalThis.ReadonlyArray<string>;
};

export const ScopeDetails = Schema.Struct({
  Scope: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
    }),
  ),
  AuthorizedTargets: Schema.optionalKey(
    Schema.Array(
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
              "^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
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
      ),
  ),
}).annotate({ identifier: "ScopeDetails" });

export type ApplicationAssignment = {
  readonly ApplicationArn: string;
  readonly PrincipalId: string;
  readonly PrincipalType: PrincipalType;
};

export const ApplicationAssignment = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  PrincipalType: PrincipalType,
}).annotate({ identifier: "ApplicationAssignment" });

export type ListApplicationAssignmentsFilter = {
  readonly ApplicationArn?: string;
};

export const ListApplicationAssignmentsFilter = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
        }),
      ),
  ),
}).annotate({ identifier: "ListApplicationAssignmentsFilter" });

export type ApplicationAssignmentForPrincipal = {
  readonly ApplicationArn?: string;
  readonly PrincipalId?: string;
  readonly PrincipalType?: PrincipalType;
};

export const ApplicationAssignmentForPrincipal = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
        }),
      ),
  ),
  PrincipalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  PrincipalType: Schema.optionalKey(PrincipalType),
}).annotate({ identifier: "ApplicationAssignmentForPrincipal" });

export type AuthenticationMethodItem = {
  readonly AuthenticationMethodType?: AuthenticationMethodType;
  readonly AuthenticationMethod?: AuthenticationMethod;
};

export const AuthenticationMethodItem = Schema.Struct({
  AuthenticationMethodType: Schema.optionalKey(AuthenticationMethodType),
  AuthenticationMethod: Schema.optionalKey(AuthenticationMethod),
}).annotate({ identifier: "AuthenticationMethodItem" });

export type GrantItem = {
  readonly GrantType: GrantType;
  readonly Grant: Grant;
};

export const GrantItem = Schema.Struct({
  GrantType: GrantType,
  Grant: Grant,
}).annotate({ identifier: "GrantItem" });

export type ApplicationProvider = {
  readonly ApplicationProviderArn: string;
  readonly FederationProtocol?: FederationProtocol;
  readonly DisplayData?: DisplayData;
  readonly ResourceServerConfig?: ResourceServerConfig;
};

export const ApplicationProvider = Schema.Struct({
  ApplicationProviderArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
      }),
    ),
  FederationProtocol: Schema.optionalKey(FederationProtocol),
  DisplayData: Schema.optionalKey(DisplayData),
  ResourceServerConfig: Schema.optionalKey(ResourceServerConfig),
}).annotate({ identifier: "ApplicationProvider" });

export type ListApplicationsFilter = {
  readonly ApplicationAccount?: string;
  readonly ApplicationProvider?: string;
};

export const ListApplicationsFilter = Schema.Struct({
  ApplicationAccount: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  ApplicationProvider: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
        }),
      ),
  ),
}).annotate({ identifier: "ListApplicationsFilter" });

export type Application = {
  readonly ApplicationArn?: string;
  readonly ApplicationProviderArn?: string;
  readonly Name?: string;
  readonly ApplicationAccount?: string;
  readonly InstanceArn?: string;
  readonly IdentityStoreArn?: string;
  readonly Status?: ApplicationStatus;
  readonly PortalOptions?: PortalOptions;
  readonly Description?: string;
  readonly CreatedDate?: number;
  readonly CreatedFrom?: string;
};

export const Application = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
        }),
      ),
  ),
  ApplicationProviderArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S\\s]*$",
        }),
      ),
  ),
  ApplicationAccount: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  IdentityStoreArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ApplicationStatus),
  PortalOptions: Schema.optionalKey(PortalOptions),
  Description: Schema.optionalKey(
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
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreatedFrom: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
        }),
      ),
  ),
}).annotate({ identifier: "Application" });

export type RegionScope = "CURRENT_REGION" | "ALL_REGIONS";

export const RegionScope = Schema.Literals([
  "CURRENT_REGION",
  "ALL_REGIONS",
]).annotate({ identifier: "RegionScope" });

export type InstanceMetadata = {
  readonly InstanceArn?: string;
  readonly IdentityStoreId?: string;
  readonly IdentityStoreArn?: string;
  readonly OwnerAccountId?: string;
  readonly Name?: string;
  readonly CreatedDate?: number;
  readonly Status?: InstanceStatus;
  readonly StatusReason?: string;
  readonly PrimaryRegion?: string;
  readonly Regions?: globalThis.ReadonlyArray<RegionMetadata>;
};

export const InstanceMetadata = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  IdentityStoreId: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]*$",
        }),
      ),
  ),
  IdentityStoreArn: Schema.optionalKey(
    Schema.String.check(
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
            "^arn:aws(-[a-z]{1,5}){0,3}:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
        }),
      ),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(InstanceStatus),
  StatusReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$",
      }),
    ),
  ),
  PrimaryRegion: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
        }),
      ),
  ),
  Regions: Schema.optionalKey(Schema.Array(RegionMetadata)),
}).annotate({ identifier: "InstanceMetadata" });

export type AttachedManagedPolicy = {
  readonly Name?: string;
  readonly Arn?: string;
};

export const AttachedManagedPolicy = Schema.Struct({
  Name: Schema.optionalKey(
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
  Arn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
        }),
      ),
  ),
}).annotate({ identifier: "AttachedManagedPolicy" });

export type PermissionSetProvisioningStatusMetadata = {
  readonly Status?: StatusValues;
  readonly RequestId?: string;
  readonly CreatedDate?: number;
};

export const PermissionSetProvisioningStatusMetadata = Schema.Struct({
  Status: Schema.optionalKey(StatusValues),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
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
            "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
        }),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PermissionSetProvisioningStatusMetadata" });

export type TrustedTokenIssuerMetadata = {
  readonly TrustedTokenIssuerArn?: string;
  readonly Name?: string;
  readonly TrustedTokenIssuerType?: TrustedTokenIssuerType;
};

export const TrustedTokenIssuerMetadata = Schema.Struct({
  TrustedTokenIssuerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  TrustedTokenIssuerType: Schema.optionalKey(TrustedTokenIssuerType),
}).annotate({ identifier: "TrustedTokenIssuerMetadata" });

export type ProvisionTargetType = "AWS_ACCOUNT" | "ALL_PROVISIONED_ACCOUNTS";

export const ProvisionTargetType = Schema.Literals([
  "AWS_ACCOUNT",
  "ALL_PROVISIONED_ACCOUNTS",
]).annotate({ identifier: "ProvisionTargetType" });

export type UpdateApplicationPortalOptions = {
  readonly SignInOptions?: SignInOptions;
};

export const UpdateApplicationPortalOptions = Schema.Struct({
  SignInOptions: Schema.optionalKey(SignInOptions),
}).annotate({ identifier: "UpdateApplicationPortalOptions" });

export type EncryptionConfiguration = {
  readonly KeyType: KmsKeyType;
  readonly KmsKeyArn?: string;
};

export const EncryptionConfiguration = Schema.Struct({
  KeyType: KmsKeyType,
  KmsKeyArn: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:kms:([a-z]{2,}(-[a-z0-9]+)+){1}:[0-9]{12}:key\\/(mrk-[a-f0-9]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:kms:([a-z]{2,}(-[a-z0-9]+)+){1}:[0-9]{12}:key\\/(mrk-[a-f0-9]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
        }),
      ),
  ),
}).annotate({ identifier: "EncryptionConfiguration" });

export type OidcJwtUpdateConfiguration = {
  readonly ClaimAttributePath?: string;
  readonly IdentityStoreAttributePath?: string;
  readonly JwksRetrievalOption?: JwksRetrievalOption;
};

export const OidcJwtUpdateConfiguration = Schema.Struct({
  ClaimAttributePath: Schema.optionalKey(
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
          new globalThis.RegExp("^\\p{L}+(?:(\\.|_)\\p{L}+){0,2}$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^\\p{L}+(?:(\\.|_)\\p{L}+){0,2}$",
        }),
      ),
  ),
  IdentityStoreAttributePath: Schema.optionalKey(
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
          new globalThis.RegExp("^\\p{L}+(?:\\.\\p{L}+){0,2}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\p{L}+(?:\\.\\p{L}+){0,2}$",
        }),
      ),
  ),
  JwksRetrievalOption: Schema.optionalKey(JwksRetrievalOption),
}).annotate({ identifier: "OidcJwtUpdateConfiguration" });

export type TrustedTokenIssuerUpdateConfiguration = {
  readonly OidcJwtConfiguration: OidcJwtUpdateConfiguration;
};

export const TrustedTokenIssuerUpdateConfiguration = Schema.Union(
  [
    Schema.Struct({
      OidcJwtConfiguration: OidcJwtUpdateConfiguration,
    }).annotate({ title: "OidcJwtConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TrustedTokenIssuerUpdateConfiguration" });

export type AddRegionRequest = {
  readonly InstanceArn: string;
  readonly RegionName: string;
};

export const AddRegionRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  RegionName: Schema.String.check(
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
        new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
      }),
    ),
});

export type AddRegionResponse = { readonly Status?: RegionStatus };

export const AddRegionResponse = Schema.Struct({
  Status: Schema.optionalKey(RegionStatus),
});

export type ValidationException = {
  readonly Message?: string;
  readonly Reason?: ValidationExceptionReason;
};

export const ValidationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(ValidationExceptionReason),
});

export type ServiceQuotaExceededException = { readonly Message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AccessDeniedException = {
  readonly Message?: string;
  readonly Reason?: AccessDeniedExceptionReason;
};

export const AccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(AccessDeniedExceptionReason),
});

export type ConflictException = { readonly Message?: string };

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ThrottlingException = {
  readonly Message?: string;
  readonly Reason?: ThrottlingExceptionReason;
};

export const ThrottlingException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(ThrottlingExceptionReason),
});

export type InternalServerException = { readonly Message?: string };

export const InternalServerException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly CustomerManagedPolicyReference: CustomerManagedPolicyReference;
};

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
    PermissionSetArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
    CustomerManagedPolicyReference: CustomerManagedPolicyReference,
  });

export type ResourceNotFoundException = {
  readonly Message?: string;
  readonly Reason?: ResourceNotFoundExceptionReason;
};

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(ResourceNotFoundExceptionReason),
});

export type AttachManagedPolicyToPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly ManagedPolicyArn: string;
};

export const AttachManagedPolicyToPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  ManagedPolicyArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
      }),
    ),
});

export type CreateAccountAssignmentRequest = {
  readonly InstanceArn: string;
  readonly TargetId: string;
  readonly TargetType: TargetType;
  readonly PermissionSetArn: string;
  readonly PrincipalType: PrincipalType;
  readonly PrincipalId: string;
};

export const CreateAccountAssignmentRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  TargetId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  TargetType: TargetType,
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  PrincipalType: PrincipalType,
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type CreateAccountAssignmentResponse = {
  readonly AccountAssignmentCreationStatus?: AccountAssignmentOperationStatus;
};

export const CreateAccountAssignmentResponse = Schema.Struct({
  AccountAssignmentCreationStatus: Schema.optionalKey(
    AccountAssignmentOperationStatus,
  ),
});

export type CreateApplicationRequest = {
  readonly InstanceArn: string;
  readonly ApplicationProviderArn: string;
  readonly Name: string;
  readonly Description?: string;
  readonly PortalOptions?: PortalOptions;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Status?: ApplicationStatus;
  readonly ClientToken?: string;
};

export const CreateApplicationRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  ApplicationProviderArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
      }),
    ),
  Name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S\\s]*$",
      }),
    ),
  Description: Schema.optionalKey(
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
  PortalOptions: Schema.optionalKey(PortalOptions),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
  ),
  Status: Schema.optionalKey(ApplicationStatus),
  ClientToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[!-~]+$",
        }),
      ),
  ),
});

export type CreateApplicationResponse = {
  readonly ApplicationArn?: string;
  readonly InstanceArn?: string;
  readonly IdentityStoreArn?: string;
};

export const CreateApplicationResponse = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
        }),
      ),
  ),
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  IdentityStoreArn: Schema.optionalKey(Schema.String),
});

export type CreateApplicationAssignmentRequest = {
  readonly ApplicationArn: string;
  readonly PrincipalId: string;
  readonly PrincipalType: PrincipalType;
};

export const CreateApplicationAssignmentRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  PrincipalType: PrincipalType,
});

export type CreateInstanceRequest = {
  readonly Name?: string;
  readonly ClientToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateInstanceRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  ClientToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[!-~]+$",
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
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
  ),
});

export type CreateInstanceResponse = { readonly InstanceArn?: string };

export const CreateInstanceResponse = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
});

export type CreateInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: string;
  readonly InstanceAccessControlAttributeConfiguration: InstanceAccessControlAttributeConfiguration;
};

export const CreateInstanceAccessControlAttributeConfigurationRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
    InstanceAccessControlAttributeConfiguration:
      InstanceAccessControlAttributeConfiguration,
  });

export type CreatePermissionSetRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly InstanceArn: string;
  readonly SessionDuration?: string;
  readonly RelayState?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreatePermissionSetRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(700).annotate({
          expected: "a string with at most 700 code points",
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
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  SessionDuration: Schema.optionalKey(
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
            "^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
        }),
      ),
  ),
  RelayState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(240).annotate({
          expected: "a string with at most 240 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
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
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
  ),
});

export type CreatePermissionSetResponse = {
  readonly PermissionSet?: PermissionSet;
};

export const CreatePermissionSetResponse = Schema.Struct({
  PermissionSet: Schema.optionalKey(PermissionSet),
});

export type CreateTrustedTokenIssuerRequest = {
  readonly InstanceArn: string;
  readonly Name: string;
  readonly TrustedTokenIssuerType: TrustedTokenIssuerType;
  readonly TrustedTokenIssuerConfiguration: TrustedTokenIssuerConfiguration;
  readonly ClientToken?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTrustedTokenIssuerRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  Name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
  TrustedTokenIssuerType: TrustedTokenIssuerType,
  TrustedTokenIssuerConfiguration: TrustedTokenIssuerConfiguration,
  ClientToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[!-~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[!-~]+$",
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
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
  ),
});

export type CreateTrustedTokenIssuerResponse = {
  readonly TrustedTokenIssuerArn?: string;
};

export const CreateTrustedTokenIssuerResponse = Schema.Struct({
  TrustedTokenIssuerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
        }),
      ),
  ),
});

export type DeleteAccountAssignmentRequest = {
  readonly InstanceArn: string;
  readonly TargetId: string;
  readonly TargetType: TargetType;
  readonly PermissionSetArn: string;
  readonly PrincipalType: PrincipalType;
  readonly PrincipalId: string;
};

export const DeleteAccountAssignmentRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  TargetId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  TargetType: TargetType,
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  PrincipalType: PrincipalType,
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
});

export type DeleteAccountAssignmentResponse = {
  readonly AccountAssignmentDeletionStatus?: AccountAssignmentOperationStatus;
};

export const DeleteAccountAssignmentResponse = Schema.Struct({
  AccountAssignmentDeletionStatus: Schema.optionalKey(
    AccountAssignmentOperationStatus,
  ),
});

export type DeleteApplicationRequest = { readonly ApplicationArn: string };

export const DeleteApplicationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
});

export type DeleteApplicationAccessScopeRequest = {
  readonly ApplicationArn: string;
  readonly Scope: string;
};

export const DeleteApplicationAccessScopeRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  Scope: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
    }),
  ),
});

export type DeleteApplicationAssignmentRequest = {
  readonly ApplicationArn: string;
  readonly PrincipalId: string;
  readonly PrincipalType: PrincipalType;
};

export const DeleteApplicationAssignmentRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  PrincipalType: PrincipalType,
});

export type DeleteApplicationAuthenticationMethodRequest = {
  readonly ApplicationArn: string;
  readonly AuthenticationMethodType: AuthenticationMethodType;
};

export const DeleteApplicationAuthenticationMethodRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  AuthenticationMethodType: AuthenticationMethodType,
});

export type DeleteApplicationGrantRequest = {
  readonly ApplicationArn: string;
  readonly GrantType: GrantType;
};

export const DeleteApplicationGrantRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  GrantType: GrantType,
});

export type DeleteInlinePolicyFromPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
};

export const DeleteInlinePolicyFromPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
});

export type DeleteInstanceRequest = { readonly InstanceArn: string };

export const DeleteInstanceRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
});

export type DeleteInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: string;
};

export const DeleteInstanceAccessControlAttributeConfigurationRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  });

export type DeletePermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
};

export const DeletePermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
});

export type DeletePermissionsBoundaryFromPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
};

export const DeletePermissionsBoundaryFromPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
});

export type DeleteTrustedTokenIssuerRequest = {
  readonly TrustedTokenIssuerArn: string;
};

export const DeleteTrustedTokenIssuerRequest = Schema.Struct({
  TrustedTokenIssuerArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
});

export type DescribeAccountAssignmentCreationStatusRequest = {
  readonly InstanceArn: string;
  readonly AccountAssignmentCreationRequestId: string;
};

export const DescribeAccountAssignmentCreationStatusRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  AccountAssignmentCreationRequestId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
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
          "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
      }),
    ),
});

export type DescribeAccountAssignmentCreationStatusResponse = {
  readonly AccountAssignmentCreationStatus?: AccountAssignmentOperationStatus;
};

export const DescribeAccountAssignmentCreationStatusResponse = Schema.Struct({
  AccountAssignmentCreationStatus: Schema.optionalKey(
    AccountAssignmentOperationStatus,
  ),
});

export type DescribeAccountAssignmentDeletionStatusRequest = {
  readonly InstanceArn: string;
  readonly AccountAssignmentDeletionRequestId: string;
};

export const DescribeAccountAssignmentDeletionStatusRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  AccountAssignmentDeletionRequestId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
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
          "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
      }),
    ),
});

export type DescribeAccountAssignmentDeletionStatusResponse = {
  readonly AccountAssignmentDeletionStatus?: AccountAssignmentOperationStatus;
};

export const DescribeAccountAssignmentDeletionStatusResponse = Schema.Struct({
  AccountAssignmentDeletionStatus: Schema.optionalKey(
    AccountAssignmentOperationStatus,
  ),
});

export type DescribeApplicationRequest = { readonly ApplicationArn: string };

export const DescribeApplicationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
});

export type DescribeApplicationResponse = {
  readonly ApplicationArn?: string;
  readonly ApplicationProviderArn?: string;
  readonly Name?: string;
  readonly ApplicationAccount?: string;
  readonly InstanceArn?: string;
  readonly IdentityStoreArn?: string;
  readonly Status?: ApplicationStatus;
  readonly PortalOptions?: PortalOptions;
  readonly Description?: string;
  readonly CreatedDate?: number;
  readonly CreatedFrom?: string;
};

export const DescribeApplicationResponse = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
        }),
      ),
  ),
  ApplicationProviderArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S\\s]*$",
        }),
      ),
  ),
  ApplicationAccount: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  IdentityStoreArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(ApplicationStatus),
  PortalOptions: Schema.optionalKey(PortalOptions),
  Description: Schema.optionalKey(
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
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreatedFrom: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
        }),
      ),
  ),
});

export type DescribeApplicationAssignmentRequest = {
  readonly ApplicationArn: string;
  readonly PrincipalId: string;
  readonly PrincipalType: PrincipalType;
};

export const DescribeApplicationAssignmentRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  PrincipalType: PrincipalType,
});

export type DescribeApplicationAssignmentResponse = {
  readonly PrincipalType?: PrincipalType;
  readonly PrincipalId?: string;
  readonly ApplicationArn?: string;
};

export const DescribeApplicationAssignmentResponse = Schema.Struct({
  PrincipalType: Schema.optionalKey(PrincipalType),
  PrincipalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(47).annotate({
          expected: "a string with at most 47 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
        }),
      ),
  ),
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
        }),
      ),
  ),
});

export type DescribeApplicationProviderRequest = {
  readonly ApplicationProviderArn: string;
};

export const DescribeApplicationProviderRequest = Schema.Struct({
  ApplicationProviderArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
      }),
    ),
});

export type DescribeApplicationProviderResponse = {
  readonly ApplicationProviderArn: string;
  readonly FederationProtocol?: FederationProtocol;
  readonly DisplayData?: DisplayData;
  readonly ResourceServerConfig?: ResourceServerConfig;
};

export const DescribeApplicationProviderResponse = Schema.Struct({
  ApplicationProviderArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::aws:applicationProvider\\/[a-zA-Z0-9-/]+$",
      }),
    ),
  FederationProtocol: Schema.optionalKey(FederationProtocol),
  DisplayData: Schema.optionalKey(DisplayData),
  ResourceServerConfig: Schema.optionalKey(ResourceServerConfig),
});

export type DescribeInstanceRequest = { readonly InstanceArn: string };

export const DescribeInstanceRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
});

export type DescribeInstanceResponse = {
  readonly InstanceArn?: string;
  readonly IdentityStoreId?: string;
  readonly IdentityStoreArn?: string;
  readonly OwnerAccountId?: string;
  readonly Name?: string;
  readonly CreatedDate?: number;
  readonly Status?: InstanceStatus;
  readonly StatusReason?: string;
  readonly PrimaryRegion?: string;
  readonly Regions?: globalThis.ReadonlyArray<RegionMetadata>;
  readonly EncryptionConfigurationDetails?: EncryptionConfigurationDetails;
  readonly PermissionSetsEnabled?: boolean;
};

export const DescribeInstanceResponse = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  IdentityStoreId: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-]*$",
        }),
      ),
  ),
  IdentityStoreArn: Schema.optionalKey(
    Schema.String.check(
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
            "^arn:aws(-[a-z]{1,5}){0,3}:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:identitystore::\\d{12}:identitystore\\/(d-[0-9a-f]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
        }),
      ),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  CreatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(InstanceStatus),
  StatusReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*$",
      }),
    ),
  ),
  PrimaryRegion: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
        }),
      ),
  ),
  Regions: Schema.optionalKey(Schema.Array(RegionMetadata)),
  EncryptionConfigurationDetails: Schema.optionalKey(
    EncryptionConfigurationDetails,
  ),
  PermissionSetsEnabled: Schema.optionalKey(Schema.Boolean),
});

export type DescribeInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: string;
};

export const DescribeInstanceAccessControlAttributeConfigurationRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  });

export type DescribeInstanceAccessControlAttributeConfigurationResponse = {
  readonly Status?: InstanceAccessControlAttributeConfigurationStatus;
  readonly StatusReason?: string;
  readonly InstanceAccessControlAttributeConfiguration?: InstanceAccessControlAttributeConfiguration;
};

export const DescribeInstanceAccessControlAttributeConfigurationResponse =
  Schema.Struct({
    Status: Schema.optionalKey(
      InstanceAccessControlAttributeConfigurationStatus,
    ),
    StatusReason: Schema.optionalKey(Schema.String),
    InstanceAccessControlAttributeConfiguration: Schema.optionalKey(
      InstanceAccessControlAttributeConfiguration,
    ),
  });

export type DescribePermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
};

export const DescribePermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
});

export type DescribePermissionSetResponse = {
  readonly PermissionSet?: PermissionSet;
};

export const DescribePermissionSetResponse = Schema.Struct({
  PermissionSet: Schema.optionalKey(PermissionSet),
});

export type DescribePermissionSetProvisioningStatusRequest = {
  readonly InstanceArn: string;
  readonly ProvisionPermissionSetRequestId: string;
};

export const DescribePermissionSetProvisioningStatusRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  ProvisionPermissionSetRequestId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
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
          "^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b$",
      }),
    ),
});

export type DescribePermissionSetProvisioningStatusResponse = {
  readonly PermissionSetProvisioningStatus?: PermissionSetProvisioningStatus;
};

export const DescribePermissionSetProvisioningStatusResponse = Schema.Struct({
  PermissionSetProvisioningStatus: Schema.optionalKey(
    PermissionSetProvisioningStatus,
  ),
});

export type DescribeRegionRequest = {
  readonly InstanceArn: string;
  readonly RegionName: string;
};

export const DescribeRegionRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  RegionName: Schema.String.check(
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
        new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
      }),
    ),
});

export type DescribeRegionResponse = {
  readonly RegionName?: string;
  readonly Status?: RegionStatus;
  readonly AddedDate?: number;
  readonly IsPrimaryRegion?: boolean;
};

export const DescribeRegionResponse = Schema.Struct({
  RegionName: Schema.optionalKey(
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
          new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
        }),
      ),
  ),
  Status: Schema.optionalKey(RegionStatus),
  AddedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  IsPrimaryRegion: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DescribeTrustedTokenIssuerRequest = {
  readonly TrustedTokenIssuerArn: string;
};

export const DescribeTrustedTokenIssuerRequest = Schema.Struct({
  TrustedTokenIssuerArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
});

export type DescribeTrustedTokenIssuerResponse = {
  readonly TrustedTokenIssuerArn?: string;
  readonly Name?: string;
  readonly TrustedTokenIssuerType?: TrustedTokenIssuerType;
  readonly TrustedTokenIssuerConfiguration?: TrustedTokenIssuerConfiguration;
};

export const DescribeTrustedTokenIssuerResponse = Schema.Struct({
  TrustedTokenIssuerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  TrustedTokenIssuerType: Schema.optionalKey(TrustedTokenIssuerType),
  TrustedTokenIssuerConfiguration: Schema.optionalKey(
    TrustedTokenIssuerConfiguration,
  ),
});

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly CustomerManagedPolicyReference: CustomerManagedPolicyReference;
};

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
    PermissionSetArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
    CustomerManagedPolicyReference: CustomerManagedPolicyReference,
  });

export type DetachManagedPolicyFromPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly ManagedPolicyArn: string;
};

export const DetachManagedPolicyFromPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  ManagedPolicyArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:iam::aws:policy((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/([A-Za-z0-9\\.,\\+=@_-]+)$",
      }),
    ),
});

export type GetApplicationAccessScopeRequest = {
  readonly ApplicationArn: string;
  readonly Scope: string;
};

export const GetApplicationAccessScopeRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  Scope: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
    }),
  ),
});

export type GetApplicationAccessScopeResponse = {
  readonly Scope: string;
  readonly AuthorizedTargets?: globalThis.ReadonlyArray<string>;
};

export const GetApplicationAccessScopeResponse = Schema.Struct({
  Scope: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
    }),
  ),
  AuthorizedTargets: Schema.optionalKey(
    Schema.Array(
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
              "^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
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
      ),
  ),
});

export type GetApplicationAssignmentConfigurationRequest = {
  readonly ApplicationArn: string;
};

export const GetApplicationAssignmentConfigurationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
});

export type GetApplicationAssignmentConfigurationResponse = {
  readonly AssignmentRequired: boolean;
};

export const GetApplicationAssignmentConfigurationResponse = Schema.Struct({
  AssignmentRequired: Schema.Boolean.annotate({ default: true }),
});

export type GetApplicationAuthenticationMethodRequest = {
  readonly ApplicationArn: string;
  readonly AuthenticationMethodType: AuthenticationMethodType;
};

export const GetApplicationAuthenticationMethodRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  AuthenticationMethodType: AuthenticationMethodType,
});

export type GetApplicationAuthenticationMethodResponse = {
  readonly AuthenticationMethod?: AuthenticationMethod;
};

export const GetApplicationAuthenticationMethodResponse = Schema.Struct({
  AuthenticationMethod: Schema.optionalKey(AuthenticationMethod),
});

export type GetApplicationGrantRequest = {
  readonly ApplicationArn: string;
  readonly GrantType: GrantType;
};

export const GetApplicationGrantRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  GrantType: GrantType,
});

export type GetApplicationGrantResponse = { readonly Grant: Grant };

export const GetApplicationGrantResponse = Schema.Struct({ Grant: Grant });

export type GetApplicationSessionConfigurationRequest = {
  readonly ApplicationArn: string;
};

export const GetApplicationSessionConfigurationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
});

export type GetApplicationSessionConfigurationResponse = {
  readonly UserBackgroundSessionApplicationStatus?: UserBackgroundSessionApplicationStatus;
};

export const GetApplicationSessionConfigurationResponse = Schema.Struct({
  UserBackgroundSessionApplicationStatus: Schema.optionalKey(
    UserBackgroundSessionApplicationStatus,
  ),
});

export type GetInlinePolicyForPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
};

export const GetInlinePolicyForPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
});

export type GetInlinePolicyForPermissionSetResponse = {
  readonly InlinePolicy?: string;
};

export const GetInlinePolicyForPermissionSetResponse = Schema.Struct({
  InlinePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(32768).annotate({
          expected: "a string with at most 32768 code points",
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

export type GetPermissionsBoundaryForPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
};

export const GetPermissionsBoundaryForPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
});

export type GetPermissionsBoundaryForPermissionSetResponse = {
  readonly PermissionsBoundary?: PermissionsBoundary;
};

export const GetPermissionsBoundaryForPermissionSetResponse = Schema.Struct({
  PermissionsBoundary: Schema.optionalKey(PermissionsBoundary),
});

export type ListAccountAssignmentCreationStatusRequest = {
  readonly InstanceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filter?: OperationStatusFilter;
};

export const ListAccountAssignmentCreationStatusRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
  Filter: Schema.optionalKey(OperationStatusFilter),
});

export type ListAccountAssignmentCreationStatusResponse = {
  readonly AccountAssignmentsCreationStatus?: globalThis.ReadonlyArray<AccountAssignmentOperationStatusMetadata>;
  readonly NextToken?: string;
};

export const ListAccountAssignmentCreationStatusResponse = Schema.Struct({
  AccountAssignmentsCreationStatus: Schema.optionalKey(
    Schema.Array(AccountAssignmentOperationStatusMetadata),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListAccountAssignmentDeletionStatusRequest = {
  readonly InstanceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filter?: OperationStatusFilter;
};

export const ListAccountAssignmentDeletionStatusRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
  Filter: Schema.optionalKey(OperationStatusFilter),
});

export type ListAccountAssignmentDeletionStatusResponse = {
  readonly AccountAssignmentsDeletionStatus?: globalThis.ReadonlyArray<AccountAssignmentOperationStatusMetadata>;
  readonly NextToken?: string;
};

export const ListAccountAssignmentDeletionStatusResponse = Schema.Struct({
  AccountAssignmentsDeletionStatus: Schema.optionalKey(
    Schema.Array(AccountAssignmentOperationStatusMetadata),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListAccountAssignmentsRequest = {
  readonly InstanceArn: string;
  readonly AccountId: string;
  readonly PermissionSetArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListAccountAssignmentsRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListAccountAssignmentsResponse = {
  readonly AccountAssignments?: globalThis.ReadonlyArray<AccountAssignment>;
  readonly NextToken?: string;
};

export const ListAccountAssignmentsResponse = Schema.Struct({
  AccountAssignments: Schema.optionalKey(Schema.Array(AccountAssignment)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListAccountAssignmentsForPrincipalRequest = {
  readonly InstanceArn: string;
  readonly PrincipalId: string;
  readonly PrincipalType: PrincipalType;
  readonly Filter?: ListAccountAssignmentsFilter;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccountAssignmentsForPrincipalRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  PrincipalType: PrincipalType,
  Filter: Schema.optionalKey(ListAccountAssignmentsFilter),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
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
});

export type ListAccountAssignmentsForPrincipalResponse = {
  readonly AccountAssignments?: globalThis.ReadonlyArray<AccountAssignmentForPrincipal>;
  readonly NextToken?: string;
};

export const ListAccountAssignmentsForPrincipalResponse = Schema.Struct({
  AccountAssignments: Schema.optionalKey(
    Schema.Array(AccountAssignmentForPrincipal),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListAccountsForProvisionedPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly ProvisioningStatus?: ProvisioningStatus;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListAccountsForProvisionedPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  ProvisioningStatus: Schema.optionalKey(ProvisioningStatus),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListAccountsForProvisionedPermissionSetResponse = {
  readonly AccountIds?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListAccountsForProvisionedPermissionSetResponse = Schema.Struct({
  AccountIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAccessScopesRequest = {
  readonly ApplicationArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListApplicationAccessScopesRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 10, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAccessScopesResponse = {
  readonly Scopes: globalThis.ReadonlyArray<ScopeDetails>;
  readonly NextToken?: string;
};

export const ListApplicationAccessScopesResponse = Schema.Struct({
  Scopes: Schema.Array(ScopeDetails)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAssignmentsRequest = {
  readonly ApplicationArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListApplicationAssignmentsRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAssignmentsResponse = {
  readonly ApplicationAssignments?: globalThis.ReadonlyArray<ApplicationAssignment>;
  readonly NextToken?: string;
};

export const ListApplicationAssignmentsResponse = Schema.Struct({
  ApplicationAssignments: Schema.optionalKey(
    Schema.Array(ApplicationAssignment),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAssignmentsForPrincipalRequest = {
  readonly InstanceArn: string;
  readonly PrincipalId: string;
  readonly PrincipalType: PrincipalType;
  readonly Filter?: ListApplicationAssignmentsFilter;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListApplicationAssignmentsForPrincipalRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PrincipalId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(47).annotate({
        expected: "a string with at most 47 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      }),
    ),
  PrincipalType: PrincipalType,
  Filter: Schema.optionalKey(ListApplicationAssignmentsFilter),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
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
});

export type ListApplicationAssignmentsForPrincipalResponse = {
  readonly ApplicationAssignments?: globalThis.ReadonlyArray<ApplicationAssignmentForPrincipal>;
  readonly NextToken?: string;
};

export const ListApplicationAssignmentsForPrincipalResponse = Schema.Struct({
  ApplicationAssignments: Schema.optionalKey(
    Schema.Array(ApplicationAssignmentForPrincipal),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAuthenticationMethodsRequest = {
  readonly ApplicationArn: string;
  readonly NextToken?: string;
};

export const ListApplicationAuthenticationMethodsRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationAuthenticationMethodsResponse = {
  readonly AuthenticationMethods?: globalThis.ReadonlyArray<AuthenticationMethodItem>;
  readonly NextToken?: string;
};

export const ListApplicationAuthenticationMethodsResponse = Schema.Struct({
  AuthenticationMethods: Schema.optionalKey(
    Schema.Array(AuthenticationMethodItem),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationGrantsRequest = {
  readonly ApplicationArn: string;
  readonly NextToken?: string;
};

export const ListApplicationGrantsRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationGrantsResponse = {
  readonly Grants: globalThis.ReadonlyArray<GrantItem>;
  readonly NextToken?: string;
};

export const ListApplicationGrantsResponse = Schema.Struct({
  Grants: Schema.Array(GrantItem),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationProvidersRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListApplicationProvidersRequest = Schema.Struct({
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationProvidersResponse = {
  readonly ApplicationProviders?: globalThis.ReadonlyArray<ApplicationProvider>;
  readonly NextToken?: string;
};

export const ListApplicationProvidersResponse = Schema.Struct({
  ApplicationProviders: Schema.optionalKey(Schema.Array(ApplicationProvider)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListApplicationsRequest = {
  readonly InstanceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filter?: ListApplicationsFilter;
};

export const ListApplicationsRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
  Filter: Schema.optionalKey(ListApplicationsFilter),
});

export type ListApplicationsResponse = {
  readonly Applications?: globalThis.ReadonlyArray<Application>;
  readonly NextToken?: string;
};

export const ListApplicationsResponse = Schema.Struct({
  Applications: Schema.optionalKey(
    Schema.Array(Application)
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListCustomerManagedPolicyReferencesInPermissionSetRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
    PermissionSetArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
        }),
      ),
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
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
          }),
        ),
    ),
  });

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = {
  readonly CustomerManagedPolicyReferences?: globalThis.ReadonlyArray<CustomerManagedPolicyReference>;
  readonly NextToken?: string;
};

export const ListCustomerManagedPolicyReferencesInPermissionSetResponse =
  Schema.Struct({
    CustomerManagedPolicyReferences: Schema.optionalKey(
      Schema.Array(CustomerManagedPolicyReference),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
          }),
        ),
    ),
  });

export type ListInstancesRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly RegionScope?: RegionScope;
};

export const ListInstancesRequest = Schema.Struct({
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
  RegionScope: Schema.optionalKey(RegionScope),
});

export type ListInstancesResponse = {
  readonly Instances?: globalThis.ReadonlyArray<InstanceMetadata>;
  readonly NextToken?: string;
};

export const ListInstancesResponse = Schema.Struct({
  Instances: Schema.optionalKey(
    Schema.Array(InstanceMetadata)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListManagedPoliciesInPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListManagedPoliciesInPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListManagedPoliciesInPermissionSetResponse = {
  readonly AttachedManagedPolicies?: globalThis.ReadonlyArray<AttachedManagedPolicy>;
  readonly NextToken?: string;
};

export const ListManagedPoliciesInPermissionSetResponse = Schema.Struct({
  AttachedManagedPolicies: Schema.optionalKey(
    Schema.Array(AttachedManagedPolicy),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListPermissionSetProvisioningStatusRequest = {
  readonly InstanceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filter?: OperationStatusFilter;
};

export const ListPermissionSetProvisioningStatusRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
  Filter: Schema.optionalKey(OperationStatusFilter),
});

export type ListPermissionSetProvisioningStatusResponse = {
  readonly PermissionSetsProvisioningStatus?: globalThis.ReadonlyArray<PermissionSetProvisioningStatusMetadata>;
  readonly NextToken?: string;
};

export const ListPermissionSetProvisioningStatusResponse = Schema.Struct({
  PermissionSetsProvisioningStatus: Schema.optionalKey(
    Schema.Array(PermissionSetProvisioningStatusMetadata),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListPermissionSetsRequest = {
  readonly InstanceArn: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListPermissionSetsRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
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
});

export type ListPermissionSetsResponse = {
  readonly PermissionSets?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListPermissionSetsResponse = Schema.Struct({
  PermissionSets: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListPermissionSetsProvisionedToAccountRequest = {
  readonly InstanceArn: string;
  readonly AccountId: string;
  readonly ProvisioningStatus?: ProvisioningStatus;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListPermissionSetsProvisionedToAccountRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ProvisioningStatus: Schema.optionalKey(ProvisioningStatus),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListPermissionSetsProvisionedToAccountResponse = {
  readonly NextToken?: string;
  readonly PermissionSets?: globalThis.ReadonlyArray<string>;
};

export const ListPermissionSetsProvisionedToAccountResponse = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
  PermissionSets: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          }),
        ),
    ),
  ),
});

export type ListRegionsRequest = {
  readonly InstanceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListRegionsRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListRegionsResponse = {
  readonly Regions?: globalThis.ReadonlyArray<RegionMetadata>;
  readonly NextToken?: string;
};

export const ListRegionsResponse = Schema.Struct({
  Regions: Schema.optionalKey(Schema.Array(RegionMetadata)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = {
  readonly InstanceArn?: string;
  readonly ResourceArn: string;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(75).annotate({
          expected: "a value with a length of at most 75",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListTrustedTokenIssuersRequest = {
  readonly InstanceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTrustedTokenIssuersRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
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
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ListTrustedTokenIssuersResponse = {
  readonly TrustedTokenIssuers?: globalThis.ReadonlyArray<TrustedTokenIssuerMetadata>;
  readonly NextToken?: string;
};

export const ListTrustedTokenIssuersResponse = Schema.Struct({
  TrustedTokenIssuers: Schema.optionalKey(
    Schema.Array(TrustedTokenIssuerMetadata),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[-a-zA-Z0-9+=/_]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[-a-zA-Z0-9+=/_]*$",
        }),
      ),
  ),
});

export type ProvisionPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly TargetId?: string;
  readonly TargetType: ProvisionTargetType;
};

export const ProvisionPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  TargetType: ProvisionTargetType,
});

export type ProvisionPermissionSetResponse = {
  readonly PermissionSetProvisioningStatus?: PermissionSetProvisioningStatus;
};

export const ProvisionPermissionSetResponse = Schema.Struct({
  PermissionSetProvisioningStatus: Schema.optionalKey(
    PermissionSetProvisioningStatus,
  ),
});

export type PutApplicationAccessScopeRequest = {
  readonly Scope: string;
  readonly AuthorizedTargets?: globalThis.ReadonlyArray<string>;
  readonly ApplicationArn: string;
};

export const PutApplicationAccessScopeRequest = Schema.Struct({
  Scope: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^([A-Za-z0-9_]{1,50})(:[A-Za-z0-9_]{1,50}){0,1}(:[A-Za-z0-9_]{1,50}){0,1}$",
    }),
  ),
  AuthorizedTargets: Schema.optionalKey(
    Schema.Array(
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
              "^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}|:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})$",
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
      ),
  ),
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
});

export type PutApplicationAssignmentConfigurationRequest = {
  readonly ApplicationArn: string;
  readonly AssignmentRequired: boolean;
};

export const PutApplicationAssignmentConfigurationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  AssignmentRequired: Schema.Boolean.annotate({ default: true }),
});

export type PutApplicationAuthenticationMethodRequest = {
  readonly ApplicationArn: string;
  readonly AuthenticationMethodType: AuthenticationMethodType;
  readonly AuthenticationMethod: AuthenticationMethod;
};

export const PutApplicationAuthenticationMethodRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  AuthenticationMethodType: AuthenticationMethodType,
  AuthenticationMethod: AuthenticationMethod,
});

export type PutApplicationGrantRequest = {
  readonly ApplicationArn: string;
  readonly GrantType: GrantType;
  readonly Grant: Grant;
};

export const PutApplicationGrantRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  GrantType: GrantType,
  Grant: Grant,
});

export type PutApplicationSessionConfigurationRequest = {
  readonly ApplicationArn: string;
  readonly UserBackgroundSessionApplicationStatus?: UserBackgroundSessionApplicationStatus;
};

export const PutApplicationSessionConfigurationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  UserBackgroundSessionApplicationStatus: Schema.optionalKey(
    UserBackgroundSessionApplicationStatus,
  ),
});

export type PutInlinePolicyToPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly InlinePolicy: string;
};

export const PutInlinePolicyToPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  InlinePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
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

export type PutPermissionsBoundaryToPermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly PermissionsBoundary: PermissionsBoundary;
};

export const PutPermissionsBoundaryToPermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  PermissionsBoundary: PermissionsBoundary,
});

export type RemoveRegionRequest = {
  readonly InstanceArn: string;
  readonly RegionName: string;
};

export const RemoveRegionRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  RegionName: Schema.String.check(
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
        new globalThis.RegExp("^([a-z]+-){2,3}\\d$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-z]+-){2,3}\\d$",
      }),
    ),
});

export type RemoveRegionResponse = { readonly Status?: RegionStatus };

export const RemoveRegionResponse = Schema.Struct({
  Status: Schema.optionalKey(RegionStatus),
});

export type TagResourceRequest = {
  readonly InstanceArn?: string;
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
      }),
    ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(75).annotate({
        expected: "a value with a length of at most 75",
      }),
    ),
});

export type UntagResourceRequest = {
  readonly InstanceArn?: string;
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  InstanceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
  ),
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::((:instance\\/(sso)?ins-[a-zA-Z0-9-.]{16})|(:permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16})|(\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16})|(\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))$",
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
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(75).annotate({
        expected: "a value with a length of at most 75",
      }),
    ),
});

export type UpdateApplicationRequest = {
  readonly ApplicationArn: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly Status?: ApplicationStatus;
  readonly PortalOptions?: UpdateApplicationPortalOptions;
};

export const UpdateApplicationRequest = Schema.Struct({
  ApplicationArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      }),
    ),
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S\\s]*$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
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
  Status: Schema.optionalKey(ApplicationStatus),
  PortalOptions: Schema.optionalKey(UpdateApplicationPortalOptions),
});

export type UpdateInstanceRequest = {
  readonly Name?: string;
  readonly InstanceArn: string;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly PermissionSetsEnabled?: boolean;
};

export const UpdateInstanceRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  PermissionSetsEnabled: Schema.optionalKey(Schema.Boolean),
});

export type UpdateInstanceAccessControlAttributeConfigurationRequest = {
  readonly InstanceArn: string;
  readonly InstanceAccessControlAttributeConfiguration: InstanceAccessControlAttributeConfiguration;
};

export const UpdateInstanceAccessControlAttributeConfigurationRequest =
  Schema.Struct({
    InstanceArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
        }),
      ),
    InstanceAccessControlAttributeConfiguration:
      InstanceAccessControlAttributeConfiguration,
  });

export type UpdatePermissionSetRequest = {
  readonly InstanceArn: string;
  readonly PermissionSetArn: string;
  readonly Description?: string;
  readonly SessionDuration?: string;
  readonly RelayState?: string;
};

export const UpdatePermissionSetRequest = Schema.Struct({
  InstanceArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      }),
    ),
  PermissionSetArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(700).annotate({
          expected: "a string with at most 700 code points",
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
  SessionDuration: Schema.optionalKey(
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
            "^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
        }),
      ),
  ),
  RelayState: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(240).annotate({
          expected: "a string with at most 240 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_'\"|!:,.;*+\\[\\] \\(\\)\\{\\}]+$",
        }),
      ),
  ),
});

export type UpdateTrustedTokenIssuerRequest = {
  readonly TrustedTokenIssuerArn: string;
  readonly Name?: string;
  readonly TrustedTokenIssuerConfiguration?: TrustedTokenIssuerUpdateConfiguration;
};

export const UpdateTrustedTokenIssuerRequest = Schema.Struct({
  TrustedTokenIssuerArn: Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1224).annotate({
        expected: "a string with at most 1224 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws(-[a-z]{1,5}){0,3}:sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      }),
    ),
  Name: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  TrustedTokenIssuerConfiguration: Schema.optionalKey(
    TrustedTokenIssuerUpdateConfiguration,
  ),
});
