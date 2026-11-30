// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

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

export const cognitoIdentityService: AwsServiceDefinition = {
  service: "com.amazonaws.cognitoidentity#AWSCognitoIdentityService",
  version: "2014-06-30",
  protocol: "awsJson1_1",
  signingName: "cognito-identity",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-identity.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cognito-identity-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://cognito-identity.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cognito-identity.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: [
          "af-south-1",
          "ap-east-1",
          "ap-east-2",
          "ap-northeast-1",
          "ap-northeast-2",
          "ap-northeast-3",
          "ap-south-1",
          "ap-south-2",
          "ap-southeast-1",
          "ap-southeast-2",
          "ap-southeast-3",
          "ap-southeast-4",
          "ap-southeast-5",
          "ap-southeast-6",
          "ap-southeast-7",
          "ca-central-1",
          "ca-west-1",
          "eu-central-1",
          "eu-central-2",
          "eu-north-1",
          "eu-south-1",
          "eu-south-2",
          "eu-west-1",
          "eu-west-2",
          "eu-west-3",
          "il-central-1",
          "me-central-1",
          "me-south-1",
          "mx-central-1",
          "sa-east-1",
          "aws-global",
          "aws-us-gov",
        ],
        url: "https://cognito-identity-fips.{region}.api.aws",
      },
      {
        locations: ["us-east-1", "us-east-2", "us-west-1", "us-west-2"],
        url: "https://cognito-identity-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cognito-identity-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cognito-identity-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cognito-identity-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cognito-identity-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cognito-identity-fips.{region}.api.amazonwebservices.eu",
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
};

const cognitoIdentityErrors = {
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  NotAuthorizedException: {
    name: "NotAuthorizedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: NotAuthorizedException,
  },
  ResourceConflictException: {
    name: "ResourceConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceConflictException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
  InternalErrorException: {
    name: "InternalErrorException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalErrorException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ExternalServiceException: {
    name: "ExternalServiceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExternalServiceException,
  },
  InvalidIdentityPoolConfigurationException: {
    name: "InvalidIdentityPoolConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIdentityPoolConfigurationException,
  },
  DeveloperUserAlreadyRegisteredException: {
    name: "DeveloperUserAlreadyRegisteredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeveloperUserAlreadyRegisteredException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentModificationException,
  },
};

const createIdentityPoolOperation = {
  name: "CreateIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.CreateIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateIdentityPoolInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateIdentityPoolInput,
  output: IdentityPool,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.LimitExceededException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const deleteIdentitiesOperation = {
  name: "DeleteIdentities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DeleteIdentities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIdentitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIdentitiesInput,
  output: DeleteIdentitiesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const deleteIdentityPoolOperation = {
  name: "DeleteIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DeleteIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteIdentityPoolInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteIdentityPoolInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const describeIdentityOperation = {
  name: "DescribeIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DescribeIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIdentityInput,
  output: IdentityDescription1,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const describeIdentityPoolOperation = {
  name: "DescribeIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.DescribeIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeIdentityPoolInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeIdentityPoolInput,
  output: IdentityPool,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getCredentialsForIdentityOperation = {
  name: "GetCredentialsForIdentity",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetCredentialsForIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetCredentialsForIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetCredentialsForIdentityInput,
  output: GetCredentialsForIdentityResponse,
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidIdentityPoolConfigurationException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getIdOperation = {
  name: "GetId",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetId",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetIdInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetIdInput,
  output: GetIdResponse,
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.LimitExceededException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getIdentityPoolRolesOperation = {
  name: "GetIdentityPoolRoles",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetIdentityPoolRoles",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetIdentityPoolRolesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetIdentityPoolRolesInput,
  output: GetIdentityPoolRolesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getOpenIdTokenOperation = {
  name: "GetOpenIdToken",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetOpenIdToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOpenIdTokenInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOpenIdTokenInput,
  output: GetOpenIdTokenResponse,
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getOpenIdTokenForDeveloperIdentityOperation = {
  name: "GetOpenIdTokenForDeveloperIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOpenIdTokenForDeveloperIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOpenIdTokenForDeveloperIdentityInput,
  output: GetOpenIdTokenForDeveloperIdentityResponse,
  errors: [
    cognitoIdentityErrors.DeveloperUserAlreadyRegisteredException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const getPrincipalTagAttributeMapOperation = {
  name: "GetPrincipalTagAttributeMap",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.GetPrincipalTagAttributeMap",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPrincipalTagAttributeMapInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPrincipalTagAttributeMapInput,
  output: GetPrincipalTagAttributeMapResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const listIdentitiesOperation = {
  name: "ListIdentities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.ListIdentities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListIdentitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIdentitiesInput,
  output: ListIdentitiesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const listIdentityPoolsOperation = {
  name: "ListIdentityPools",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.ListIdentityPools",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "IdentityPools",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListIdentityPoolsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListIdentityPoolsInput,
  output: ListIdentityPoolsResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const lookupDeveloperIdentityOperation = {
  name: "LookupDeveloperIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.LookupDeveloperIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: LookupDeveloperIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: LookupDeveloperIdentityInput,
  output: LookupDeveloperIdentityResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const mergeDeveloperIdentitiesOperation = {
  name: "MergeDeveloperIdentities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.MergeDeveloperIdentities",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: MergeDeveloperIdentitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: MergeDeveloperIdentitiesInput,
  output: MergeDeveloperIdentitiesResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const setIdentityPoolRolesOperation = {
  name: "SetIdentityPoolRoles",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.SetIdentityPoolRoles",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetIdentityPoolRolesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetIdentityPoolRolesInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.ConcurrentModificationException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const setPrincipalTagAttributeMapOperation = {
  name: "SetPrincipalTagAttributeMap",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.SetPrincipalTagAttributeMap",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetPrincipalTagAttributeMapInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetPrincipalTagAttributeMapInput,
  output: SetPrincipalTagAttributeMapResponse,
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const unlinkDeveloperIdentityOperation = {
  name: "UnlinkDeveloperIdentity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UnlinkDeveloperIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UnlinkDeveloperIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UnlinkDeveloperIdentityInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const unlinkIdentityOperation = {
  name: "UnlinkIdentity",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UnlinkIdentity",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UnlinkIdentityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UnlinkIdentityInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.ExternalServiceException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

const updateIdentityPoolOperation = {
  name: "UpdateIdentityPool",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSCognitoIdentityService.UpdateIdentityPool",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: IdentityPool.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: IdentityPool,
  output: IdentityPool,
  errors: [
    cognitoIdentityErrors.ConcurrentModificationException,
    cognitoIdentityErrors.InvalidParameterException,
    cognitoIdentityErrors.LimitExceededException,
    cognitoIdentityErrors.NotAuthorizedException,
    cognitoIdentityErrors.ResourceNotFoundException,
    cognitoIdentityErrors.ResourceConflictException,
    cognitoIdentityErrors.TooManyRequestsException,
    cognitoIdentityErrors.InternalErrorException,
  ],
} as const;

/** The makeCognitoIdentityClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCognitoIdentityClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cognitoIdentityService);
  const bindOperationPages = aws.bindOperationPages(cognitoIdentityService);
  return {
    /** Creates a new identity pool. The identity pool is a store of user identity information that is specific to your Amazon Web Services account. The keys for SupportedLoginProviders are as follows: */
    createIdentityPool: bindOperation(createIdentityPoolOperation),
    /** Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete. */
    deleteIdentities: bindOperation(deleteIdentitiesOperation),
    /** Deletes an identity pool. Once a pool is deleted, users will not be able to authenticate with the pool. Success means AWS accepted the request. */
    deleteIdentityPool: bindOperation(deleteIdentityPoolOperation),
    /** Returns metadata related to the given identity, including when the identity was created and any associated linked logins. */
    describeIdentity: bindOperation(describeIdentityOperation),
    /** Gets details about a particular identity pool, including the pool name, ID description, creation date, and current number of users. */
    describeIdentityPool: bindOperation(describeIdentityPoolOperation),
    /** Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to Security Token Service with the appropriate role for the token. */
    getCredentialsForIdentity: bindOperation(
      getCredentialsForIdentityOperation,
    ),
    /** Generates (or retrieves) IdentityID. Supplying multiple logins will create an implicit linked account. */
    getId: bindOperation(getIdOperation),
    /** Gets the roles for an identity pool. */
    getIdentityPoolRoles: bindOperation(getIdentityPoolRolesOperation),
    /** Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by GetId. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link. */
    getOpenIdToken: bindOperation(getOpenIdTokenOperation),
    /** Registers (or retrieves) a Cognito IdentityId and an OpenID Connect token for a user authenticated by your backend authentication process. Supplying multiple logins will create an implicit linked account. You can only specify one developer provider as part of the Logins map, which is linked to the identity pool. The developer provider is the "domain" by which Cognito will refer to your users. */
    getOpenIdTokenForDeveloperIdentity: bindOperation(
      getOpenIdTokenForDeveloperIdentityOperation,
    ),
    /** Use GetPrincipalTagAttributeMap to list all mappings between PrincipalTags and user attributes. */
    getPrincipalTagAttributeMap: bindOperation(
      getPrincipalTagAttributeMapOperation,
    ),
    /** Lists the identities in an identity pool. */
    listIdentities: bindOperation(listIdentitiesOperation),
    /** Lists all of the Cognito identity pools registered for your account. This call returns one page. Use listIdentityPoolsPages to read subsequent pages. */
    listIdentityPools: bindOperation(listIdentityPoolsOperation),
    /** Lists the tags that are assigned to an Amazon Cognito identity pool. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise, a ResourceConflictException is thrown. */
    lookupDeveloperIdentity: bindOperation(lookupDeveloperIdentityOperation),
    /** Merges two users having different IdentityIds, existing in the same identity pool, and identified by the same developer provider. You can use this action to request that discrete users be merged and identified as a single user in the Cognito environment. Cognito associates the given source user (SourceUserIdentifier) with the IdentityId of the DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be merged are associated with the same public provider, but as two different users, an exception will be thrown. */
    mergeDeveloperIdentities: bindOperation(mergeDeveloperIdentitiesOperation),
    /** Sets the roles for an identity pool. These roles are used when making calls to GetCredentialsForIdentity action. Success means AWS accepted the request. */
    setIdentityPoolRoles: bindOperation(setIdentityPoolRolesOperation),
    /** You can use this operation to use default (username and clientID) attribute or custom attribute mappings. */
    setPrincipalTagAttributeMap: bindOperation(
      setPrincipalTagAttributeMapOperation,
    ),
    /** Assigns a set of tags to the specified Amazon Cognito identity pool. A tag is a label that you can use to categorize and manage identity pools in different ways, such as by purpose, owner, environment, or other criteria. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be considered new identities next time they are seen. If, for a given Cognito identity, you remove all federated identities as well as the developer user identifier, the Cognito identity becomes inaccessible. Success means AWS accepted the request. */
    unlinkDeveloperIdentity: bindOperation(unlinkDeveloperIdentityOperation),
    /** Unlinks a federated identity from an existing account. Unlinked logins will be considered new identities next time they are seen. Removing the last linked login will make this identity inaccessible. Success means AWS accepted the request. */
    unlinkIdentity: bindOperation(unlinkIdentityOperation),
    /** Removes the specified tags from the specified Amazon Cognito identity pool. You can use this action up to 5 times per second, per account Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the configuration of an identity pool. */
    updateIdentityPool: bindOperation(updateIdentityPoolOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentityPoolsPages: bindOperationPages(listIdentityPoolsOperation),
  };
});
