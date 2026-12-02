// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type CreateOAuth2TokenRequestBody = {
  readonly clientId: string;
  readonly grantType: string;
  readonly code?: string;
  readonly redirectUri?: string;
  readonly codeVerifier?: string;
  readonly refreshToken?: string;
};

export const CreateOAuth2TokenRequestBody = Schema.Struct({
  clientId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws:signin:::devtools\\/(cross-device|same-device)$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws:signin:::devtools\\/(cross-device|same-device)$",
    }),
  ),
  grantType: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(authorization_code|refresh_token)$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^(authorization_code|refresh_token)$",
    }),
  ),
  code: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
  redirectUri: Schema.optionalKey(
    optionalRestJsonMember(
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
  codeVerifier: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(43).annotate({
          expected: "a string with at least 43 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-._~]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9\\-._~]+$",
          }),
        ),
    ),
  ),
  refreshToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "CreateOAuth2TokenRequestBody" });

export type AccessToken = {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly sessionToken: string;
};

export const AccessToken = Schema.Struct({
  accessKeyId: Schema.String,
  secretAccessKey: Schema.String,
  sessionToken: Schema.String,
}).annotate({ format: "password", identifier: "AccessToken" });

export type OAuth2ErrorCode = string;

export const OAuth2ErrorCode = Schema.String.annotate({
  identifier: "OAuth2ErrorCode",
});

export type CreateOAuth2TokenRequest = {
  readonly tokenInput: CreateOAuth2TokenRequestBody;
};

export const CreateOAuth2TokenRequest = Schema.Struct({
  tokenInput: CreateOAuth2TokenRequestBody,
});

export type CreateOAuth2TokenResponseBody = {
  readonly accessToken: AccessToken;
  readonly tokenType: string;
  readonly expiresIn: number;
  readonly refreshToken: string;
  readonly idToken?: string;
};

export const CreateOAuth2TokenResponseBody = Schema.Struct({
  accessToken: AccessToken,
  tokenType: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^aws_sigv4$", "u")).annotate({
      expected: "a string matching the RegExp ^aws_sigv4$",
    }),
  ),
  expiresIn: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(900).annotate({
      expected: "a value less than or equal to 900",
    }),
  ),
  refreshToken: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  idToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
    ),
  ),
});

export type AccessDeniedException = {
  readonly error: OAuth2ErrorCode;
  readonly message: string;
};

export const AccessDeniedException = Schema.Struct({
  error: OAuth2ErrorCode,
  message: Schema.String,
});

export type InternalServerException = {
  readonly error: OAuth2ErrorCode;
  readonly message: string;
};

export const InternalServerException = Schema.Struct({
  error: OAuth2ErrorCode,
  message: Schema.String,
});

export type TooManyRequestsError = {
  readonly error: OAuth2ErrorCode;
  readonly message: string;
};

export const TooManyRequestsError = Schema.Struct({
  error: OAuth2ErrorCode,
  message: Schema.String,
});

export type ValidationException = {
  readonly error: OAuth2ErrorCode;
  readonly message: string;
};

export const ValidationException = Schema.Struct({
  error: OAuth2ErrorCode,
  message: Schema.String,
});
