// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type PolicyDescriptorType = { readonly arn?: string };

export const PolicyDescriptorType = awsXmlStruct(
  Schema.Struct({
    arn: Schema.optionalKey(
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
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
          }),
        ),
    ),
  }).annotate({ identifier: "PolicyDescriptorType" }),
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

export type ProvidedContext = {
  readonly ProviderArn?: string;
  readonly ContextAssertion?: string;
};

export const ProvidedContext = awsXmlStruct(
  Schema.Struct({
    ProviderArn: Schema.optionalKey(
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
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
          }),
        ),
    ),
    ContextAssertion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "ProvidedContext" }),
);

export type Credentials = {
  readonly AccessKeyId: string;
  readonly SecretAccessKey: string;
  readonly SessionToken: string;
  readonly Expiration: string;
};

export const Credentials = Schema.Struct({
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
      Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w]*$",
      }),
    ),
  SecretAccessKey: Schema.String.annotate({ format: "password" }),
  SessionToken: Schema.String,
  Expiration: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "Credentials" });

export type AssumedRoleUser = {
  readonly AssumedRoleId: string;
  readonly Arn: string;
};

export const AssumedRoleUser = Schema.Struct({
  AssumedRoleId: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(193).annotate({
        expected: "a string with at most 193 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@:-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@:-]*$",
      }),
    ),
  Arn: Schema.String.check(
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
          "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
      }),
    ),
}).annotate({ identifier: "AssumedRoleUser" });

export type AssumeRoleRequest = {
  readonly RoleArn: string;
  readonly RoleSessionName: string;
  readonly PolicyArns?: globalThis.ReadonlyArray<PolicyDescriptorType>;
  readonly Policy?: string;
  readonly DurationSeconds?: number;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly TransitiveTagKeys?: globalThis.ReadonlyArray<string>;
  readonly ExternalId?: string;
  readonly SerialNumber?: string;
  readonly TokenCode?: string;
  readonly SourceIdentity?: string;
  readonly ProvidedContexts?: globalThis.ReadonlyArray<ProvidedContext>;
  readonly MinimumSessionTokenSize?: number;
};

export const AssumeRoleRequest = Schema.Struct({
  RoleArn: Schema.String.check(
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
          "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
      }),
    ),
  RoleSessionName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
      }),
    ),
  PolicyArns: Schema.optionalKey(
    awsXmlList(Schema.Array(PolicyDescriptorType), "member", true),
  ),
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
      }),
    ),
  ),
  DurationSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(900).annotate({
        expected: "a value greater than or equal to 900",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(43200).annotate({
        expected: "a value less than or equal to 43200",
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
  TransitiveTagKeys: Schema.optionalKey(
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
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=,.@:\\/-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=,.@:\\/-]*$",
        }),
      ),
  ),
  SerialNumber: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]*$",
        }),
      ),
  ),
  TokenCode: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^[\\d]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\d]*$",
        }),
      ),
  ),
  SourceIdentity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
      ),
  ),
  ProvidedContexts: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ProvidedContext)
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      "member",
      true,
    ),
  ),
  MinimumSessionTokenSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
  ),
});

export type AssumeRoleResponse = {
  readonly Credentials?: Credentials;
  readonly AssumedRoleUser?: AssumedRoleUser;
  readonly PackedPolicySize?: number;
  readonly SourceIdentity?: string;
  readonly SessionTokenUtilization?: number;
  readonly SessionTokenSize?: number;
};

export const AssumeRoleResponse = awsXmlStruct(
  Schema.Struct({
    Credentials: Schema.optionalKey(Credentials),
    AssumedRoleUser: Schema.optionalKey(AssumedRoleUser),
    PackedPolicySize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SourceIdentity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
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
    SessionTokenUtilization: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SessionTokenSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type ExpiredTokenException = { readonly message?: string };

export const ExpiredTokenException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type MalformedPolicyDocumentException = { readonly message?: string };

export const MalformedPolicyDocumentException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type PackedPolicyTooLargeException = { readonly message?: string };

export const PackedPolicyTooLargeException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type RegionDisabledException = { readonly message?: string };

export const RegionDisabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type AssumeRoleWithWebIdentityRequest = {
  readonly RoleArn: string;
  readonly RoleSessionName: string;
  readonly WebIdentityToken: string;
  readonly ProviderId?: string;
  readonly PolicyArns?: globalThis.ReadonlyArray<PolicyDescriptorType>;
  readonly Policy?: string;
  readonly DurationSeconds?: number;
  readonly MinimumSessionTokenSize?: number;
};

export const AssumeRoleWithWebIdentityRequest = Schema.Struct({
  RoleArn: Schema.String.check(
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
          "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
      }),
    ),
  RoleSessionName: Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]*$",
      }),
    ),
  WebIdentityToken: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(20000).annotate({
        expected: "a string with at most 20000 code points",
      }),
    ),
  ProviderId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  PolicyArns: Schema.optionalKey(
    awsXmlList(Schema.Array(PolicyDescriptorType), "member", true),
  ),
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
            "^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$",
        }),
      ),
  ),
  DurationSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(900).annotate({
        expected: "a value greater than or equal to 900",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(43200).annotate({
        expected: "a value less than or equal to 43200",
      }),
    ),
  ),
  MinimumSessionTokenSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
  ),
});

export type AssumeRoleWithWebIdentityResponse = {
  readonly Credentials?: Credentials;
  readonly SubjectFromWebIdentityToken?: string;
  readonly AssumedRoleUser?: AssumedRoleUser;
  readonly PackedPolicySize?: number;
  readonly Provider?: string;
  readonly Audience?: string;
  readonly SourceIdentity?: string;
  readonly SessionTokenUtilization?: number;
  readonly SessionTokenSize?: number;
};

export const AssumeRoleWithWebIdentityResponse = awsXmlStruct(
  Schema.Struct({
    Credentials: Schema.optionalKey(Credentials),
    SubjectFromWebIdentityToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(6).annotate({
          expected: "a string with at least 6 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    AssumedRoleUser: Schema.optionalKey(AssumedRoleUser),
    PackedPolicySize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Provider: Schema.optionalKey(Schema.String),
    Audience: Schema.optionalKey(Schema.String),
    SourceIdentity: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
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
    SessionTokenUtilization: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SessionTokenSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type IDPCommunicationErrorException = { readonly message?: string };

export const IDPCommunicationErrorException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type IDPRejectedClaimException = { readonly message?: string };

export const IDPRejectedClaimException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidIdentityTokenException = { readonly message?: string };

export const InvalidIdentityTokenException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type GetCallerIdentityRequest = { readonly [x: string]: never };

export const GetCallerIdentityRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetCallerIdentityResponse = {
  readonly UserId?: string;
  readonly Account?: string;
  readonly Arn?: string;
};

export const GetCallerIdentityResponse = awsXmlStruct(
  Schema.Struct({
    UserId: Schema.optionalKey(Schema.String),
    Account: Schema.optionalKey(Schema.String),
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
              "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]+$",
          }),
        ),
    ),
  }),
);
