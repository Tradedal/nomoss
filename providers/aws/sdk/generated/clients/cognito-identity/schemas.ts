// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type IdentityProviders = { readonly [x: string]: string };

export const IdentityProviders = Schema.Record(
  Schema.String,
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
      Schema.isPattern(new globalThis.RegExp("^[\\w.;_/-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w.;_/-]+$",
      }),
    ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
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
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "IdentityProviders",
    }),
  );

export type CognitoIdentityProvider = {
  readonly ProviderName?: string;
  readonly ClientId?: string;
  readonly ServerSideTokenCheck?: boolean;
};

export const CognitoIdentityProvider = Schema.Struct({
  ProviderName: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w._:/-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w._:/-]+$",
        }),
      ),
  ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w_]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w_]+$",
        }),
      ),
  ),
  ServerSideTokenCheck: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CognitoIdentityProvider" });

export type IdentityPoolTagsType = { readonly [x: string]: string };

export const IdentityPoolTagsType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "IdentityPoolTagsType",
  }),
);

export type ErrorCode = "AccessDenied" | "InternalServerError";

export const ErrorCode = Schema.Literals([
  "AccessDenied",
  "InternalServerError",
]).annotate({ identifier: "ErrorCode" });

export type UnprocessedIdentityId = {
  readonly IdentityId?: string;
  readonly ErrorCode?: ErrorCode;
};

export const UnprocessedIdentityId = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  ErrorCode: Schema.optionalKey(ErrorCode),
}).annotate({ identifier: "UnprocessedIdentityId" });

export type LoginsMap = { readonly [x: string]: string };

export const LoginsMap = Schema.Record(
  Schema.String,
  Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(50000).annotate({
        expected: "a string with at most 50000 code points",
      }),
    ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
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
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "LoginsMap",
    }),
  );

export type Credentials = {
  readonly AccessKeyId?: string;
  readonly SecretKey?: string;
  readonly SessionToken?: string;
  readonly Expiration?: number;
};

export const Credentials = Schema.Struct({
  AccessKeyId: Schema.optionalKey(Schema.String),
  SecretKey: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  SessionToken: Schema.optionalKey(Schema.String),
  Expiration: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Credentials" });

export type RolesMap = { readonly [x: string]: string };

export const RolesMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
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
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(un)?authenticated$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(un)?authenticated$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RolesMap",
    }),
  );

export type RoleMappingType = "Token" | "Rules";

export const RoleMappingType = Schema.Literals(["Token", "Rules"]).annotate({
  identifier: "RoleMappingType",
});

export type AmbiguousRoleResolutionType = "AuthenticatedRole" | "Deny";

export const AmbiguousRoleResolutionType = Schema.Literals([
  "AuthenticatedRole",
  "Deny",
]).annotate({ identifier: "AmbiguousRoleResolutionType" });

export type MappingRuleMatchType =
  | "Equals"
  | "Contains"
  | "StartsWith"
  | "NotEqual";

export const MappingRuleMatchType = Schema.Literals([
  "Equals",
  "Contains",
  "StartsWith",
  "NotEqual",
]).annotate({ identifier: "MappingRuleMatchType" });

export type MappingRule = {
  readonly Claim: string;
  readonly MatchType: MappingRuleMatchType;
  readonly Value: string;
  readonly RoleARN: string;
};

export const MappingRule = Schema.Struct({
  Claim: Schema.String.check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  MatchType: MappingRuleMatchType,
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  RoleARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
}).annotate({ identifier: "MappingRule" });

export type RulesConfigurationType = {
  readonly Rules: globalThis.ReadonlyArray<MappingRule>;
};

export const RulesConfigurationType = Schema.Struct({
  Rules: Schema.Array(MappingRule)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(400).annotate({
        expected: "a value with a length of at most 400",
      }),
    ),
}).annotate({ identifier: "RulesConfigurationType" });

export type RoleMapping = {
  readonly Type: RoleMappingType;
  readonly AmbiguousRoleResolution?: AmbiguousRoleResolutionType;
  readonly RulesConfiguration?: RulesConfigurationType;
};

export const RoleMapping = Schema.Struct({
  Type: RoleMappingType,
  AmbiguousRoleResolution: Schema.optionalKey(AmbiguousRoleResolutionType),
  RulesConfiguration: Schema.optionalKey(RulesConfigurationType),
}).annotate({ identifier: "RoleMapping" });

export type RoleMappingMap = { readonly [x: string]: RoleMapping };

export const RoleMappingMap = Schema.Record(Schema.String, RoleMapping)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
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
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RoleMappingMap",
    }),
  );

export type PrincipalTags = { readonly [x: string]: string };

export const PrincipalTags = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "PrincipalTags",
    }),
  );

export type IdentityDescription = {
  readonly IdentityId?: string;
  readonly Logins?: globalThis.ReadonlyArray<string>;
  readonly CreationDate?: number;
  readonly LastModifiedDate?: number;
};

export const IdentityDescription = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Logins: Schema.optionalKey(
    Schema.Array(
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
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "IdentityDescription" });

export type IdentityPoolShortDescription = {
  readonly IdentityPoolId?: string;
  readonly IdentityPoolName?: string;
};

export const IdentityPoolShortDescription = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  IdentityPoolName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\s+=,.@-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "IdentityPoolShortDescription" });

export type CreateIdentityPoolInput = {
  readonly IdentityPoolName: string;
  readonly AllowUnauthenticatedIdentities: boolean;
  readonly AllowClassicFlow?: boolean;
  readonly SupportedLoginProviders?: IdentityProviders;
  readonly DeveloperProviderName?: string;
  readonly OpenIdConnectProviderARNs?: globalThis.ReadonlyArray<string>;
  readonly CognitoIdentityProviders?: globalThis.ReadonlyArray<CognitoIdentityProvider>;
  readonly SamlProviderARNs?: globalThis.ReadonlyArray<string>;
  readonly IdentityPoolTags?: IdentityPoolTagsType;
};

export const CreateIdentityPoolInput = Schema.Struct({
  IdentityPoolName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
        new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w\\s+=,.@-]+$",
      }),
    ),
  AllowUnauthenticatedIdentities: Schema.Boolean.annotate({ default: false }),
  AllowClassicFlow: Schema.optionalKey(Schema.Boolean),
  SupportedLoginProviders: Schema.optionalKey(IdentityProviders),
  DeveloperProviderName: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w._-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w._-]+$",
        }),
      ),
  ),
  OpenIdConnectProviderARNs: Schema.optionalKey(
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
  CognitoIdentityProviders: Schema.optionalKey(
    Schema.Array(CognitoIdentityProvider),
  ),
  SamlProviderARNs: Schema.optionalKey(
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
  IdentityPoolTags: Schema.optionalKey(IdentityPoolTagsType),
});

export type IdentityPool = {
  readonly IdentityPoolId: string;
  readonly IdentityPoolName: string;
  readonly AllowUnauthenticatedIdentities: boolean;
  readonly AllowClassicFlow?: boolean;
  readonly SupportedLoginProviders?: IdentityProviders;
  readonly DeveloperProviderName?: string;
  readonly OpenIdConnectProviderARNs?: globalThis.ReadonlyArray<string>;
  readonly CognitoIdentityProviders?: globalThis.ReadonlyArray<CognitoIdentityProvider>;
  readonly SamlProviderARNs?: globalThis.ReadonlyArray<string>;
  readonly IdentityPoolTags?: IdentityPoolTagsType;
};

export const IdentityPool = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  IdentityPoolName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
        new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w\\s+=,.@-]+$",
      }),
    ),
  AllowUnauthenticatedIdentities: Schema.Boolean.annotate({ default: false }),
  AllowClassicFlow: Schema.optionalKey(Schema.Boolean),
  SupportedLoginProviders: Schema.optionalKey(IdentityProviders),
  DeveloperProviderName: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w._-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w._-]+$",
        }),
      ),
  ),
  OpenIdConnectProviderARNs: Schema.optionalKey(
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
  CognitoIdentityProviders: Schema.optionalKey(
    Schema.Array(CognitoIdentityProvider),
  ),
  SamlProviderARNs: Schema.optionalKey(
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
  IdentityPoolTags: Schema.optionalKey(IdentityPoolTagsType),
});

export type InvalidParameterException = { readonly message?: string };

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NotAuthorizedException = { readonly message?: string };

export const NotAuthorizedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceConflictException = { readonly message?: string };

export const ResourceConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyRequestsException = { readonly message?: string };

export const TooManyRequestsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InternalErrorException = { readonly message?: string };

export const InternalErrorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteIdentitiesInput = {
  readonly IdentityIdsToDelete: globalThis.ReadonlyArray<string>;
};

export const DeleteIdentitiesInput = Schema.Struct({
  IdentityIdsToDelete: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(60).annotate({
        expected: "a value with a length of at most 60",
      }),
    ),
});

export type DeleteIdentitiesResponse = {
  readonly UnprocessedIdentityIds?: globalThis.ReadonlyArray<UnprocessedIdentityId>;
};

export const DeleteIdentitiesResponse = Schema.Struct({
  UnprocessedIdentityIds: Schema.optionalKey(
    Schema.Array(UnprocessedIdentityId)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
  ),
});

export type DeleteIdentityPoolInput = { readonly IdentityPoolId: string };

export const DeleteIdentityPoolInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeIdentityInput = { readonly IdentityId: string };

export const DescribeIdentityInput = Schema.Struct({
  IdentityId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
});

export type IdentityDescription1 = {
  readonly IdentityId?: string;
  readonly Logins?: globalThis.ReadonlyArray<string>;
  readonly CreationDate?: number;
  readonly LastModifiedDate?: number;
};

export const IdentityDescription1 = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Logins: Schema.optionalKey(
    Schema.Array(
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
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeIdentityPoolInput = { readonly IdentityPoolId: string };

export const DescribeIdentityPoolInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
});

export type GetCredentialsForIdentityInput = {
  readonly IdentityId: string;
  readonly Logins?: LoginsMap;
  readonly CustomRoleArn?: string;
};

export const GetCredentialsForIdentityInput = Schema.Struct({
  IdentityId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  Logins: Schema.optionalKey(LoginsMap),
  CustomRoleArn: Schema.optionalKey(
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

export type GetCredentialsForIdentityResponse = {
  readonly IdentityId?: string;
  readonly Credentials?: Credentials;
};

export const GetCredentialsForIdentityResponse = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Credentials: Schema.optionalKey(Credentials),
});

export type ExternalServiceException = { readonly message?: string };

export const ExternalServiceException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidIdentityPoolConfigurationException = {
  readonly message?: string;
};

export const InvalidIdentityPoolConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetIdInput = {
  readonly AccountId?: string;
  readonly IdentityPoolId: string;
  readonly Logins?: LoginsMap;
};

export const GetIdInput = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(15).annotate({
          expected: "a string with at most 15 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d+$",
        }),
      ),
  ),
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  Logins: Schema.optionalKey(LoginsMap),
});

export type GetIdResponse = { readonly IdentityId?: string };

export const GetIdResponse = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
});

export type GetIdentityPoolRolesInput = { readonly IdentityPoolId: string };

export const GetIdentityPoolRolesInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
});

export type GetIdentityPoolRolesResponse = {
  readonly IdentityPoolId?: string;
  readonly Roles?: RolesMap;
  readonly RoleMappings?: RoleMappingMap;
};

export const GetIdentityPoolRolesResponse = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Roles: Schema.optionalKey(RolesMap),
  RoleMappings: Schema.optionalKey(RoleMappingMap),
});

export type GetOpenIdTokenInput = {
  readonly IdentityId: string;
  readonly Logins?: LoginsMap;
};

export const GetOpenIdTokenInput = Schema.Struct({
  IdentityId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  Logins: Schema.optionalKey(LoginsMap),
});

export type GetOpenIdTokenResponse = {
  readonly IdentityId?: string;
  readonly Token?: string;
};

export const GetOpenIdTokenResponse = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Token: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
});

export type GetOpenIdTokenForDeveloperIdentityInput = {
  readonly IdentityPoolId: string;
  readonly IdentityId?: string;
  readonly Logins: LoginsMap;
  readonly PrincipalTags?: PrincipalTags;
  readonly TokenDuration?: number;
};

export const GetOpenIdTokenForDeveloperIdentityInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Logins: LoginsMap,
  PrincipalTags: Schema.optionalKey(PrincipalTags),
  TokenDuration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
});

export type GetOpenIdTokenForDeveloperIdentityResponse = {
  readonly IdentityId?: string;
  readonly Token?: string;
};

export const GetOpenIdTokenForDeveloperIdentityResponse = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Token: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
});

export type DeveloperUserAlreadyRegisteredException = {
  readonly message?: string;
};

export const DeveloperUserAlreadyRegisteredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetPrincipalTagAttributeMapInput = {
  readonly IdentityPoolId: string;
  readonly IdentityProviderName: string;
};

export const GetPrincipalTagAttributeMapInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  IdentityProviderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type GetPrincipalTagAttributeMapResponse = {
  readonly IdentityPoolId?: string;
  readonly IdentityProviderName?: string;
  readonly UseDefaults?: boolean;
  readonly PrincipalTags?: PrincipalTags;
};

export const GetPrincipalTagAttributeMapResponse = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  IdentityProviderName: Schema.optionalKey(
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
  UseDefaults: Schema.optionalKey(Schema.Boolean),
  PrincipalTags: Schema.optionalKey(PrincipalTags),
});

export type ListIdentitiesInput = {
  readonly IdentityPoolId: string;
  readonly MaxResults: number;
  readonly NextToken?: string;
  readonly HideDisabled?: boolean;
};

export const ListIdentitiesInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  MaxResults: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
  HideDisabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ListIdentitiesResponse = {
  readonly IdentityPoolId?: string;
  readonly Identities?: globalThis.ReadonlyArray<IdentityDescription>;
  readonly NextToken?: string;
};

export const ListIdentitiesResponse = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  Identities: Schema.optionalKey(Schema.Array(IdentityDescription)),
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListIdentityPoolsInput = {
  readonly MaxResults: number;
  readonly NextToken?: string;
};

export const ListIdentityPoolsInput = Schema.Struct({
  MaxResults: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListIdentityPoolsResponse = {
  readonly IdentityPools?: globalThis.ReadonlyArray<IdentityPoolShortDescription>;
  readonly NextToken?: string;
};

export const ListIdentityPoolsResponse = Schema.Struct({
  IdentityPools: Schema.optionalKey(Schema.Array(IdentityPoolShortDescription)),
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListTagsForResourceInput = { readonly ResourceArn: string };

export const ListTagsForResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: IdentityPoolTagsType;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(IdentityPoolTagsType),
});

export type LookupDeveloperIdentityInput = {
  readonly IdentityPoolId: string;
  readonly IdentityId?: string;
  readonly DeveloperUserIdentifier?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const LookupDeveloperIdentityInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  DeveloperUserIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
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
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type LookupDeveloperIdentityResponse = {
  readonly IdentityId?: string;
  readonly DeveloperUserIdentifierList?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const LookupDeveloperIdentityResponse = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  DeveloperUserIdentifierList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type MergeDeveloperIdentitiesInput = {
  readonly SourceUserIdentifier: string;
  readonly DestinationUserIdentifier: string;
  readonly DeveloperProviderName: string;
  readonly IdentityPoolId: string;
};

export const MergeDeveloperIdentitiesInput = Schema.Struct({
  SourceUserIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  DestinationUserIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  DeveloperProviderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
});

export type MergeDeveloperIdentitiesResponse = { readonly IdentityId?: string };

export const MergeDeveloperIdentitiesResponse = Schema.Struct({
  IdentityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
});

export type SetIdentityPoolRolesInput = {
  readonly IdentityPoolId: string;
  readonly Roles: RolesMap;
  readonly RoleMappings?: RoleMappingMap;
};

export const SetIdentityPoolRolesInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  Roles: RolesMap,
  RoleMappings: Schema.optionalKey(RoleMappingMap),
});

export type ConcurrentModificationException = { readonly message?: string };

export const ConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SetPrincipalTagAttributeMapInput = {
  readonly IdentityPoolId: string;
  readonly IdentityProviderName: string;
  readonly UseDefaults?: boolean;
  readonly PrincipalTags?: PrincipalTags;
};

export const SetPrincipalTagAttributeMapInput = Schema.Struct({
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  IdentityProviderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  UseDefaults: Schema.optionalKey(Schema.Boolean),
  PrincipalTags: Schema.optionalKey(PrincipalTags),
});

export type SetPrincipalTagAttributeMapResponse = {
  readonly IdentityPoolId?: string;
  readonly IdentityProviderName?: string;
  readonly UseDefaults?: boolean;
  readonly PrincipalTags?: PrincipalTags;
};

export const SetPrincipalTagAttributeMapResponse = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(55).annotate({
          expected: "a string with at most 55 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
        }),
      ),
  ),
  IdentityProviderName: Schema.optionalKey(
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
  UseDefaults: Schema.optionalKey(Schema.Boolean),
  PrincipalTags: Schema.optionalKey(PrincipalTags),
});

export type TagResourceInput = {
  readonly ResourceArn: string;
  readonly Tags: IdentityPoolTagsType;
};

export const TagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  Tags: IdentityPoolTagsType,
});

export type UnlinkDeveloperIdentityInput = {
  readonly IdentityId: string;
  readonly IdentityPoolId: string;
  readonly DeveloperProviderName: string;
  readonly DeveloperUserIdentifier: string;
};

export const UnlinkDeveloperIdentityInput = Schema.Struct({
  IdentityId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  IdentityPoolId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  DeveloperProviderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
  DeveloperUserIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type UnlinkIdentityInput = {
  readonly IdentityId: string;
  readonly Logins: LoginsMap;
  readonly LoginsToRemove: globalThis.ReadonlyArray<string>;
};

export const UnlinkIdentityInput = Schema.Struct({
  IdentityId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(55).annotate({
        expected: "a string with at most 55 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+:[0-9a-f-]+$",
      }),
    ),
  Logins: LoginsMap,
  LoginsToRemove: Schema.Array(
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
});

export type UntagResourceInput = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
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
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});
