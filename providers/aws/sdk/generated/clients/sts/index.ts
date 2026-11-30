// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsQueryForm, awsQueryOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";

export type PolicyDescriptorType = { readonly arn?: string };

export const PolicyDescriptorType = Schema.Struct({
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
}).annotate({ identifier: "PolicyDescriptorType" });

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

export const ProvidedContext = Schema.Struct({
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
}).annotate({ identifier: "ProvidedContext" });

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
  PolicyArns: Schema.optionalKey(Schema.Array(PolicyDescriptorType)),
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
  TransitiveTagKeys: Schema.optionalKey(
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

export const AssumeRoleResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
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
});

export type ExpiredTokenException = { readonly message?: string };

export const ExpiredTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MalformedPolicyDocumentException = { readonly message?: string };

export const MalformedPolicyDocumentException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PackedPolicyTooLargeException = { readonly message?: string };

export const PackedPolicyTooLargeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RegionDisabledException = { readonly message?: string };

export const RegionDisabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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
  PolicyArns: Schema.optionalKey(Schema.Array(PolicyDescriptorType)),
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

export const AssumeRoleWithWebIdentityResponse = Schema.Struct({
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]*$" },
        ),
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
});

export type IDPCommunicationErrorException = { readonly message?: string };

export const IDPCommunicationErrorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type IDPRejectedClaimException = { readonly message?: string };

export const IDPRejectedClaimException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidIdentityTokenException = { readonly message?: string };

export const InvalidIdentityTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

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

export const GetCallerIdentityResponse = Schema.Struct({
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
});

export const stsService: AwsServiceDefinition = {
  service: "com.amazonaws.sts#AWSSecurityTokenServiceV20110615",
  version: "2011-06-15",
  protocol: "awsQuery",
  signingName: "sts",
  routes: {
    standard: [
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
          "us-east-1",
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-us-gov",
        ],
        url: "https://sts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-global"],
        url: "https://sts.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://sts-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sts.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sts-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sts-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sts-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sts-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sts-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sts-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "https://sts.amazonaws.com/doc/2011-06-15/",
};

const stsErrors = {
  ExpiredTokenException: {
    name: "ExpiredTokenException",
    code: "ExpiredTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExpiredTokenException,
  },
  MalformedPolicyDocumentException: {
    name: "MalformedPolicyDocumentException",
    code: "MalformedPolicyDocument",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MalformedPolicyDocumentException,
  },
  PackedPolicyTooLargeException: {
    name: "PackedPolicyTooLargeException",
    code: "PackedPolicyTooLarge",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PackedPolicyTooLargeException,
  },
  RegionDisabledException: {
    name: "RegionDisabledException",
    code: "RegionDisabledException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: RegionDisabledException,
  },
  IDPCommunicationErrorException: {
    name: "IDPCommunicationErrorException",
    code: "IDPCommunicationError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IDPCommunicationErrorException,
  },
  IDPRejectedClaimException: {
    name: "IDPRejectedClaimException",
    code: "IDPRejectedClaim",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: IDPRejectedClaimException,
  },
  InvalidIdentityTokenException: {
    name: "InvalidIdentityTokenException",
    code: "InvalidIdentityToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIdentityTokenException,
  },
};

const assumeRoleOperation = {
  name: "AssumeRole",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AssumeRoleRequest,
      "AssumeRole",
      "2011-06-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleArn", String(_value.RoleArn))],
          [Fx.Tuple.make("RoleSessionName", String(_value.RoleSessionName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.arn),
                            (_field) => [
                              Fx.Tuple.make(
                                "PolicyArns" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "arn",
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
              Fx.Option.fromUndefinedOr(_value.Policy),
              (_field) => [Fx.Tuple.make("Policy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DurationSeconds),
              (_field) => [Fx.Tuple.make("DurationSeconds", String(_field))],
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
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TransitiveTagKeys),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("TransitiveTagKeys", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "TransitiveTagKeys" +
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
              Fx.Option.fromUndefinedOr(_value.ExternalId),
              (_field) => [Fx.Tuple.make("ExternalId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SerialNumber),
              (_field) => [Fx.Tuple.make("SerialNumber", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TokenCode),
              (_field) => [Fx.Tuple.make("TokenCode", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.SourceIdentity),
              (_field) => [Fx.Tuple.make("SourceIdentity", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ProvidedContexts),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ProvidedContexts", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ProviderArn),
                            (_field) => [
                              Fx.Tuple.make(
                                "ProvidedContexts" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ProviderArn",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ContextAssertion),
                            (_field) => [
                              Fx.Tuple.make(
                                "ProvidedContexts" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ContextAssertion",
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
              Fx.Option.fromUndefinedOr(_value.MinimumSessionTokenSize),
              (_field) => [
                Fx.Tuple.make("MinimumSessionTokenSize", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: AssumeRoleRequest,
  output: awsQueryOutput(
    "AssumeRole",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(AssumeRoleResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      AssumeRoleResponse.mapFields(
        Fx.Struct.evolve({
          PackedPolicySize: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          SessionTokenUtilization: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          SessionTokenSize: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    stsErrors.ExpiredTokenException,
    stsErrors.MalformedPolicyDocumentException,
    stsErrors.PackedPolicyTooLargeException,
    stsErrors.RegionDisabledException,
  ],
} as const;

const assumeRoleWithWebIdentityOperation = {
  name: "AssumeRoleWithWebIdentity",
  unsigned: true,
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      AssumeRoleWithWebIdentityRequest,
      "AssumeRoleWithWebIdentity",
      "2011-06-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("RoleArn", String(_value.RoleArn))],
          [Fx.Tuple.make("RoleSessionName", String(_value.RoleSessionName))],
          [Fx.Tuple.make("WebIdentityToken", String(_value.WebIdentityToken))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ProviderId),
              (_field) => [Fx.Tuple.make("ProviderId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PolicyArns),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("PolicyArns", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.arn),
                            (_field) => [
                              Fx.Tuple.make(
                                "PolicyArns" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "arn",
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
              Fx.Option.fromUndefinedOr(_value.Policy),
              (_field) => [Fx.Tuple.make("Policy", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DurationSeconds),
              (_field) => [Fx.Tuple.make("DurationSeconds", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MinimumSessionTokenSize),
              (_field) => [
                Fx.Tuple.make("MinimumSessionTokenSize", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: AssumeRoleWithWebIdentityRequest,
  output: awsQueryOutput(
    "AssumeRoleWithWebIdentity",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(AssumeRoleWithWebIdentityResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      AssumeRoleWithWebIdentityResponse.mapFields(
        Fx.Struct.evolve({
          PackedPolicySize: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          SessionTokenUtilization: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          SessionTokenSize: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    stsErrors.ExpiredTokenException,
    stsErrors.IDPCommunicationErrorException,
    stsErrors.IDPRejectedClaimException,
    stsErrors.InvalidIdentityTokenException,
    stsErrors.MalformedPolicyDocumentException,
    stsErrors.PackedPolicyTooLargeException,
    stsErrors.RegionDisabledException,
  ],
} as const;

const getCallerIdentityOperation = {
  name: "GetCallerIdentity",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetCallerIdentityRequest,
      "GetCallerIdentity",
      "2011-06-15",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: GetCallerIdentityRequest,
  output: awsQueryOutput(
    "GetCallerIdentity",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetCallerIdentityResponse),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetCallerIdentityResponse,
    ]),
  ),
  errors: [],
} as const;

/** The makeSTSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSTSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(stsService);
  return {
    /** Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. */
    assumeRole: bindOperation(assumeRoleOperation),
    /** Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. */
    assumeRoleWithWebIdentity: bindOperation(
      assumeRoleWithWebIdentityOperation,
    ),
    /** Returns details about the IAM user or role whose credentials are used to call the operation. */
    getCallerIdentity: bindOperation(getCallerIdentityOperation),
  };
});
