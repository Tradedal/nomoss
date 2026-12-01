// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type AttributeDataType = "String" | "Number" | "DateTime" | "Boolean";

export const AttributeDataType = Schema.Literals([
  "String",
  "Number",
  "DateTime",
  "Boolean",
]).annotate({ identifier: "AttributeDataType" });

export type NumberAttributeConstraintsType = {
  readonly MinValue?: string;
  readonly MaxValue?: string;
};

export const NumberAttributeConstraintsType = Schema.Struct({
  MinValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  MaxValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "NumberAttributeConstraintsType" });

export type StringAttributeConstraintsType = {
  readonly MinLength?: string;
  readonly MaxLength?: string;
};

export const StringAttributeConstraintsType = Schema.Struct({
  MinLength: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  MaxLength: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "StringAttributeConstraintsType" });

export type SchemaAttributeType = {
  readonly Name?: string;
  readonly AttributeDataType?: AttributeDataType;
  readonly DeveloperOnlyAttribute?: boolean;
  readonly Mutable?: boolean;
  readonly Required?: boolean;
  readonly NumberAttributeConstraints?: NumberAttributeConstraintsType;
  readonly StringAttributeConstraints?: StringAttributeConstraintsType;
};

export const SchemaAttributeType = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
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
  AttributeDataType: Schema.optionalKey(AttributeDataType),
  DeveloperOnlyAttribute: Schema.optionalKey(Schema.Boolean),
  Mutable: Schema.optionalKey(Schema.Boolean),
  Required: Schema.optionalKey(Schema.Boolean),
  NumberAttributeConstraints: Schema.optionalKey(
    NumberAttributeConstraintsType,
  ),
  StringAttributeConstraints: Schema.optionalKey(
    StringAttributeConstraintsType,
  ),
}).annotate({ identifier: "SchemaAttributeType" });

export type ClientSecretDescriptorType = {
  readonly ClientSecretId?: string;
  readonly ClientSecretValue?: string;
  readonly ClientSecretCreateDate?: number;
};

export const ClientSecretDescriptorType = Schema.Struct({
  ClientSecretId: Schema.optionalKey(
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
  ClientSecretValue: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(24).annotate({
          expected: "a string with at least 24 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  ClientSecretCreateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ClientSecretDescriptorType" });

export type ClientMetadataType = { readonly [x: string]: string };

export const ClientMetadataType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ClientMetadataType",
  }),
);

export type AttributeType = { readonly Name: string; readonly Value?: string };

export const AttributeType = Schema.Struct({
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
  ),
}).annotate({ identifier: "AttributeType" });

export type MessageActionType = "RESEND" | "SUPPRESS";

export const MessageActionType = Schema.Literals([
  "RESEND",
  "SUPPRESS",
]).annotate({ identifier: "MessageActionType" });

export type DeliveryMediumType = "SMS" | "EMAIL";

export const DeliveryMediumType = Schema.Literals(["SMS", "EMAIL"]).annotate({
  identifier: "DeliveryMediumType",
});

export type UserStatusType =
  | "UNCONFIRMED"
  | "CONFIRMED"
  | "ARCHIVED"
  | "COMPROMISED"
  | "UNKNOWN"
  | "RESET_REQUIRED"
  | "FORCE_CHANGE_PASSWORD"
  | "EXTERNAL_PROVIDER";

export const UserStatusType = Schema.Literals([
  "UNCONFIRMED",
  "CONFIRMED",
  "ARCHIVED",
  "COMPROMISED",
  "UNKNOWN",
  "RESET_REQUIRED",
  "FORCE_CHANGE_PASSWORD",
  "EXTERNAL_PROVIDER",
]).annotate({ identifier: "UserStatusType" });

export type MFAOptionType = {
  readonly DeliveryMedium?: DeliveryMediumType;
  readonly AttributeName?: string;
};

export const MFAOptionType = Schema.Struct({
  DeliveryMedium: Schema.optionalKey(DeliveryMediumType),
  AttributeName: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
        }),
      ),
  ),
}).annotate({ identifier: "MFAOptionType" });

export type UserType = {
  readonly Username?: string;
  readonly Attributes?: globalThis.ReadonlyArray<AttributeType>;
  readonly UserCreateDate?: number;
  readonly UserLastModifiedDate?: number;
  readonly Enabled?: boolean;
  readonly UserStatus?: UserStatusType;
  readonly MFAOptions?: globalThis.ReadonlyArray<MFAOptionType>;
};

export const UserType = Schema.Struct({
  Username: Schema.optionalKey(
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
  Attributes: Schema.optionalKey(Schema.Array(AttributeType)),
  UserCreateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UserLastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  UserStatus: Schema.optionalKey(UserStatusType),
  MFAOptions: Schema.optionalKey(Schema.Array(MFAOptionType)),
}).annotate({ identifier: "UserType" });

export type ProviderUserIdentifierType = {
  readonly ProviderName?: string;
  readonly ProviderAttributeName?: string;
  readonly ProviderAttributeValue?: string;
};

export const ProviderUserIdentifierType = Schema.Struct({
  ProviderName: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
        }),
      ),
  ),
  ProviderAttributeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  ProviderAttributeValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ProviderUserIdentifierType" });

export type DeviceType = {
  readonly DeviceKey?: string;
  readonly DeviceAttributes?: globalThis.ReadonlyArray<AttributeType>;
  readonly DeviceCreateDate?: number;
  readonly DeviceLastModifiedDate?: number;
  readonly DeviceLastAuthenticatedDate?: number;
};

export const DeviceType = Schema.Struct({
  DeviceKey: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
        }),
      ),
  ),
  DeviceAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
  DeviceCreateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DeviceLastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  DeviceLastAuthenticatedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DeviceType" });

export type AuthFactorType =
  | "PASSWORD"
  | "EMAIL_OTP"
  | "SMS_OTP"
  | "WEB_AUTHN"
  | "SOFTWARE_TOKEN";

export const AuthFactorType = Schema.Literals([
  "PASSWORD",
  "EMAIL_OTP",
  "SMS_OTP",
  "WEB_AUTHN",
  "SOFTWARE_TOKEN",
]).annotate({ identifier: "AuthFactorType" });

export type AuthFlowType =
  | "USER_SRP_AUTH"
  | "REFRESH_TOKEN_AUTH"
  | "REFRESH_TOKEN"
  | "CUSTOM_AUTH"
  | "ADMIN_NO_SRP_AUTH"
  | "USER_PASSWORD_AUTH"
  | "ADMIN_USER_PASSWORD_AUTH"
  | "USER_AUTH";

export const AuthFlowType = Schema.Literals([
  "USER_SRP_AUTH",
  "REFRESH_TOKEN_AUTH",
  "REFRESH_TOKEN",
  "CUSTOM_AUTH",
  "ADMIN_NO_SRP_AUTH",
  "USER_PASSWORD_AUTH",
  "ADMIN_USER_PASSWORD_AUTH",
  "USER_AUTH",
]).annotate({ identifier: "AuthFlowType" });

export type AuthParametersType = { readonly [x: string]: string };

export const AuthParametersType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "AuthParametersType",
    }),
  );

export type AnalyticsMetadataType = { readonly AnalyticsEndpointId?: string };

export const AnalyticsMetadataType = Schema.Struct({
  AnalyticsEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AnalyticsMetadataType" });

export type HttpHeader = {
  readonly headerName?: string;
  readonly headerValue?: string;
};

export const HttpHeader = Schema.Struct({
  headerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  headerValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "HttpHeader" });

export type ContextDataType = {
  readonly IpAddress: string;
  readonly ServerName: string;
  readonly ServerPath: string;
  readonly HttpHeaders: globalThis.ReadonlyArray<HttpHeader>;
  readonly EncodedData?: string;
};

export const ContextDataType = Schema.Struct({
  IpAddress: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  ServerName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  ServerPath: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  HttpHeaders: Schema.Array(HttpHeader),
  EncodedData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ContextDataType" });

export type ChallengeNameType =
  | "SMS_MFA"
  | "EMAIL_OTP"
  | "SOFTWARE_TOKEN_MFA"
  | "SELECT_MFA_TYPE"
  | "MFA_SETUP"
  | "PASSWORD_VERIFIER"
  | "CUSTOM_CHALLENGE"
  | "SELECT_CHALLENGE"
  | "DEVICE_SRP_AUTH"
  | "DEVICE_PASSWORD_VERIFIER"
  | "ADMIN_NO_SRP_AUTH"
  | "NEW_PASSWORD_REQUIRED"
  | "SMS_OTP"
  | "PASSWORD"
  | "WEB_AUTHN"
  | "PASSWORD_SRP";

export const ChallengeNameType = Schema.Literals([
  "SMS_MFA",
  "EMAIL_OTP",
  "SOFTWARE_TOKEN_MFA",
  "SELECT_MFA_TYPE",
  "MFA_SETUP",
  "PASSWORD_VERIFIER",
  "CUSTOM_CHALLENGE",
  "SELECT_CHALLENGE",
  "DEVICE_SRP_AUTH",
  "DEVICE_PASSWORD_VERIFIER",
  "ADMIN_NO_SRP_AUTH",
  "NEW_PASSWORD_REQUIRED",
  "SMS_OTP",
  "PASSWORD",
  "WEB_AUTHN",
  "PASSWORD_SRP",
]).annotate({ identifier: "ChallengeNameType" });

export type ChallengeParametersType = { readonly [x: string]: string };

export const ChallengeParametersType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ChallengeParametersType",
  }),
);

export type NewDeviceMetadataType = {
  readonly DeviceKey?: string;
  readonly DeviceGroupKey?: string;
};

export const NewDeviceMetadataType = Schema.Struct({
  DeviceKey: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
        }),
      ),
  ),
  DeviceGroupKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "NewDeviceMetadataType" });

export type AuthenticationResultType = {
  readonly AccessToken?: string;
  readonly ExpiresIn?: number;
  readonly TokenType?: string;
  readonly RefreshToken?: string;
  readonly IdToken?: string;
  readonly NewDeviceMetadata?: NewDeviceMetadataType;
};

export const AuthenticationResultType = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  ExpiresIn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TokenType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  RefreshToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  IdToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  NewDeviceMetadata: Schema.optionalKey(NewDeviceMetadataType),
}).annotate({ identifier: "AuthenticationResultType" });

export type GroupType = {
  readonly GroupName?: string;
  readonly UserPoolId?: string;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly Precedence?: number;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
};

export const GroupType = Schema.Struct({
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  Precedence: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "GroupType" });

export type EventType =
  | "SignIn"
  | "SignUp"
  | "ForgotPassword"
  | "PasswordChange"
  | "ResendCode";

export const EventType = Schema.Literals([
  "SignIn",
  "SignUp",
  "ForgotPassword",
  "PasswordChange",
  "ResendCode",
]).annotate({ identifier: "EventType" });

export type EventResponseType = "Pass" | "Fail" | "InProgress";

export const EventResponseType = Schema.Literals([
  "Pass",
  "Fail",
  "InProgress",
]).annotate({ identifier: "EventResponseType" });

export type RiskDecisionType = "NoRisk" | "AccountTakeover" | "Block";

export const RiskDecisionType = Schema.Literals([
  "NoRisk",
  "AccountTakeover",
  "Block",
]).annotate({ identifier: "RiskDecisionType" });

export type RiskLevelType = "Low" | "Medium" | "High";

export const RiskLevelType = Schema.Literals([
  "Low",
  "Medium",
  "High",
]).annotate({ identifier: "RiskLevelType" });

export type EventRiskType = {
  readonly RiskDecision?: RiskDecisionType;
  readonly RiskLevel?: RiskLevelType;
  readonly CompromisedCredentialsDetected?: boolean;
};

export const EventRiskType = Schema.Struct({
  RiskDecision: Schema.optionalKey(RiskDecisionType),
  RiskLevel: Schema.optionalKey(RiskLevelType),
  CompromisedCredentialsDetected: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EventRiskType" });

export type ChallengeName = "Password" | "Mfa";

export const ChallengeName = Schema.Literals(["Password", "Mfa"]).annotate({
  identifier: "ChallengeName",
});

export type ChallengeResponse = "Success" | "Failure";

export const ChallengeResponse = Schema.Literals([
  "Success",
  "Failure",
]).annotate({ identifier: "ChallengeResponse" });

export type ChallengeResponseType = {
  readonly ChallengeName?: ChallengeName;
  readonly ChallengeResponse?: ChallengeResponse;
};

export const ChallengeResponseType = Schema.Struct({
  ChallengeName: Schema.optionalKey(ChallengeName),
  ChallengeResponse: Schema.optionalKey(ChallengeResponse),
}).annotate({ identifier: "ChallengeResponseType" });

export type EventContextDataType = {
  readonly IpAddress?: string;
  readonly DeviceName?: string;
  readonly Timezone?: string;
  readonly City?: string;
  readonly Country?: string;
};

export const EventContextDataType = Schema.Struct({
  IpAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  DeviceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  Timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  City: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  Country: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EventContextDataType" });

export type FeedbackValueType = "Valid" | "Invalid";

export const FeedbackValueType = Schema.Literals(["Valid", "Invalid"]).annotate(
  { identifier: "FeedbackValueType" },
);

export type EventFeedbackType = {
  readonly FeedbackValue: FeedbackValueType;
  readonly Provider: string;
  readonly FeedbackDate?: number;
};

export const EventFeedbackType = Schema.Struct({
  FeedbackValue: FeedbackValueType,
  Provider: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  FeedbackDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "EventFeedbackType" });

export type AuthEventType = {
  readonly EventId?: string;
  readonly EventType?: EventType;
  readonly CreationDate?: number;
  readonly EventResponse?: EventResponseType;
  readonly EventRisk?: EventRiskType;
  readonly ChallengeResponses?: globalThis.ReadonlyArray<ChallengeResponseType>;
  readonly EventContextData?: EventContextDataType;
  readonly EventFeedback?: EventFeedbackType;
};

export const AuthEventType = Schema.Struct({
  EventId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  EventType: Schema.optionalKey(EventType),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EventResponse: Schema.optionalKey(EventResponseType),
  EventRisk: Schema.optionalKey(EventRiskType),
  ChallengeResponses: Schema.optionalKey(Schema.Array(ChallengeResponseType)),
  EventContextData: Schema.optionalKey(EventContextDataType),
  EventFeedback: Schema.optionalKey(EventFeedbackType),
}).annotate({ identifier: "AuthEventType" });

export type ChallengeResponsesType = { readonly [x: string]: string };

export const ChallengeResponsesType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ChallengeResponsesType",
    }),
  );

export type SMSMfaSettingsType = {
  readonly Enabled?: boolean;
  readonly PreferredMfa?: boolean;
};

export const SMSMfaSettingsType = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  PreferredMfa: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "SMSMfaSettingsType" });

export type SoftwareTokenMfaSettingsType = {
  readonly Enabled?: boolean;
  readonly PreferredMfa?: boolean;
};

export const SoftwareTokenMfaSettingsType = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  PreferredMfa: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "SoftwareTokenMfaSettingsType" });

export type EmailMfaSettingsType = {
  readonly Enabled?: boolean;
  readonly PreferredMfa?: boolean;
};

export const EmailMfaSettingsType = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  PreferredMfa: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "EmailMfaSettingsType" });

export type WebAuthnMfaSettingsType = { readonly Enabled?: boolean };

export const WebAuthnMfaSettingsType = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "WebAuthnMfaSettingsType" });

export type DeviceRememberedStatusType = "remembered" | "not_remembered";

export const DeviceRememberedStatusType = Schema.Literals([
  "remembered",
  "not_remembered",
]).annotate({ identifier: "DeviceRememberedStatusType" });

export type DeviceSecretVerifierConfigType = {
  readonly PasswordVerifier?: string;
  readonly Salt?: string;
};

export const DeviceSecretVerifierConfigType = Schema.Struct({
  PasswordVerifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  Salt: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DeviceSecretVerifierConfigType" });

export type UserContextDataType = {
  readonly IpAddress?: string;
  readonly EncodedData?: string;
};

export const UserContextDataType = Schema.Struct({
  IpAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  EncodedData: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ format: "password", identifier: "UserContextDataType" });

export type IdentityProviderTypeType =
  | "SAML"
  | "Facebook"
  | "Google"
  | "LoginWithAmazon"
  | "SignInWithApple"
  | "OIDC";

export const IdentityProviderTypeType = Schema.Literals([
  "SAML",
  "Facebook",
  "Google",
  "LoginWithAmazon",
  "SignInWithApple",
  "OIDC",
]).annotate({ identifier: "IdentityProviderTypeType" });

export type ProviderDetailsType = { readonly [x: string]: string };

export const ProviderDetailsType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ProviderDetailsType",
  }),
);

export type AttributeMappingType = { readonly [x: string]: string };

export const AttributeMappingType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "AttributeMappingType",
  }),
);

export type AcrMappingType = { readonly [x: string]: string };

export const AcrMappingType = Schema.Record(
  Schema.String,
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
        new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^Level[1-4]$", "u")).annotate({
          expected: "a string matching the RegExp ^Level[1-4]$",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "AcrMappingType",
    }),
  );

export type IdentityProviderType = {
  readonly UserPoolId?: string;
  readonly ProviderName?: string;
  readonly ProviderType?: IdentityProviderTypeType;
  readonly ProviderDetails?: ProviderDetailsType;
  readonly AttributeMapping?: AttributeMappingType;
  readonly IdpIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly AcrMapping?: AcrMappingType;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
};

export const IdentityProviderType = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  ProviderName: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
        }),
      ),
  ),
  ProviderType: Schema.optionalKey(IdentityProviderTypeType),
  ProviderDetails: Schema.optionalKey(ProviderDetailsType),
  AttributeMapping: Schema.optionalKey(AttributeMappingType),
  IdpIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\s+=.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\s+=.@-]+$",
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
  AcrMapping: Schema.optionalKey(AcrMappingType),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "IdentityProviderType" });

export type AssetCategoryType =
  | "FAVICON_ICO"
  | "FAVICON_SVG"
  | "EMAIL_GRAPHIC"
  | "SMS_GRAPHIC"
  | "AUTH_APP_GRAPHIC"
  | "PASSWORD_GRAPHIC"
  | "PASSKEY_GRAPHIC"
  | "PAGE_HEADER_LOGO"
  | "PAGE_HEADER_BACKGROUND"
  | "PAGE_FOOTER_LOGO"
  | "PAGE_FOOTER_BACKGROUND"
  | "PAGE_BACKGROUND"
  | "FORM_BACKGROUND"
  | "FORM_LOGO"
  | "IDP_BUTTON_ICON";

export const AssetCategoryType = Schema.Literals([
  "FAVICON_ICO",
  "FAVICON_SVG",
  "EMAIL_GRAPHIC",
  "SMS_GRAPHIC",
  "AUTH_APP_GRAPHIC",
  "PASSWORD_GRAPHIC",
  "PASSKEY_GRAPHIC",
  "PAGE_HEADER_LOGO",
  "PAGE_HEADER_BACKGROUND",
  "PAGE_FOOTER_LOGO",
  "PAGE_FOOTER_BACKGROUND",
  "PAGE_BACKGROUND",
  "FORM_BACKGROUND",
  "FORM_LOGO",
  "IDP_BUTTON_ICON",
]).annotate({ identifier: "AssetCategoryType" });

export type ColorSchemeModeType = "LIGHT" | "DARK" | "DYNAMIC";

export const ColorSchemeModeType = Schema.Literals([
  "LIGHT",
  "DARK",
  "DYNAMIC",
]).annotate({ identifier: "ColorSchemeModeType" });

export type AssetExtensionType = "ICO" | "JPEG" | "PNG" | "SVG" | "WEBP";

export const AssetExtensionType = Schema.Literals([
  "ICO",
  "JPEG",
  "PNG",
  "SVG",
  "WEBP",
]).annotate({ identifier: "AssetExtensionType" });

export type AssetType = {
  readonly Category: AssetCategoryType;
  readonly ColorMode: ColorSchemeModeType;
  readonly Extension: AssetExtensionType;
  readonly Bytes?: string;
  readonly ResourceId?: string;
};

export const AssetType = Schema.Struct({
  Category: AssetCategoryType,
  ColorMode: ColorSchemeModeType,
  Extension: AssetExtensionType,
  Bytes: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1000000).annotate({
          expected: "a string with at most 1000000 code points",
        }),
      ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(40).annotate({
          expected: "a string with at most 40 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\- ]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\- ]+$",
        }),
      ),
  ),
}).annotate({ identifier: "AssetType" });

export type ManagedLoginBrandingType = {
  readonly ManagedLoginBrandingId?: string;
  readonly UserPoolId?: string;
  readonly UseCognitoProvidedValues?: boolean;
  readonly Settings?: Schema.Json;
  readonly Assets?: globalThis.ReadonlyArray<AssetType>;
  readonly CreationDate?: number;
  readonly LastModifiedDate?: number;
};

export const ManagedLoginBrandingType = Schema.Struct({
  ManagedLoginBrandingId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  UseCognitoProvidedValues: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Settings: Schema.optionalKey(
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Assets: Schema.optionalKey(
    Schema.Array(AssetType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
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
}).annotate({ identifier: "ManagedLoginBrandingType" });

export type ResourceServerScopeType = {
  readonly ScopeName: string;
  readonly ScopeDescription: string;
};

export const ResourceServerScopeType = Schema.Struct({
  ScopeName: Schema.String.check(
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
          "^[\\x21\\x23-\\x2E\\x30-\\x5B\\x5D-\\x7E]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x2E\\x30-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
  ScopeDescription: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "ResourceServerScopeType" });

export type ResourceServerType = {
  readonly UserPoolId?: string;
  readonly Identifier?: string;
  readonly Name?: string;
  readonly Scopes?: globalThis.ReadonlyArray<ResourceServerScopeType>;
};

export const ResourceServerType = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  Identifier: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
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
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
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
  Scopes: Schema.optionalKey(
    Schema.Array(ResourceServerScopeType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "ResourceServerType" });

export type TermsSourceType = "LINK";

export const TermsSourceType = Schema.Literal("LINK").annotate({
  identifier: "TermsSourceType",
});

export type TermsEnforcementType = "NONE";

export const TermsEnforcementType = Schema.Literal("NONE").annotate({
  identifier: "TermsEnforcementType",
});

export type LinksType = { readonly [x: string]: string };

export const LinksType = Schema.Record(
  Schema.String,
  Schema.String.check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(13).annotate({
      expected: "a value with at most 13 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^cognito:(default|dutch|english|french|spanish|german|bahasa-indonesia|italian|japanese|korean|portuguese-brazil|chinese-(simplified|traditional))$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^cognito:(default|dutch|english|french|spanish|german|bahasa-indonesia|italian|japanese|korean|portuguese-brazil|chinese-(simplified|traditional))$",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "LinksType",
    }),
  );

export type TermsType = {
  readonly TermsId: string;
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly TermsName: string;
  readonly TermsSource: TermsSourceType;
  readonly Enforcement: TermsEnforcementType;
  readonly Links: LinksType;
  readonly CreationDate: number;
  readonly LastModifiedDate: number;
};

export const TermsType = Schema.Struct({
  TermsId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  TermsName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(terms-of-use|privacy-policy)$",
    }),
  ),
  TermsSource: TermsSourceType,
  Enforcement: TermsEnforcementType,
  Links: LinksType,
  CreationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  LastModifiedDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "TermsType" });

export type PasswordHashingAlgorithmType =
  | "BCRYPT"
  | "SCRYPT"
  | "ARGON2ID"
  | "PBKDF2_SHA256";

export const PasswordHashingAlgorithmType = Schema.Literals([
  "BCRYPT",
  "SCRYPT",
  "ARGON2ID",
  "PBKDF2_SHA256",
]).annotate({ identifier: "PasswordHashingAlgorithmType" });

export type UserImportJobStatusType =
  | "Created"
  | "Pending"
  | "InProgress"
  | "Stopping"
  | "Expired"
  | "Stopped"
  | "Failed"
  | "Succeeded";

export const UserImportJobStatusType = Schema.Literals([
  "Created",
  "Pending",
  "InProgress",
  "Stopping",
  "Expired",
  "Stopped",
  "Failed",
  "Succeeded",
]).annotate({ identifier: "UserImportJobStatusType" });

export type UserImportJobType = {
  readonly JobName?: string;
  readonly JobId?: string;
  readonly UserPoolId?: string;
  readonly PreSignedUrl?: string;
  readonly CreationDate?: number;
  readonly StartDate?: number;
  readonly CompletionDate?: number;
  readonly Status?: UserImportJobStatusType;
  readonly CloudWatchLogsRoleArn?: string;
  readonly ImportedUsers?: number;
  readonly SkippedUsers?: number;
  readonly FailedUsers?: number;
  readonly CompletionMessage?: string;
  readonly PasswordHashingAlgorithm?: PasswordHashingAlgorithmType;
};

export const UserImportJobType = Schema.Struct({
  JobName: Schema.optionalKey(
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
  JobId: Schema.optionalKey(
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
          new globalThis.RegExp("^import-[0-9a-zA-Z-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^import-[0-9a-zA-Z-]+$",
        }),
      ),
  ),
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  PreSignedUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StartDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CompletionDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Status: Schema.optionalKey(UserImportJobStatusType),
  CloudWatchLogsRoleArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  ImportedUsers: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  SkippedUsers: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedUsers: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CompletionMessage: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]+$",
        }),
      ),
  ),
  PasswordHashingAlgorithm: Schema.optionalKey(PasswordHashingAlgorithmType),
}).annotate({ identifier: "UserImportJobType" });

export type PasswordPolicyType = {
  readonly MinimumLength?: number;
  readonly RequireUppercase?: boolean;
  readonly RequireLowercase?: boolean;
  readonly RequireNumbers?: boolean;
  readonly RequireSymbols?: boolean;
  readonly PasswordHistorySize?: number;
  readonly TemporaryPasswordValidityDays?: number;
};

export const PasswordPolicyType = Schema.Struct({
  MinimumLength: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(6).annotate({
          expected: "a value greater than or equal to 6",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
  ),
  RequireUppercase: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  RequireLowercase: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  RequireNumbers: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  RequireSymbols: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  PasswordHistorySize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
  ),
  TemporaryPasswordValidityDays: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
  ),
}).annotate({ identifier: "PasswordPolicyType" });

export type SignInPolicyType = {
  readonly AllowedFirstAuthFactors?: globalThis.ReadonlyArray<AuthFactorType>;
};

export const SignInPolicyType = Schema.Struct({
  AllowedFirstAuthFactors: Schema.optionalKey(
    Schema.Array(AuthFactorType)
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
}).annotate({ identifier: "SignInPolicyType" });

export type UserPoolPolicyType = {
  readonly PasswordPolicy?: PasswordPolicyType;
  readonly SignInPolicy?: SignInPolicyType;
};

export const UserPoolPolicyType = Schema.Struct({
  PasswordPolicy: Schema.optionalKey(PasswordPolicyType),
  SignInPolicy: Schema.optionalKey(SignInPolicyType),
}).annotate({ identifier: "UserPoolPolicyType" });

export type DeletionProtectionType = "ACTIVE" | "INACTIVE";

export const DeletionProtectionType = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
]).annotate({ identifier: "DeletionProtectionType" });

export type PreTokenGenerationLambdaVersionType = "V1_0" | "V2_0" | "V3_0";

export const PreTokenGenerationLambdaVersionType = Schema.Literals([
  "V1_0",
  "V2_0",
  "V3_0",
]).annotate({ identifier: "PreTokenGenerationLambdaVersionType" });

export type PreTokenGenerationVersionConfigType = {
  readonly LambdaVersion: PreTokenGenerationLambdaVersionType;
  readonly LambdaArn: string;
};

export const PreTokenGenerationVersionConfigType = Schema.Struct({
  LambdaVersion: PreTokenGenerationLambdaVersionType,
  LambdaArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
}).annotate({ identifier: "PreTokenGenerationVersionConfigType" });

export type CustomSMSSenderLambdaVersionType = "V1_0";

export const CustomSMSSenderLambdaVersionType = Schema.Literal("V1_0").annotate(
  { identifier: "CustomSMSSenderLambdaVersionType" },
);

export type CustomSMSLambdaVersionConfigType = {
  readonly LambdaVersion: CustomSMSSenderLambdaVersionType;
  readonly LambdaArn: string;
};

export const CustomSMSLambdaVersionConfigType = Schema.Struct({
  LambdaVersion: CustomSMSSenderLambdaVersionType,
  LambdaArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
}).annotate({ identifier: "CustomSMSLambdaVersionConfigType" });

export type CustomEmailSenderLambdaVersionType = "V1_0";

export const CustomEmailSenderLambdaVersionType = Schema.Literal(
  "V1_0",
).annotate({ identifier: "CustomEmailSenderLambdaVersionType" });

export type CustomEmailLambdaVersionConfigType = {
  readonly LambdaVersion: CustomEmailSenderLambdaVersionType;
  readonly LambdaArn: string;
};

export const CustomEmailLambdaVersionConfigType = Schema.Struct({
  LambdaVersion: CustomEmailSenderLambdaVersionType,
  LambdaArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
}).annotate({ identifier: "CustomEmailLambdaVersionConfigType" });

export type InboundFederationLambdaVersionType = "V1_0";

export const InboundFederationLambdaVersionType = Schema.Literal(
  "V1_0",
).annotate({ identifier: "InboundFederationLambdaVersionType" });

export type InboundFederationLambdaType = {
  readonly LambdaVersion: InboundFederationLambdaVersionType;
  readonly LambdaArn: string;
};

export const InboundFederationLambdaType = Schema.Struct({
  LambdaVersion: InboundFederationLambdaVersionType,
  LambdaArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
}).annotate({ identifier: "InboundFederationLambdaType" });

export type LambdaConfigType = {
  readonly PreSignUp?: string;
  readonly CustomMessage?: string;
  readonly PostConfirmation?: string;
  readonly PreAuthentication?: string;
  readonly PostAuthentication?: string;
  readonly DefineAuthChallenge?: string;
  readonly CreateAuthChallenge?: string;
  readonly VerifyAuthChallengeResponse?: string;
  readonly PreTokenGeneration?: string;
  readonly UserMigration?: string;
  readonly PreTokenGenerationConfig?: PreTokenGenerationVersionConfigType;
  readonly CustomSMSSender?: CustomSMSLambdaVersionConfigType;
  readonly CustomEmailSender?: CustomEmailLambdaVersionConfigType;
  readonly KMSKeyID?: string;
  readonly InboundFederation?: InboundFederationLambdaType;
};

export const LambdaConfigType = Schema.Struct({
  PreSignUp: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  CustomMessage: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  PostConfirmation: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  PreAuthentication: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  PostAuthentication: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  DefineAuthChallenge: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  CreateAuthChallenge: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  VerifyAuthChallengeResponse: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  PreTokenGeneration: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  UserMigration: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  PreTokenGenerationConfig: Schema.optionalKey(
    PreTokenGenerationVersionConfigType,
  ),
  CustomSMSSender: Schema.optionalKey(CustomSMSLambdaVersionConfigType),
  CustomEmailSender: Schema.optionalKey(CustomEmailLambdaVersionConfigType),
  KMSKeyID: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  InboundFederation: Schema.optionalKey(InboundFederationLambdaType),
}).annotate({ identifier: "LambdaConfigType" });

export type VerifiedAttributeType = "phone_number" | "email";

export const VerifiedAttributeType = Schema.Literals([
  "phone_number",
  "email",
]).annotate({ identifier: "VerifiedAttributeType" });

export type AliasAttributeType =
  | "phone_number"
  | "email"
  | "preferred_username";

export const AliasAttributeType = Schema.Literals([
  "phone_number",
  "email",
  "preferred_username",
]).annotate({ identifier: "AliasAttributeType" });

export type UsernameAttributeType = "phone_number" | "email";

export const UsernameAttributeType = Schema.Literals([
  "phone_number",
  "email",
]).annotate({ identifier: "UsernameAttributeType" });

export type DefaultEmailOptionType = "CONFIRM_WITH_LINK" | "CONFIRM_WITH_CODE";

export const DefaultEmailOptionType = Schema.Literals([
  "CONFIRM_WITH_LINK",
  "CONFIRM_WITH_CODE",
]).annotate({ identifier: "DefaultEmailOptionType" });

export type VerificationMessageTemplateType = {
  readonly SmsMessage?: string;
  readonly EmailMessage?: string;
  readonly EmailSubject?: string;
  readonly EmailMessageByLink?: string;
  readonly EmailSubjectByLink?: string;
  readonly DefaultEmailOption?: DefaultEmailOptionType;
};

export const VerificationMessageTemplateType = Schema.Struct({
  SmsMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  EmailMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  EmailSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
        }),
      ),
  ),
  EmailMessageByLink: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{##[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*##\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{##[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*##\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  EmailSubjectByLink: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
        }),
      ),
  ),
  DefaultEmailOption: Schema.optionalKey(DefaultEmailOptionType),
}).annotate({ identifier: "VerificationMessageTemplateType" });

export type UserPoolMfaType = "OFF" | "ON" | "OPTIONAL";

export const UserPoolMfaType = Schema.Literals([
  "OFF",
  "ON",
  "OPTIONAL",
]).annotate({ identifier: "UserPoolMfaType" });

export type UserAttributeUpdateSettingsType = {
  readonly AttributesRequireVerificationBeforeUpdate?: globalThis.ReadonlyArray<VerifiedAttributeType>;
};

export const UserAttributeUpdateSettingsType = Schema.Struct({
  AttributesRequireVerificationBeforeUpdate: Schema.optionalKey(
    Schema.Array(VerifiedAttributeType),
  ),
}).annotate({ identifier: "UserAttributeUpdateSettingsType" });

export type DeviceConfigurationType = {
  readonly ChallengeRequiredOnNewDevice?: boolean;
  readonly DeviceOnlyRememberedOnUserPrompt?: boolean;
};

export const DeviceConfigurationType = Schema.Struct({
  ChallengeRequiredOnNewDevice: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  DeviceOnlyRememberedOnUserPrompt: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "DeviceConfigurationType" });

export type EmailSendingAccountType = "COGNITO_DEFAULT" | "DEVELOPER";

export const EmailSendingAccountType = Schema.Literals([
  "COGNITO_DEFAULT",
  "DEVELOPER",
]).annotate({ identifier: "EmailSendingAccountType" });

export type EmailConfigurationType = {
  readonly SourceArn?: string;
  readonly ReplyToEmailAddress?: string;
  readonly EmailSendingAccount?: EmailSendingAccountType;
  readonly From?: string;
  readonly ConfigurationSet?: string;
};

export const EmailConfigurationType = Schema.Struct({
  SourceArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  ReplyToEmailAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+@[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+@[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  ),
  EmailSendingAccount: Schema.optionalKey(EmailSendingAccountType),
  From: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  ConfigurationSet: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "EmailConfigurationType" });

export type EumsSmsConfigurationType = {
  readonly CallerArn: string;
  readonly ExternalId?: string;
  readonly OriginationIdentity?: string;
  readonly ConfigurationSetName?: string;
  readonly InEntityId?: string;
  readonly InTemplateId?: string;
  readonly Region?: string;
};

export const EumsSmsConfigurationType = Schema.Struct({
  CallerArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
  ExternalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  OriginationIdentity: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  ConfigurationSetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  InEntityId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  InTemplateId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EumsSmsConfigurationType" });

export type SmsConfigurationType = {
  readonly SnsCallerArn?: string;
  readonly ExternalId?: string;
  readonly SnsRegion?: string;
  readonly EumsSms?: EumsSmsConfigurationType;
};

export const SmsConfigurationType = Schema.Struct({
  SnsCallerArn: Schema.optionalKey(
    Schema.String.annotate({ default: "" })
      .check(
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
          new globalThis.RegExp(
            "^(arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?)?$",
        }),
      ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  SnsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  EumsSms: Schema.optionalKey(EumsSmsConfigurationType),
}).annotate({ identifier: "SmsConfigurationType" });

export type UserPoolTagsType = { readonly [x: string]: string };

export const UserPoolTagsType = Schema.Record(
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
    identifier: "UserPoolTagsType",
  }),
);

export type MessageTemplateType = {
  readonly SMSMessage?: string;
  readonly EmailMessage?: string;
  readonly EmailSubject?: string;
};

export const MessageTemplateType = Schema.Struct({
  SMSMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^", "u")).annotate({
          expected: "a string matching the RegExp ^",
        }),
      ),
  ),
  EmailMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  EmailSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
        }),
      ),
  ),
}).annotate({ identifier: "MessageTemplateType" });

export type AdminCreateUserConfigType = {
  readonly AllowAdminCreateUserOnly?: boolean;
  readonly UnusedAccountValidityDays?: number;
  readonly InviteMessageTemplate?: MessageTemplateType;
};

export const AdminCreateUserConfigType = Schema.Struct({
  AllowAdminCreateUserOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  UnusedAccountValidityDays: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
  ),
  InviteMessageTemplate: Schema.optionalKey(MessageTemplateType),
}).annotate({ identifier: "AdminCreateUserConfigType" });

export type AdvancedSecurityModeType = "OFF" | "AUDIT" | "ENFORCED";

export const AdvancedSecurityModeType = Schema.Literals([
  "OFF",
  "AUDIT",
  "ENFORCED",
]).annotate({ identifier: "AdvancedSecurityModeType" });

export type AdvancedSecurityEnabledModeType = "AUDIT" | "ENFORCED";

export const AdvancedSecurityEnabledModeType = Schema.Literals([
  "AUDIT",
  "ENFORCED",
]).annotate({ identifier: "AdvancedSecurityEnabledModeType" });

export type AdvancedSecurityAdditionalFlowsType = {
  readonly CustomAuthMode?: AdvancedSecurityEnabledModeType;
};

export const AdvancedSecurityAdditionalFlowsType = Schema.Struct({
  CustomAuthMode: Schema.optionalKey(AdvancedSecurityEnabledModeType),
}).annotate({ identifier: "AdvancedSecurityAdditionalFlowsType" });

export type UserPoolAddOnsType = {
  readonly AdvancedSecurityMode: AdvancedSecurityModeType;
  readonly AdvancedSecurityAdditionalFlows?: AdvancedSecurityAdditionalFlowsType;
};

export const UserPoolAddOnsType = Schema.Struct({
  AdvancedSecurityMode: AdvancedSecurityModeType,
  AdvancedSecurityAdditionalFlows: Schema.optionalKey(
    AdvancedSecurityAdditionalFlowsType,
  ),
}).annotate({ identifier: "UserPoolAddOnsType" });

export type UsernameConfigurationType = { readonly CaseSensitive: boolean };

export const UsernameConfigurationType = Schema.Struct({
  CaseSensitive: Schema.Boolean,
}).annotate({ identifier: "UsernameConfigurationType" });

export type RecoveryOptionNameType =
  | "verified_email"
  | "verified_phone_number"
  | "admin_only";

export const RecoveryOptionNameType = Schema.Literals([
  "verified_email",
  "verified_phone_number",
  "admin_only",
]).annotate({ identifier: "RecoveryOptionNameType" });

export type RecoveryOptionType = {
  readonly Priority: number;
  readonly Name: RecoveryOptionNameType;
};

export const RecoveryOptionType = Schema.Struct({
  Priority: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
  Name: RecoveryOptionNameType,
}).annotate({ identifier: "RecoveryOptionType" });

export type AccountRecoverySettingType = {
  readonly RecoveryMechanisms?: globalThis.ReadonlyArray<RecoveryOptionType>;
};

export const AccountRecoverySettingType = Schema.Struct({
  RecoveryMechanisms: Schema.optionalKey(
    Schema.Array(RecoveryOptionType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
}).annotate({ identifier: "AccountRecoverySettingType" });

export type UserPoolTierType = "LITE" | "ESSENTIALS" | "PLUS";

export const UserPoolTierType = Schema.Literals([
  "LITE",
  "ESSENTIALS",
  "PLUS",
]).annotate({ identifier: "UserPoolTierType" });

export type EncryptionKeyType = "AWS_OWNED_KEY" | "CUSTOMER_MANAGED_KEY";

export const EncryptionKeyType = Schema.Literals([
  "AWS_OWNED_KEY",
  "CUSTOMER_MANAGED_KEY",
]).annotate({ identifier: "EncryptionKeyType" });

export type KeyConfigurationType = {
  readonly KeyType?: EncryptionKeyType;
  readonly KmsKeyArn?: string;
};

export const KeyConfigurationType = Schema.Struct({
  KeyType: Schema.optionalKey(EncryptionKeyType),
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
}).annotate({ identifier: "KeyConfigurationType" });

export type IssuerType = "ORIGINAL" | "UPDATED";

export const IssuerType = Schema.Literals(["ORIGINAL", "UPDATED"]).annotate({
  identifier: "IssuerType",
});

export type IssuerConfigurationType = { readonly Type?: IssuerType };

export const IssuerConfigurationType = Schema.Struct({
  Type: Schema.optionalKey(IssuerType),
}).annotate({ identifier: "IssuerConfigurationType" });

export type AcrLevelConfigType = { readonly AcrValue: string };

export const AcrLevelConfigType = Schema.Struct({
  AcrValue: Schema.String.check(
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
        new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
}).annotate({ identifier: "AcrLevelConfigType" });

export type AcrConfigurationType = { readonly [x: string]: AcrLevelConfigType };

export const AcrConfigurationType = Schema.Record(
  Schema.String,
  AcrLevelConfigType,
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^Level[1-4]$", "u")).annotate({
          expected: "a string matching the RegExp ^Level[1-4]$",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "AcrConfigurationType",
    }),
  );

export type StatusType = "Enabled" | "Disabled";

export const StatusType = Schema.Literals(["Enabled", "Disabled"]).annotate({
  identifier: "StatusType",
});

export type UserPoolType = {
  readonly Id?: string;
  readonly Name?: string;
  readonly Policies?: UserPoolPolicyType;
  readonly DeletionProtection?: DeletionProtectionType;
  readonly LambdaConfig?: LambdaConfigType;
  readonly Status?: StatusType;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
  readonly SchemaAttributes?: globalThis.ReadonlyArray<SchemaAttributeType>;
  readonly AutoVerifiedAttributes?: globalThis.ReadonlyArray<VerifiedAttributeType>;
  readonly AliasAttributes?: globalThis.ReadonlyArray<AliasAttributeType>;
  readonly UsernameAttributes?: globalThis.ReadonlyArray<UsernameAttributeType>;
  readonly SmsVerificationMessage?: string;
  readonly EmailVerificationMessage?: string;
  readonly EmailVerificationSubject?: string;
  readonly VerificationMessageTemplate?: VerificationMessageTemplateType;
  readonly SmsAuthenticationMessage?: string;
  readonly UserAttributeUpdateSettings?: UserAttributeUpdateSettingsType;
  readonly MfaConfiguration?: UserPoolMfaType;
  readonly DeviceConfiguration?: DeviceConfigurationType;
  readonly EstimatedNumberOfUsers?: number;
  readonly EmailConfiguration?: EmailConfigurationType;
  readonly SmsConfiguration?: SmsConfigurationType;
  readonly UserPoolTags?: UserPoolTagsType;
  readonly SmsConfigurationFailure?: string;
  readonly EmailConfigurationFailure?: string;
  readonly Domain?: string;
  readonly CustomDomain?: string;
  readonly AdminCreateUserConfig?: AdminCreateUserConfigType;
  readonly UserPoolAddOns?: UserPoolAddOnsType;
  readonly UsernameConfiguration?: UsernameConfigurationType;
  readonly Arn?: string;
  readonly AccountRecoverySetting?: AccountRecoverySettingType;
  readonly UserPoolTier?: UserPoolTierType;
  readonly KeyConfiguration?: KeyConfigurationType;
  readonly IssuerConfiguration?: IssuerConfigurationType;
  readonly AcrConfiguration?: AcrConfigurationType;
};

export const UserPoolType = Schema.Struct({
  Id: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
  Policies: Schema.optionalKey(UserPoolPolicyType),
  DeletionProtection: Schema.optionalKey(DeletionProtectionType),
  LambdaConfig: Schema.optionalKey(LambdaConfigType),
  Status: Schema.optionalKey(StatusType),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  SchemaAttributes: Schema.optionalKey(
    Schema.Array(SchemaAttributeType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  AutoVerifiedAttributes: Schema.optionalKey(
    Schema.Array(VerifiedAttributeType),
  ),
  AliasAttributes: Schema.optionalKey(Schema.Array(AliasAttributeType)),
  UsernameAttributes: Schema.optionalKey(Schema.Array(UsernameAttributeType)),
  SmsVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  EmailVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  EmailVerificationSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
        }),
      ),
  ),
  VerificationMessageTemplate: Schema.optionalKey(
    VerificationMessageTemplateType,
  ),
  SmsAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  UserAttributeUpdateSettings: Schema.optionalKey(
    UserAttributeUpdateSettingsType,
  ),
  MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
  DeviceConfiguration: Schema.optionalKey(DeviceConfigurationType),
  EstimatedNumberOfUsers: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EmailConfiguration: Schema.optionalKey(EmailConfigurationType),
  SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
  UserPoolTags: Schema.optionalKey(UserPoolTagsType),
  SmsConfigurationFailure: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  EmailConfigurationFailure: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
            "^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
        }),
      ),
  ),
  CustomDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
            "^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
        }),
      ),
  ),
  AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfigType),
  UserPoolAddOns: Schema.optionalKey(UserPoolAddOnsType),
  UsernameConfiguration: Schema.optionalKey(UsernameConfigurationType),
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  AccountRecoverySetting: Schema.optionalKey(AccountRecoverySettingType),
  UserPoolTier: Schema.optionalKey(UserPoolTierType),
  KeyConfiguration: Schema.optionalKey(KeyConfigurationType),
  IssuerConfiguration: Schema.optionalKey(IssuerConfigurationType),
  AcrConfiguration: Schema.optionalKey(AcrConfigurationType),
}).annotate({ identifier: "UserPoolType" });

export type TimeUnitsType = "seconds" | "minutes" | "hours" | "days";

export const TimeUnitsType = Schema.Literals([
  "seconds",
  "minutes",
  "hours",
  "days",
]).annotate({ identifier: "TimeUnitsType" });

export type TokenValidityUnitsType = {
  readonly AccessToken?: TimeUnitsType;
  readonly IdToken?: TimeUnitsType;
  readonly RefreshToken?: TimeUnitsType;
};

export const TokenValidityUnitsType = Schema.Struct({
  AccessToken: Schema.optionalKey(TimeUnitsType),
  IdToken: Schema.optionalKey(TimeUnitsType),
  RefreshToken: Schema.optionalKey(TimeUnitsType),
}).annotate({ identifier: "TokenValidityUnitsType" });

export type ExplicitAuthFlowsType =
  | "ADMIN_NO_SRP_AUTH"
  | "CUSTOM_AUTH_FLOW_ONLY"
  | "USER_PASSWORD_AUTH"
  | "ALLOW_ADMIN_USER_PASSWORD_AUTH"
  | "ALLOW_CUSTOM_AUTH"
  | "ALLOW_USER_PASSWORD_AUTH"
  | "ALLOW_USER_SRP_AUTH"
  | "ALLOW_REFRESH_TOKEN_AUTH"
  | "ALLOW_USER_AUTH";

export const ExplicitAuthFlowsType = Schema.Literals([
  "ADMIN_NO_SRP_AUTH",
  "CUSTOM_AUTH_FLOW_ONLY",
  "USER_PASSWORD_AUTH",
  "ALLOW_ADMIN_USER_PASSWORD_AUTH",
  "ALLOW_CUSTOM_AUTH",
  "ALLOW_USER_PASSWORD_AUTH",
  "ALLOW_USER_SRP_AUTH",
  "ALLOW_REFRESH_TOKEN_AUTH",
  "ALLOW_USER_AUTH",
]).annotate({ identifier: "ExplicitAuthFlowsType" });

export type OAuthFlowType = "code" | "implicit" | "client_credentials";

export const OAuthFlowType = Schema.Literals([
  "code",
  "implicit",
  "client_credentials",
]).annotate({ identifier: "OAuthFlowType" });

export type AnalyticsConfigurationType = {
  readonly ApplicationId?: string;
  readonly ApplicationArn?: string;
  readonly RoleArn?: string;
  readonly ExternalId?: string;
  readonly UserDataShared?: boolean;
};

export const AnalyticsConfigurationType = Schema.Struct({
  ApplicationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-fA-F]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-fA-F]+$",
      }),
    ),
  ),
  ApplicationArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  UserDataShared: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "AnalyticsConfigurationType" });

export type PreventUserExistenceErrorTypes = "LEGACY" | "ENABLED";

export const PreventUserExistenceErrorTypes = Schema.Literals([
  "LEGACY",
  "ENABLED",
]).annotate({ identifier: "PreventUserExistenceErrorTypes" });

export type FeatureType = "ENABLED" | "DISABLED";

export const FeatureType = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "FeatureType",
});

export type RefreshTokenRotationType = {
  readonly Feature: FeatureType;
  readonly RetryGracePeriodSeconds?: number;
};

export const RefreshTokenRotationType = Schema.Struct({
  Feature: FeatureType,
  RetryGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
  ),
}).annotate({ identifier: "RefreshTokenRotationType" });

export type UserPoolClientType = {
  readonly UserPoolId?: string;
  readonly ClientName?: string;
  readonly ClientId?: string;
  readonly ClientSecret?: string;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
  readonly RefreshTokenValidity?: number;
  readonly AccessTokenValidity?: number;
  readonly IdTokenValidity?: number;
  readonly TokenValidityUnits?: TokenValidityUnitsType;
  readonly ReadAttributes?: globalThis.ReadonlyArray<string>;
  readonly WriteAttributes?: globalThis.ReadonlyArray<string>;
  readonly ExplicitAuthFlows?: globalThis.ReadonlyArray<ExplicitAuthFlowsType>;
  readonly SupportedIdentityProviders?: globalThis.ReadonlyArray<string>;
  readonly CallbackURLs?: globalThis.ReadonlyArray<string>;
  readonly LogoutURLs?: globalThis.ReadonlyArray<string>;
  readonly DefaultRedirectURI?: string;
  readonly AllowedOAuthFlows?: globalThis.ReadonlyArray<OAuthFlowType>;
  readonly AllowedOAuthScopes?: globalThis.ReadonlyArray<string>;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AnalyticsConfiguration?: AnalyticsConfigurationType;
  readonly PreventUserExistenceErrors?: PreventUserExistenceErrorTypes;
  readonly EnableTokenRevocation?: boolean;
  readonly EnablePropagateAdditionalUserContextData?: boolean;
  readonly AuthSessionValidity?: number;
  readonly RefreshTokenRotation?: RefreshTokenRotationType;
};

export const UserPoolClientType = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  ClientName: Schema.optionalKey(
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
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(24).annotate({
          expected: "a string with at least 24 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  RefreshTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(315360000).annotate({
          expected: "a value less than or equal to 315360000",
        }),
      ),
  ),
  AccessTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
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
  IdTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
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
  TokenValidityUnits: Schema.optionalKey(TokenValidityUnitsType),
  ReadAttributes: Schema.optionalKey(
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
  WriteAttributes: Schema.optionalKey(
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
  ExplicitAuthFlows: Schema.optionalKey(Schema.Array(ExplicitAuthFlowsType)),
  SupportedIdentityProviders: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp(
              "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
          }),
        ),
    ),
  ),
  CallbackURLs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
            new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  LogoutURLs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
            new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  DefaultRedirectURI: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  AllowedOAuthFlows: Schema.optionalKey(
    Schema.Array(OAuthFlowType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  AllowedOAuthScopes: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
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
  AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(Schema.Boolean),
  AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfigurationType),
  PreventUserExistenceErrors: Schema.optionalKey(
    PreventUserExistenceErrorTypes,
  ),
  EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
  EnablePropagateAdditionalUserContextData: Schema.optionalKey(Schema.Boolean),
  AuthSessionValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(15).annotate({
          expected: "a value less than or equal to 15",
        }),
      ),
  ),
  RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotationType),
}).annotate({ identifier: "UserPoolClientType" });

export type SecurityPolicyType = "TLS_V1" | "TLS_V1_2_2021" | "TLS_V1_3_2025";

export const SecurityPolicyType = Schema.Literals([
  "TLS_V1",
  "TLS_V1_2_2021",
  "TLS_V1_3_2025",
]).annotate({ identifier: "SecurityPolicyType" });

export type CustomDomainConfigType = {
  readonly CertificateArn: string;
  readonly SecurityPolicy?: SecurityPolicyType;
};

export const CustomDomainConfigType = Schema.Struct({
  CertificateArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
  SecurityPolicy: Schema.optionalKey(SecurityPolicyType),
}).annotate({ identifier: "CustomDomainConfigType" });

export type FailoverType = {
  readonly SecondaryRegion: string;
  readonly PrimaryRoute53HealthCheckId: string;
};

export const FailoverType = Schema.Struct({
  SecondaryRegion: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  PrimaryRoute53HealthCheckId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
}).annotate({ identifier: "FailoverType" });

export type RoutingType = { readonly Failover?: FailoverType };

export const RoutingType = Schema.Struct({
  Failover: Schema.optionalKey(FailoverType),
}).annotate({ identifier: "RoutingType" });

export type ReplicaStatusType = "CREATING" | "ACTIVE" | "INACTIVE" | "DELETING";

export const ReplicaStatusType = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "INACTIVE",
  "DELETING",
]).annotate({ identifier: "ReplicaStatusType" });

export type ReplicaRoleType = "PRIMARY" | "SECONDARY";

export const ReplicaRoleType = Schema.Literals([
  "PRIMARY",
  "SECONDARY",
]).annotate({ identifier: "ReplicaRoleType" });

export type UserPoolReplicaType = {
  readonly RegionName?: string;
  readonly Status?: ReplicaStatusType;
  readonly Role?: ReplicaRoleType;
  readonly UserPoolArn?: string;
};

export const UserPoolReplicaType = Schema.Struct({
  RegionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ReplicaStatusType),
  Role: Schema.optionalKey(ReplicaRoleType),
  UserPoolArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
}).annotate({ identifier: "UserPoolReplicaType" });

export type EventFilterType = "SIGN_IN" | "PASSWORD_CHANGE" | "SIGN_UP";

export const EventFilterType = Schema.Literals([
  "SIGN_IN",
  "PASSWORD_CHANGE",
  "SIGN_UP",
]).annotate({ identifier: "EventFilterType" });

export type CompromisedCredentialsEventActionType = "BLOCK" | "NO_ACTION";

export const CompromisedCredentialsEventActionType = Schema.Literals([
  "BLOCK",
  "NO_ACTION",
]).annotate({ identifier: "CompromisedCredentialsEventActionType" });

export type CompromisedCredentialsActionsType = {
  readonly EventAction: CompromisedCredentialsEventActionType;
};

export const CompromisedCredentialsActionsType = Schema.Struct({
  EventAction: CompromisedCredentialsEventActionType,
}).annotate({ identifier: "CompromisedCredentialsActionsType" });

export type CompromisedCredentialsRiskConfigurationType = {
  readonly EventFilter?: globalThis.ReadonlyArray<EventFilterType>;
  readonly Actions: CompromisedCredentialsActionsType;
};

export const CompromisedCredentialsRiskConfigurationType = Schema.Struct({
  EventFilter: Schema.optionalKey(Schema.Array(EventFilterType)),
  Actions: CompromisedCredentialsActionsType,
}).annotate({ identifier: "CompromisedCredentialsRiskConfigurationType" });

export type NotifyEmailType = {
  readonly Subject: string;
  readonly HtmlBody?: string;
  readonly TextBody?: string;
};

export const NotifyEmailType = Schema.Struct({
  Subject: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(140).annotate({
        expected: "a string with at most 140 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
      }),
    ),
  HtmlBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+$",
        }),
      ),
  ),
  TextBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]+$",
        }),
      ),
  ),
}).annotate({ identifier: "NotifyEmailType" });

export type NotifyConfigurationType = {
  readonly From?: string;
  readonly ReplyTo?: string;
  readonly SourceArn: string;
  readonly BlockEmail?: NotifyEmailType;
  readonly NoActionEmail?: NotifyEmailType;
  readonly MfaEmail?: NotifyEmailType;
};

export const NotifyConfigurationType = Schema.Struct({
  From: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  ReplyTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  SourceArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
  BlockEmail: Schema.optionalKey(NotifyEmailType),
  NoActionEmail: Schema.optionalKey(NotifyEmailType),
  MfaEmail: Schema.optionalKey(NotifyEmailType),
}).annotate({ identifier: "NotifyConfigurationType" });

export type AccountTakeoverEventActionType =
  | "BLOCK"
  | "MFA_IF_CONFIGURED"
  | "MFA_REQUIRED"
  | "NO_ACTION";

export const AccountTakeoverEventActionType = Schema.Literals([
  "BLOCK",
  "MFA_IF_CONFIGURED",
  "MFA_REQUIRED",
  "NO_ACTION",
]).annotate({ identifier: "AccountTakeoverEventActionType" });

export type AccountTakeoverActionType = {
  readonly Notify: boolean;
  readonly EventAction: AccountTakeoverEventActionType;
};

export const AccountTakeoverActionType = Schema.Struct({
  Notify: Schema.Boolean.annotate({ default: false }),
  EventAction: AccountTakeoverEventActionType,
}).annotate({ identifier: "AccountTakeoverActionType" });

export type AccountTakeoverActionsType = {
  readonly LowAction?: AccountTakeoverActionType;
  readonly MediumAction?: AccountTakeoverActionType;
  readonly HighAction?: AccountTakeoverActionType;
};

export const AccountTakeoverActionsType = Schema.Struct({
  LowAction: Schema.optionalKey(AccountTakeoverActionType),
  MediumAction: Schema.optionalKey(AccountTakeoverActionType),
  HighAction: Schema.optionalKey(AccountTakeoverActionType),
}).annotate({ identifier: "AccountTakeoverActionsType" });

export type AccountTakeoverRiskConfigurationType = {
  readonly NotifyConfiguration?: NotifyConfigurationType;
  readonly Actions: AccountTakeoverActionsType;
};

export const AccountTakeoverRiskConfigurationType = Schema.Struct({
  NotifyConfiguration: Schema.optionalKey(NotifyConfigurationType),
  Actions: AccountTakeoverActionsType,
}).annotate({ identifier: "AccountTakeoverRiskConfigurationType" });

export type RiskExceptionConfigurationType = {
  readonly BlockedIPRangeList?: globalThis.ReadonlyArray<string>;
  readonly SkippedIPRangeList?: globalThis.ReadonlyArray<string>;
};

export const RiskExceptionConfigurationType = Schema.Struct({
  BlockedIPRangeList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  SkippedIPRangeList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
}).annotate({ identifier: "RiskExceptionConfigurationType" });

export type RiskConfigurationType = {
  readonly UserPoolId?: string;
  readonly ClientId?: string;
  readonly CompromisedCredentialsRiskConfiguration?: CompromisedCredentialsRiskConfigurationType;
  readonly AccountTakeoverRiskConfiguration?: AccountTakeoverRiskConfigurationType;
  readonly RiskExceptionConfiguration?: RiskExceptionConfigurationType;
  readonly LastModifiedDate?: number;
};

export const RiskConfigurationType = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  CompromisedCredentialsRiskConfiguration: Schema.optionalKey(
    CompromisedCredentialsRiskConfigurationType,
  ),
  AccountTakeoverRiskConfiguration: Schema.optionalKey(
    AccountTakeoverRiskConfigurationType,
  ),
  RiskExceptionConfiguration: Schema.optionalKey(
    RiskExceptionConfigurationType,
  ),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "RiskConfigurationType" });

export type DomainStatusType =
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "ACTIVE"
  | "FAILED";

export const DomainStatusType = Schema.Literals([
  "CREATING",
  "DELETING",
  "UPDATING",
  "ACTIVE",
  "FAILED",
]).annotate({ identifier: "DomainStatusType" });

export type DomainDescriptionType = {
  readonly UserPoolId?: string;
  readonly AWSAccountId?: string;
  readonly Domain?: string;
  readonly S3Bucket?: string;
  readonly CloudFrontDistribution?: string;
  readonly Version?: string;
  readonly Status?: DomainStatusType;
  readonly CustomDomainConfig?: CustomDomainConfigType;
  readonly ManagedLoginVersion?: number;
  readonly Routing?: RoutingType;
};

export const DomainDescriptionType = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  AWSAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9]+$",
        }),
      ),
  ),
  Domain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
            "^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
        }),
      ),
  ),
  S3Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*(?<!\\.)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9A-Za-z\\.\\-_]*(?<!\\.)$",
        }),
      ),
  ),
  CloudFrontDistribution: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(DomainStatusType),
  CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
  ManagedLoginVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Routing: Schema.optionalKey(RoutingType),
}).annotate({ identifier: "DomainDescriptionType" });

export type CodeDeliveryDetailsType = {
  readonly Destination?: string;
  readonly DeliveryMedium?: DeliveryMediumType;
  readonly AttributeName?: string;
};

export const CodeDeliveryDetailsType = Schema.Struct({
  Destination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  DeliveryMedium: Schema.optionalKey(DeliveryMediumType),
  AttributeName: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
        }),
      ),
  ),
}).annotate({ identifier: "CodeDeliveryDetailsType" });

export type ClientAuthenticationResultType = {
  readonly AccessToken?: string;
  readonly ExpiresIn?: number;
  readonly TokenType?: string;
};

export const ClientAuthenticationResultType = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  ExpiresIn: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TokenType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ClientAuthenticationResultType" });

export type LogLevel = "ERROR" | "INFO";

export const LogLevel = Schema.Literals(["ERROR", "INFO"]).annotate({
  identifier: "LogLevel",
});

export type EventSourceName = "userNotification" | "userAuthEvents";

export const EventSourceName = Schema.Literals([
  "userNotification",
  "userAuthEvents",
]).annotate({ identifier: "EventSourceName" });

export type CloudWatchLogsConfigurationType = { readonly LogGroupArn?: string };

export const CloudWatchLogsConfigurationType = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
}).annotate({ identifier: "CloudWatchLogsConfigurationType" });

export type S3ConfigurationType = { readonly BucketArn?: string };

export const S3ConfigurationType = Schema.Struct({
  BucketArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:::[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:::[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
}).annotate({ identifier: "S3ConfigurationType" });

export type FirehoseConfigurationType = { readonly StreamArn?: string };

export const FirehoseConfigurationType = Schema.Struct({
  StreamArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
}).annotate({ identifier: "FirehoseConfigurationType" });

export type LogConfigurationType = {
  readonly LogLevel: LogLevel;
  readonly EventSource: EventSourceName;
  readonly CloudWatchLogsConfiguration?: CloudWatchLogsConfigurationType;
  readonly S3Configuration?: S3ConfigurationType;
  readonly FirehoseConfiguration?: FirehoseConfigurationType;
};

export const LogConfigurationType = Schema.Struct({
  LogLevel: LogLevel,
  EventSource: EventSourceName,
  CloudWatchLogsConfiguration: Schema.optionalKey(
    CloudWatchLogsConfigurationType,
  ),
  S3Configuration: Schema.optionalKey(S3ConfigurationType),
  FirehoseConfiguration: Schema.optionalKey(FirehoseConfigurationType),
}).annotate({ identifier: "LogConfigurationType" });

export type LogDeliveryConfigurationType = {
  readonly UserPoolId: string;
  readonly LogConfigurations: globalThis.ReadonlyArray<LogConfigurationType>;
};

export const LogDeliveryConfigurationType = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  LogConfigurations: Schema.Array(LogConfigurationType)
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
}).annotate({ identifier: "LogDeliveryConfigurationType" });

export type LimitClass = "API_CATEGORY";

export const LimitClass = Schema.Literal("API_CATEGORY").annotate({
  identifier: "LimitClass",
});

export type StringToStringMapType = { readonly [x: string]: string };

export const StringToStringMapType = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "StringToStringMapType",
  }),
);

export type LimitDefinitionType = {
  readonly LimitClass: LimitClass;
  readonly Attributes: StringToStringMapType;
};

export const LimitDefinitionType = Schema.Struct({
  LimitClass: LimitClass,
  Attributes: StringToStringMapType,
}).annotate({ identifier: "LimitDefinitionType" });

export type LimitType = {
  readonly LimitDefinition: LimitDefinitionType;
  readonly ProvisionedLimitValue: number;
  readonly FreeLimitValue: number;
};

export const LimitType = Schema.Struct({
  LimitDefinition: LimitDefinitionType,
  ProvisionedLimitValue: Schema.Number.annotate({
    default: 0,
    format: "int32",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  FreeLimitValue: Schema.Number.annotate({ default: 0, format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "LimitType" });

export type UICustomizationType = {
  readonly UserPoolId?: string;
  readonly ClientId?: string;
  readonly ImageUrl?: string;
  readonly CSS?: string;
  readonly CSSVersion?: string;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
};

export const UICustomizationType = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  ImageUrl: Schema.optionalKey(Schema.String),
  CSS: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  CSSVersion: Schema.optionalKey(Schema.String),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "UICustomizationType" });

export type SmsMfaConfigType = {
  readonly SmsAuthenticationMessage?: string;
  readonly SmsConfiguration?: SmsConfigurationType;
};

export const SmsMfaConfigType = Schema.Struct({
  SmsAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
}).annotate({ identifier: "SmsMfaConfigType" });

export type SoftwareTokenMfaConfigType = { readonly Enabled?: boolean };

export const SoftwareTokenMfaConfigType = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "SoftwareTokenMfaConfigType" });

export type EmailMfaConfigType = {
  readonly Message?: string;
  readonly Subject?: string;
};

export const EmailMfaConfigType = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  Subject: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
      }),
    ),
  ),
}).annotate({ identifier: "EmailMfaConfigType" });

export type UserVerificationType = "required" | "preferred";

export const UserVerificationType = Schema.Literals([
  "required",
  "preferred",
]).annotate({ identifier: "UserVerificationType" });

export type WebAuthnFactorConfigurationType =
  | "SINGLE_FACTOR"
  | "MULTI_FACTOR_WITH_USER_VERIFICATION";

export const WebAuthnFactorConfigurationType = Schema.Literals([
  "SINGLE_FACTOR",
  "MULTI_FACTOR_WITH_USER_VERIFICATION",
]).annotate({ identifier: "WebAuthnFactorConfigurationType" });

export type WebAuthnConfigurationType = {
  readonly RelyingPartyId?: string;
  readonly UserVerification?: UserVerificationType;
  readonly FactorConfiguration?: WebAuthnFactorConfigurationType;
};

export const WebAuthnConfigurationType = Schema.Struct({
  RelyingPartyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(127).annotate({
        expected: "a string with at most 127 code points",
      }),
    ),
  ),
  UserVerification: Schema.optionalKey(UserVerificationType),
  FactorConfiguration: Schema.optionalKey(WebAuthnFactorConfigurationType),
}).annotate({ identifier: "WebAuthnConfigurationType" });

export type ProviderDescription = {
  readonly ProviderName?: string;
  readonly ProviderType?: IdentityProviderTypeType;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
};

export const ProviderDescription = Schema.Struct({
  ProviderName: Schema.optionalKey(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
        }),
      ),
  ),
  ProviderType: Schema.optionalKey(IdentityProviderTypeType),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ProviderDescription" });

export type TermsDescriptionType = {
  readonly TermsId: string;
  readonly TermsName: string;
  readonly Enforcement: TermsEnforcementType;
  readonly CreationDate: number;
  readonly LastModifiedDate: number;
};

export const TermsDescriptionType = Schema.Struct({
  TermsId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  TermsName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(terms-of-use|privacy-policy)$",
    }),
  ),
  Enforcement: TermsEnforcementType,
  CreationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  LastModifiedDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "TermsDescriptionType" });

export type UserPoolClientDescription = {
  readonly ClientId?: string;
  readonly UserPoolId?: string;
  readonly ClientName?: string;
};

export const UserPoolClientDescription = Schema.Struct({
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  ClientName: Schema.optionalKey(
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
}).annotate({ identifier: "UserPoolClientDescription" });

export type UserPoolDescriptionType = {
  readonly Id?: string;
  readonly Name?: string;
  readonly LambdaConfig?: LambdaConfigType;
  readonly Status?: StatusType;
  readonly LastModifiedDate?: number;
  readonly CreationDate?: number;
  readonly ReplicaRegions?: globalThis.ReadonlyArray<string>;
};

export const UserPoolDescriptionType = Schema.Struct({
  Id: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
  LambdaConfig: Schema.optionalKey(LambdaConfigType),
  Status: Schema.optionalKey(StatusType),
  LastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReplicaRegions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UserPoolDescriptionType" });

export type WebAuthnCredentialDescription = {
  readonly CredentialId: string;
  readonly FriendlyCredentialName: string;
  readonly RelyingPartyId: string;
  readonly AuthenticatorAttachment?: string;
  readonly AuthenticatorTransports: globalThis.ReadonlyArray<string>;
  readonly CreatedAt: number;
};

export const WebAuthnCredentialDescription = Schema.Struct({
  CredentialId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  FriendlyCredentialName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  RelyingPartyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  AuthenticatorAttachment: Schema.optionalKey(Schema.String),
  AuthenticatorTransports: Schema.Array(Schema.String),
  CreatedAt: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "WebAuthnCredentialDescription" });

export type UpdateReplicaStatusType = "ACTIVE" | "INACTIVE";

export const UpdateReplicaStatusType = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
]).annotate({ identifier: "UpdateReplicaStatusType" });

export type VerifySoftwareTokenResponseType = "SUCCESS" | "ERROR";

export const VerifySoftwareTokenResponseType = Schema.Literals([
  "SUCCESS",
  "ERROR",
]).annotate({ identifier: "VerifySoftwareTokenResponseType" });

export type AddCustomAttributesRequest = {
  readonly UserPoolId: string;
  readonly CustomAttributes: globalThis.ReadonlyArray<SchemaAttributeType>;
};

export const AddCustomAttributesRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  CustomAttributes: Schema.Array(SchemaAttributeType)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
});

export type InvalidParameterException = {
  readonly message?: string;
  readonly reasonCode?: string;
};

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  reasonCode: Schema.optionalKey(Schema.String),
});

export type OperationNotEnabledException = { readonly message?: string };

export const OperationNotEnabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UserImportInProgressException = { readonly message?: string };

export const UserImportInProgressException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NotAuthorizedException = { readonly message?: string };

export const NotAuthorizedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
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

export type AddUserPoolClientSecretRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly ClientSecret?: string;
};

export const AddUserPoolClientSecretRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(24).annotate({
          expected: "a string with at least 24 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
});

export type AddUserPoolClientSecretResponse = {
  readonly ClientSecretDescriptor?: ClientSecretDescriptorType;
};

export const AddUserPoolClientSecretResponse = Schema.Struct({
  ClientSecretDescriptor: Schema.optionalKey(ClientSecretDescriptorType),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InternalServerException = { readonly message?: string };

export const InternalServerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminAddUserToGroupRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly GroupName: string;
};

export const AdminAddUserToGroupRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
});

export type UserNotFoundException = { readonly message?: string };

export const UserNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminConfirmSignUpRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly ClientMetadata?: ClientMetadataType;
};

export const AdminConfirmSignUpRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type InvalidLambdaResponseException = { readonly message?: string };

export const InvalidLambdaResponseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyFailedAttemptsException = { readonly message?: string };

export const TooManyFailedAttemptsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnexpectedLambdaException = { readonly message?: string };

export const UnexpectedLambdaException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UserLambdaValidationException = { readonly message?: string };

export const UserLambdaValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminCreateUserRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly UserAttributes?: globalThis.ReadonlyArray<AttributeType>;
  readonly ValidationData?: globalThis.ReadonlyArray<AttributeType>;
  readonly TemporaryPassword?: string;
  readonly ForceAliasCreation?: boolean;
  readonly MessageAction?: MessageActionType;
  readonly DesiredDeliveryMediums?: globalThis.ReadonlyArray<DeliveryMediumType>;
  readonly ClientMetadata?: ClientMetadataType;
};

export const AdminCreateUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  UserAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
  ValidationData: Schema.optionalKey(Schema.Array(AttributeType)),
  TemporaryPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
  ForceAliasCreation: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  MessageAction: Schema.optionalKey(MessageActionType),
  DesiredDeliveryMediums: Schema.optionalKey(Schema.Array(DeliveryMediumType)),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type AdminCreateUserResponse = { readonly User?: UserType };

export const AdminCreateUserResponse = Schema.Struct({
  User: Schema.optionalKey(UserType),
});

export type CodeDeliveryFailureException = { readonly message?: string };

export const CodeDeliveryFailureException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidPasswordException = { readonly message?: string };

export const InvalidPasswordException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSmsRoleAccessPolicyException = { readonly message?: string };

export const InvalidSmsRoleAccessPolicyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSmsRoleTrustRelationshipException = {
  readonly message?: string;
};

export const InvalidSmsRoleTrustRelationshipException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PreconditionNotMetException = { readonly message?: string };

export const PreconditionNotMetException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedUserStateException = { readonly message?: string };

export const UnsupportedUserStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UsernameExistsException = { readonly message?: string };

export const UsernameExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminDeleteSoftwareTokenRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminDeleteSoftwareTokenRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type UserNotConfirmedException = { readonly message?: string };

export const UserNotConfirmedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminDeleteUserRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminDeleteUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AdminDeleteUserAttributesRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly UserAttributeNames: globalThis.ReadonlyArray<string>;
};

export const AdminDeleteUserAttributesRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  UserAttributeNames: Schema.Array(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
        }),
      ),
  ),
});

export type AdminDisableProviderForUserRequest = {
  readonly UserPoolId: string;
  readonly User: ProviderUserIdentifierType;
};

export const AdminDisableProviderForUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  User: ProviderUserIdentifierType,
});

export type AliasExistsException = { readonly message?: string };

export const AliasExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminDisableUserRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminDisableUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AdminEnableUserRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminEnableUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AdminForgetDeviceRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly DeviceKey: string;
};

export const AdminForgetDeviceRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
});

export type InvalidUserPoolConfigurationException = {
  readonly message?: string;
};

export const InvalidUserPoolConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminGetDeviceRequest = {
  readonly DeviceKey: string;
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminGetDeviceRequest = Schema.Struct({
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AdminGetDeviceResponse = { readonly Device: DeviceType };

export const AdminGetDeviceResponse = Schema.Struct({ Device: DeviceType });

export type AdminGetUserRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminGetUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AdminGetUserResponse = {
  readonly Username: string;
  readonly UserAttributes?: globalThis.ReadonlyArray<AttributeType>;
  readonly UserCreateDate?: number;
  readonly UserLastModifiedDate?: number;
  readonly Enabled?: boolean;
  readonly UserStatus?: UserStatusType;
  readonly MFAOptions?: globalThis.ReadonlyArray<MFAOptionType>;
  readonly PreferredMfaSetting?: string;
  readonly UserMFASettingList?: globalThis.ReadonlyArray<string>;
};

export const AdminGetUserResponse = Schema.Struct({
  Username: Schema.String.annotate({ format: "password" })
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
  UserAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
  UserCreateDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  UserLastModifiedDate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  UserStatus: Schema.optionalKey(UserStatusType),
  MFAOptions: Schema.optionalKey(Schema.Array(MFAOptionType)),
  PreferredMfaSetting: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  UserMFASettingList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ),
  ),
});

export type AdminGetUserAuthFactorsRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminGetUserAuthFactorsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AdminGetUserAuthFactorsResponse = {
  readonly Username: string;
  readonly PreferredMfaSetting?: string;
  readonly UserMFASettingList?: globalThis.ReadonlyArray<string>;
  readonly ConfiguredUserAuthFactors?: globalThis.ReadonlyArray<AuthFactorType>;
};

export const AdminGetUserAuthFactorsResponse = Schema.Struct({
  Username: Schema.String.annotate({ format: "password" })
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
  PreferredMfaSetting: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  UserMFASettingList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ),
  ),
  ConfiguredUserAuthFactors: Schema.optionalKey(
    Schema.Array(AuthFactorType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
});

export type AdminInitiateAuthRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly AuthFlow: AuthFlowType;
  readonly AuthParameters?: AuthParametersType;
  readonly ClientMetadata?: ClientMetadataType;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly ContextData?: ContextDataType;
  readonly Session?: string;
};

export const AdminInitiateAuthRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  AuthFlow: AuthFlowType,
  AuthParameters: Schema.optionalKey(AuthParametersType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  ContextData: Schema.optionalKey(ContextDataType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type AdminInitiateAuthResponse = {
  readonly ChallengeName?: ChallengeNameType;
  readonly Session?: string;
  readonly ChallengeParameters?: ChallengeParametersType;
  readonly AuthenticationResult?: AuthenticationResultType;
  readonly AvailableChallenges?: globalThis.ReadonlyArray<ChallengeNameType>;
};

export const AdminInitiateAuthResponse = Schema.Struct({
  ChallengeName: Schema.optionalKey(ChallengeNameType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  ChallengeParameters: Schema.optionalKey(ChallengeParametersType),
  AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
  AvailableChallenges: Schema.optionalKey(Schema.Array(ChallengeNameType)),
});

export type InvalidEmailRoleAccessPolicyException = {
  readonly message?: string;
};

export const InvalidEmailRoleAccessPolicyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MFAMethodNotFoundException = { readonly message?: string };

export const MFAMethodNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PasswordResetRequiredException = { readonly message?: string };

export const PasswordResetRequiredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnsupportedOperationException = { readonly message?: string };

export const UnsupportedOperationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type FeatureUnavailableInTierException = { readonly message?: string };

export const FeatureUnavailableInTierException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminLinkProviderForUserRequest = {
  readonly UserPoolId: string;
  readonly DestinationUser: ProviderUserIdentifierType;
  readonly SourceUser: ProviderUserIdentifierType;
};

export const AdminLinkProviderForUserRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  DestinationUser: ProviderUserIdentifierType,
  SourceUser: ProviderUserIdentifierType,
});

export type AdminListDevicesRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly Limit?: number;
  readonly PaginationToken?: string;
};

export const AdminListDevicesRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
  ),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type AdminListDevicesResponse = {
  readonly Devices?: globalThis.ReadonlyArray<DeviceType>;
  readonly PaginationToken?: string;
};

export const AdminListDevicesResponse = Schema.Struct({
  Devices: Schema.optionalKey(Schema.Array(DeviceType)),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type AdminListGroupsForUserRequest = {
  readonly Username: string;
  readonly UserPoolId: string;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const AdminListGroupsForUserRequest = Schema.Struct({
  Username: Schema.String.annotate({ format: "password" })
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
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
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
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type AdminListGroupsForUserResponse = {
  readonly Groups?: globalThis.ReadonlyArray<GroupType>;
  readonly NextToken?: string;
};

export const AdminListGroupsForUserResponse = Schema.Struct({
  Groups: Schema.optionalKey(Schema.Array(GroupType)),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type AdminListUserAuthEventsRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const AdminListUserAuthEventsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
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
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type AdminListUserAuthEventsResponse = {
  readonly AuthEvents?: globalThis.ReadonlyArray<AuthEventType>;
  readonly NextToken?: string;
};

export const AdminListUserAuthEventsResponse = Schema.Struct({
  AuthEvents: Schema.optionalKey(Schema.Array(AuthEventType)),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type UserPoolAddOnNotEnabledException = { readonly message?: string };

export const UserPoolAddOnNotEnabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminRemoveUserFromGroupRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly GroupName: string;
};

export const AdminRemoveUserFromGroupRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
});

export type AdminResetUserPasswordRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly ClientMetadata?: ClientMetadataType;
};

export const AdminResetUserPasswordRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type AdminRespondToAuthChallengeRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly ChallengeName: ChallengeNameType;
  readonly ChallengeResponses?: ChallengeResponsesType;
  readonly Session?: string;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly ContextData?: ContextDataType;
  readonly ClientMetadata?: ClientMetadataType;
};

export const AdminRespondToAuthChallengeRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ChallengeName: ChallengeNameType,
  ChallengeResponses: Schema.optionalKey(ChallengeResponsesType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  ContextData: Schema.optionalKey(ContextDataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type AdminRespondToAuthChallengeResponse = {
  readonly ChallengeName?: ChallengeNameType;
  readonly Session?: string;
  readonly ChallengeParameters?: ChallengeParametersType;
  readonly AuthenticationResult?: AuthenticationResultType;
  readonly AvailableChallenges?: globalThis.ReadonlyArray<ChallengeNameType>;
};

export const AdminRespondToAuthChallengeResponse = Schema.Struct({
  ChallengeName: Schema.optionalKey(ChallengeNameType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  ChallengeParameters: Schema.optionalKey(ChallengeParametersType),
  AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
  AvailableChallenges: Schema.optionalKey(Schema.Array(ChallengeNameType)),
});

export type CodeMismatchException = { readonly message?: string };

export const CodeMismatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ExpiredCodeException = { readonly message?: string };

export const ExpiredCodeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PasswordHistoryPolicyViolationException = {
  readonly message?: string;
};

export const PasswordHistoryPolicyViolationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SoftwareTokenMFANotFoundException = { readonly message?: string };

export const SoftwareTokenMFANotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AdminSetUserMFAPreferenceRequest = {
  readonly SMSMfaSettings?: SMSMfaSettingsType;
  readonly SoftwareTokenMfaSettings?: SoftwareTokenMfaSettingsType;
  readonly EmailMfaSettings?: EmailMfaSettingsType;
  readonly WebAuthnMfaSettings?: WebAuthnMfaSettingsType;
  readonly Username: string;
  readonly UserPoolId: string;
};

export const AdminSetUserMFAPreferenceRequest = Schema.Struct({
  SMSMfaSettings: Schema.optionalKey(SMSMfaSettingsType),
  SoftwareTokenMfaSettings: Schema.optionalKey(SoftwareTokenMfaSettingsType),
  EmailMfaSettings: Schema.optionalKey(EmailMfaSettingsType),
  WebAuthnMfaSettings: Schema.optionalKey(WebAuthnMfaSettingsType),
  Username: Schema.String.annotate({ format: "password" })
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
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type AdminSetUserPasswordRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly Password: string;
  readonly Permanent?: boolean;
};

export const AdminSetUserPasswordRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  Password: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  Permanent: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type AdminSetUserSettingsRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly MFAOptions: globalThis.ReadonlyArray<MFAOptionType>;
};

export const AdminSetUserSettingsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  MFAOptions: Schema.Array(MFAOptionType),
});

export type AdminUpdateAuthEventFeedbackRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly EventId: string;
  readonly FeedbackValue: FeedbackValueType;
};

export const AdminUpdateAuthEventFeedbackRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  EventId: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+-]+$",
      }),
    ),
  FeedbackValue: FeedbackValueType,
});

export type AdminUpdateDeviceStatusRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly DeviceKey: string;
  readonly DeviceRememberedStatus?: DeviceRememberedStatusType;
};

export const AdminUpdateDeviceStatusRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
  DeviceRememberedStatus: Schema.optionalKey(DeviceRememberedStatusType),
});

export type AdminUpdateUserAttributesRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly UserAttributes: globalThis.ReadonlyArray<AttributeType>;
  readonly ClientMetadata?: ClientMetadataType;
};

export const AdminUpdateUserAttributesRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  UserAttributes: Schema.Array(AttributeType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type AdminUserGlobalSignOutRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
};

export const AdminUserGlobalSignOutRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
});

export type AssociateSoftwareTokenRequest = {
  readonly AccessToken?: string;
  readonly Session?: string;
};

export const AssociateSoftwareTokenRequest = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type AssociateSoftwareTokenResponse = {
  readonly SecretCode?: string;
  readonly Session?: string;
};

export const AssociateSoftwareTokenResponse = Schema.Struct({
  SecretCode: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(16).annotate({
          expected: "a string with at least 16 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[A-Za-z0-9]+$" },
        ),
      ),
  ),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type ConcurrentModificationException = { readonly message?: string };

export const ConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ForbiddenException = { readonly message?: string };

export const ForbiddenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ChangePasswordRequest = {
  readonly PreviousPassword?: string;
  readonly ProposedPassword: string;
  readonly AccessToken: string;
};

export const ChangePasswordRequest = Schema.Struct({
  PreviousPassword: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
  ProposedPassword: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type CompleteWebAuthnRegistrationRequest = {
  readonly AccessToken: string;
  readonly Credential: Schema.Json;
};

export const CompleteWebAuthnRegistrationRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  Credential: Schema.Json.annotate({ expected: "JSON value" }),
});

export type WebAuthnChallengeNotFoundException = { readonly message?: string };

export const WebAuthnChallengeNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type WebAuthnClientMismatchException = { readonly message?: string };

export const WebAuthnClientMismatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type WebAuthnCredentialNotSupportedException = {
  readonly message?: string;
};

export const WebAuthnCredentialNotSupportedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type WebAuthnNotEnabledException = { readonly message?: string };

export const WebAuthnNotEnabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type WebAuthnOriginNotAllowedException = { readonly message?: string };

export const WebAuthnOriginNotAllowedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type WebAuthnRelyingPartyMismatchException = {
  readonly message?: string;
};

export const WebAuthnRelyingPartyMismatchException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ConfirmDeviceRequest = {
  readonly AccessToken: string;
  readonly DeviceKey: string;
  readonly DeviceSecretVerifierConfig?: DeviceSecretVerifierConfigType;
  readonly DeviceName?: string;
};

export const ConfirmDeviceRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
  DeviceSecretVerifierConfig: Schema.optionalKey(
    DeviceSecretVerifierConfigType,
  ),
  DeviceName: Schema.optionalKey(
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
});

export type ConfirmDeviceResponse = {
  readonly UserConfirmationNecessary?: boolean;
};

export const ConfirmDeviceResponse = Schema.Struct({
  UserConfirmationNecessary: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DeviceKeyExistsException = { readonly message?: string };

export const DeviceKeyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ConfirmForgotPasswordRequest = {
  readonly ClientId: string;
  readonly SecretHash?: string;
  readonly Username: string;
  readonly ConfirmationCode: string;
  readonly Password: string;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly UserContextData?: UserContextDataType;
  readonly ClientMetadata?: ClientMetadataType;
};

export const ConfirmForgotPasswordRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  SecretHash: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+=/]+$",
        }),
      ),
  ),
  Username: Schema.String.annotate({ format: "password" })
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
  ConfirmationCode: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  Password: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  UserContextData: Schema.optionalKey(UserContextDataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type ConfirmSignUpRequest = {
  readonly ClientId: string;
  readonly SecretHash?: string;
  readonly Username: string;
  readonly ConfirmationCode: string;
  readonly ForceAliasCreation?: boolean;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly UserContextData?: UserContextDataType;
  readonly ClientMetadata?: ClientMetadataType;
  readonly Session?: string;
};

export const ConfirmSignUpRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  SecretHash: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+=/]+$",
        }),
      ),
  ),
  Username: Schema.String.annotate({ format: "password" })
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
  ConfirmationCode: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ForceAliasCreation: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  UserContextData: Schema.optionalKey(UserContextDataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type ConfirmSignUpResponse = { readonly Session?: string };

export const ConfirmSignUpResponse = Schema.Struct({
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type CreateGroupRequest = {
  readonly GroupName: string;
  readonly UserPoolId: string;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly Precedence?: number;
};

export const CreateGroupRequest = Schema.Struct({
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  Precedence: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type CreateGroupResponse = { readonly Group?: GroupType };

export const CreateGroupResponse = Schema.Struct({
  Group: Schema.optionalKey(GroupType),
});

export type GroupExistsException = { readonly message?: string };

export const GroupExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateIdentityProviderRequest = {
  readonly UserPoolId: string;
  readonly ProviderName: string;
  readonly ProviderType: IdentityProviderTypeType;
  readonly ProviderDetails: ProviderDetailsType;
  readonly AttributeMapping?: AttributeMappingType;
  readonly IdpIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly AcrMapping?: AcrMappingType;
};

export const CreateIdentityProviderRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ProviderName: Schema.String.check(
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
        new globalThis.RegExp(
          "^[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+$",
      }),
    ),
  ProviderType: IdentityProviderTypeType,
  ProviderDetails: ProviderDetailsType,
  AttributeMapping: Schema.optionalKey(AttributeMappingType),
  IdpIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\s+=.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\s+=.@-]+$",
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
  AcrMapping: Schema.optionalKey(AcrMappingType),
});

export type CreateIdentityProviderResponse = {
  readonly IdentityProvider: IdentityProviderType;
};

export const CreateIdentityProviderResponse = Schema.Struct({
  IdentityProvider: IdentityProviderType,
});

export type DuplicateProviderException = { readonly message?: string };

export const DuplicateProviderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateManagedLoginBrandingRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly UseCognitoProvidedValues?: boolean;
  readonly Settings?: Schema.Json;
  readonly Assets?: globalThis.ReadonlyArray<AssetType>;
};

export const CreateManagedLoginBrandingRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  UseCognitoProvidedValues: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Settings: Schema.optionalKey(
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Assets: Schema.optionalKey(
    Schema.Array(AssetType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
  ),
});

export type CreateManagedLoginBrandingResponse = {
  readonly ManagedLoginBranding?: ManagedLoginBrandingType;
};

export const CreateManagedLoginBrandingResponse = Schema.Struct({
  ManagedLoginBranding: Schema.optionalKey(ManagedLoginBrandingType),
});

export type ManagedLoginBrandingExistsException = { readonly message?: string };

export const ManagedLoginBrandingExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateResourceServerRequest = {
  readonly UserPoolId: string;
  readonly Identifier: string;
  readonly Name: string;
  readonly Scopes?: globalThis.ReadonlyArray<ResourceServerScopeType>;
};

export const CreateResourceServerRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Identifier: Schema.String.check(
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
        new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
  Name: Schema.String.check(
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
        new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w\\s+=,.@-]+$",
      }),
    ),
  Scopes: Schema.optionalKey(
    Schema.Array(ResourceServerScopeType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type CreateResourceServerResponse = {
  readonly ResourceServer: ResourceServerType;
};

export const CreateResourceServerResponse = Schema.Struct({
  ResourceServer: ResourceServerType,
});

export type CreateTermsRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly TermsName: string;
  readonly TermsSource: TermsSourceType;
  readonly Enforcement: TermsEnforcementType;
  readonly Links?: LinksType;
};

export const CreateTermsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  TermsName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(terms-of-use|privacy-policy)$",
    }),
  ),
  TermsSource: TermsSourceType,
  Enforcement: TermsEnforcementType,
  Links: Schema.optionalKey(LinksType),
});

export type CreateTermsResponse = { readonly Terms?: TermsType };

export const CreateTermsResponse = Schema.Struct({
  Terms: Schema.optionalKey(TermsType),
});

export type TermsExistsException = { readonly message?: string };

export const TermsExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateUserImportJobRequest = {
  readonly JobName: string;
  readonly UserPoolId: string;
  readonly CloudWatchLogsRoleArn: string;
  readonly PasswordHashingAlgorithm?: PasswordHashingAlgorithmType;
};

export const CreateUserImportJobRequest = Schema.Struct({
  JobName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  CloudWatchLogsRoleArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
  PasswordHashingAlgorithm: Schema.optionalKey(PasswordHashingAlgorithmType),
});

export type CreateUserImportJobResponse = {
  readonly UserImportJob?: UserImportJobType;
};

export const CreateUserImportJobResponse = Schema.Struct({
  UserImportJob: Schema.optionalKey(UserImportJobType),
});

export type CreateUserPoolRequest = {
  readonly PoolName: string;
  readonly Policies?: UserPoolPolicyType;
  readonly DeletionProtection?: DeletionProtectionType;
  readonly LambdaConfig?: LambdaConfigType;
  readonly AutoVerifiedAttributes?: globalThis.ReadonlyArray<VerifiedAttributeType>;
  readonly AliasAttributes?: globalThis.ReadonlyArray<AliasAttributeType>;
  readonly UsernameAttributes?: globalThis.ReadonlyArray<UsernameAttributeType>;
  readonly SmsVerificationMessage?: string;
  readonly EmailVerificationMessage?: string;
  readonly EmailVerificationSubject?: string;
  readonly VerificationMessageTemplate?: VerificationMessageTemplateType;
  readonly SmsAuthenticationMessage?: string;
  readonly MfaConfiguration?: UserPoolMfaType;
  readonly UserAttributeUpdateSettings?: UserAttributeUpdateSettingsType;
  readonly DeviceConfiguration?: DeviceConfigurationType;
  readonly EmailConfiguration?: EmailConfigurationType;
  readonly SmsConfiguration?: SmsConfigurationType;
  readonly UserPoolTags?: UserPoolTagsType;
  readonly AdminCreateUserConfig?: AdminCreateUserConfigType;
  readonly Schema?: globalThis.ReadonlyArray<SchemaAttributeType>;
  readonly UserPoolAddOns?: UserPoolAddOnsType;
  readonly UsernameConfiguration?: UsernameConfigurationType;
  readonly AccountRecoverySetting?: AccountRecoverySettingType;
  readonly UserPoolTier?: UserPoolTierType;
  readonly KeyConfiguration?: KeyConfigurationType;
  readonly IssuerConfiguration?: IssuerConfigurationType;
  readonly AcrConfiguration?: AcrConfigurationType;
};

export const CreateUserPoolRequest = Schema.Struct({
  PoolName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
  Policies: Schema.optionalKey(UserPoolPolicyType),
  DeletionProtection: Schema.optionalKey(DeletionProtectionType),
  LambdaConfig: Schema.optionalKey(LambdaConfigType),
  AutoVerifiedAttributes: Schema.optionalKey(
    Schema.Array(VerifiedAttributeType),
  ),
  AliasAttributes: Schema.optionalKey(Schema.Array(AliasAttributeType)),
  UsernameAttributes: Schema.optionalKey(Schema.Array(UsernameAttributeType)),
  SmsVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  EmailVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  EmailVerificationSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
        }),
      ),
  ),
  VerificationMessageTemplate: Schema.optionalKey(
    VerificationMessageTemplateType,
  ),
  SmsAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
  UserAttributeUpdateSettings: Schema.optionalKey(
    UserAttributeUpdateSettingsType,
  ),
  DeviceConfiguration: Schema.optionalKey(DeviceConfigurationType),
  EmailConfiguration: Schema.optionalKey(EmailConfigurationType),
  SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
  UserPoolTags: Schema.optionalKey(UserPoolTagsType),
  AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfigType),
  Schema: Schema.optionalKey(
    Schema.Array(SchemaAttributeType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  UserPoolAddOns: Schema.optionalKey(UserPoolAddOnsType),
  UsernameConfiguration: Schema.optionalKey(UsernameConfigurationType),
  AccountRecoverySetting: Schema.optionalKey(AccountRecoverySettingType),
  UserPoolTier: Schema.optionalKey(UserPoolTierType),
  KeyConfiguration: Schema.optionalKey(KeyConfigurationType),
  IssuerConfiguration: Schema.optionalKey(IssuerConfigurationType),
  AcrConfiguration: Schema.optionalKey(AcrConfigurationType),
});

export type CreateUserPoolResponse = { readonly UserPool?: UserPoolType };

export const CreateUserPoolResponse = Schema.Struct({
  UserPool: Schema.optionalKey(UserPoolType),
});

export type UserPoolTaggingException = { readonly message?: string };

export const UserPoolTaggingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TierChangeNotAllowedException = { readonly message?: string };

export const TierChangeNotAllowedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateUserPoolClientRequest = {
  readonly UserPoolId: string;
  readonly ClientName: string;
  readonly GenerateSecret?: boolean;
  readonly ClientSecret?: string;
  readonly RefreshTokenValidity?: number;
  readonly AccessTokenValidity?: number;
  readonly IdTokenValidity?: number;
  readonly TokenValidityUnits?: TokenValidityUnitsType;
  readonly ReadAttributes?: globalThis.ReadonlyArray<string>;
  readonly WriteAttributes?: globalThis.ReadonlyArray<string>;
  readonly ExplicitAuthFlows?: globalThis.ReadonlyArray<ExplicitAuthFlowsType>;
  readonly SupportedIdentityProviders?: globalThis.ReadonlyArray<string>;
  readonly CallbackURLs?: globalThis.ReadonlyArray<string>;
  readonly LogoutURLs?: globalThis.ReadonlyArray<string>;
  readonly DefaultRedirectURI?: string;
  readonly AllowedOAuthFlows?: globalThis.ReadonlyArray<OAuthFlowType>;
  readonly AllowedOAuthScopes?: globalThis.ReadonlyArray<string>;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AnalyticsConfiguration?: AnalyticsConfigurationType;
  readonly PreventUserExistenceErrors?: PreventUserExistenceErrorTypes;
  readonly EnableTokenRevocation?: boolean;
  readonly EnablePropagateAdditionalUserContextData?: boolean;
  readonly AuthSessionValidity?: number;
  readonly RefreshTokenRotation?: RefreshTokenRotationType;
};

export const CreateUserPoolClientRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientName: Schema.String.check(
    Schema.isMinLength(1).annotate({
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
  GenerateSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(24).annotate({
          expected: "a string with at least 24 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  RefreshTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(315360000).annotate({
          expected: "a value less than or equal to 315360000",
        }),
      ),
  ),
  AccessTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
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
  IdTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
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
  TokenValidityUnits: Schema.optionalKey(TokenValidityUnitsType),
  ReadAttributes: Schema.optionalKey(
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
  WriteAttributes: Schema.optionalKey(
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
  ExplicitAuthFlows: Schema.optionalKey(Schema.Array(ExplicitAuthFlowsType)),
  SupportedIdentityProviders: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp(
              "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
          }),
        ),
    ),
  ),
  CallbackURLs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
            new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  LogoutURLs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
            new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  DefaultRedirectURI: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  AllowedOAuthFlows: Schema.optionalKey(
    Schema.Array(OAuthFlowType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  AllowedOAuthScopes: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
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
  AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfigurationType),
  PreventUserExistenceErrors: Schema.optionalKey(
    PreventUserExistenceErrorTypes,
  ),
  EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
  EnablePropagateAdditionalUserContextData: Schema.optionalKey(Schema.Boolean),
  AuthSessionValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(15).annotate({
          expected: "a value less than or equal to 15",
        }),
      ),
  ),
  RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotationType),
});

export type CreateUserPoolClientResponse = {
  readonly UserPoolClient?: UserPoolClientType;
};

export const CreateUserPoolClientResponse = Schema.Struct({
  UserPoolClient: Schema.optionalKey(UserPoolClientType),
});

export type InvalidOAuthFlowException = { readonly message?: string };

export const InvalidOAuthFlowException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ScopeDoesNotExistException = { readonly message?: string };

export const ScopeDoesNotExistException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateUserPoolDomainRequest = {
  readonly Domain: string;
  readonly UserPoolId: string;
  readonly ManagedLoginVersion?: number;
  readonly CustomDomainConfig?: CustomDomainConfigType;
  readonly Routing?: RoutingType;
};

export const CreateUserPoolDomainRequest = Schema.Struct({
  Domain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ManagedLoginVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
  Routing: Schema.optionalKey(RoutingType),
});

export type CreateUserPoolDomainResponse = {
  readonly ManagedLoginVersion?: number;
  readonly CloudFrontDomain?: string;
  readonly Routing?: RoutingType;
};

export const CreateUserPoolDomainResponse = Schema.Struct({
  ManagedLoginVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CloudFrontDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
            "^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
        }),
      ),
  ),
  Routing: Schema.optionalKey(RoutingType),
});

export type CreateUserPoolReplicaRequest = {
  readonly UserPoolId: string;
  readonly RegionName: string;
  readonly UserPoolTags?: UserPoolTagsType;
};

export const CreateUserPoolReplicaRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  RegionName: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  UserPoolTags: Schema.optionalKey(UserPoolTagsType),
});

export type CreateUserPoolReplicaResponse = {
  readonly UserPoolReplica?: UserPoolReplicaType;
};

export const CreateUserPoolReplicaResponse = Schema.Struct({
  UserPoolReplica: Schema.optionalKey(UserPoolReplicaType),
});

export type DeleteGroupRequest = {
  readonly GroupName: string;
  readonly UserPoolId: string;
};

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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DeleteIdentityProviderRequest = {
  readonly UserPoolId: string;
  readonly ProviderName: string;
};

export const DeleteIdentityProviderRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ProviderName: Schema.String.check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
      }),
    ),
});

export type UnsupportedIdentityProviderException = {
  readonly message?: string;
};

export const UnsupportedIdentityProviderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteManagedLoginBrandingRequest = {
  readonly ManagedLoginBrandingId: string;
  readonly UserPoolId: string;
};

export const DeleteManagedLoginBrandingRequest = Schema.Struct({
  ManagedLoginBrandingId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DeleteResourceServerRequest = {
  readonly UserPoolId: string;
  readonly Identifier: string;
};

export const DeleteResourceServerRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Identifier: Schema.String.check(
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
        new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
});

export type DeleteTermsRequest = {
  readonly TermsId: string;
  readonly UserPoolId: string;
};

export const DeleteTermsRequest = Schema.Struct({
  TermsId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DeleteUserRequest = { readonly AccessToken: string };

export const DeleteUserRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type DeleteUserAttributesRequest = {
  readonly UserAttributeNames: globalThis.ReadonlyArray<string>;
  readonly AccessToken: string;
};

export const DeleteUserAttributesRequest = Schema.Struct({
  UserAttributeNames: Schema.Array(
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
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
        }),
      ),
  ),
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type DeleteUserPoolRequest = { readonly UserPoolId: string };

export const DeleteUserPoolRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DeleteUserPoolClientRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
};

export const DeleteUserPoolClientRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
});

export type DeleteUserPoolClientSecretRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly ClientSecretId: string;
};

export const DeleteUserPoolClientSecretRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ClientSecretId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type DeleteUserPoolDomainRequest = {
  readonly Domain: string;
  readonly UserPoolId: string;
};

export const DeleteUserPoolDomainRequest = Schema.Struct({
  Domain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DeleteUserPoolReplicaRequest = {
  readonly UserPoolId: string;
  readonly RegionName: string;
};

export const DeleteUserPoolReplicaRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  RegionName: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
});

export type DeleteUserPoolReplicaResponse = {
  readonly UserPoolReplica?: UserPoolReplicaType;
};

export const DeleteUserPoolReplicaResponse = Schema.Struct({
  UserPoolReplica: Schema.optionalKey(UserPoolReplicaType),
});

export type DeleteWebAuthnCredentialRequest = {
  readonly AccessToken: string;
  readonly CredentialId: string;
};

export const DeleteWebAuthnCredentialRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  CredentialId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
});

export type DescribeIdentityProviderRequest = {
  readonly UserPoolId: string;
  readonly ProviderName: string;
};

export const DescribeIdentityProviderRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ProviderName: Schema.String.check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
      }),
    ),
});

export type DescribeIdentityProviderResponse = {
  readonly IdentityProvider: IdentityProviderType;
};

export const DescribeIdentityProviderResponse = Schema.Struct({
  IdentityProvider: IdentityProviderType,
});

export type DescribeManagedLoginBrandingRequest = {
  readonly UserPoolId: string;
  readonly ManagedLoginBrandingId: string;
  readonly ReturnMergedResources?: boolean;
};

export const DescribeManagedLoginBrandingRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ManagedLoginBrandingId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  ReturnMergedResources: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DescribeManagedLoginBrandingResponse = {
  readonly ManagedLoginBranding?: ManagedLoginBrandingType;
};

export const DescribeManagedLoginBrandingResponse = Schema.Struct({
  ManagedLoginBranding: Schema.optionalKey(ManagedLoginBrandingType),
});

export type DescribeManagedLoginBrandingByClientRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly ReturnMergedResources?: boolean;
};

export const DescribeManagedLoginBrandingByClientRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ReturnMergedResources: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type DescribeManagedLoginBrandingByClientResponse = {
  readonly ManagedLoginBranding?: ManagedLoginBrandingType;
};

export const DescribeManagedLoginBrandingByClientResponse = Schema.Struct({
  ManagedLoginBranding: Schema.optionalKey(ManagedLoginBrandingType),
});

export type DescribeResourceServerRequest = {
  readonly UserPoolId: string;
  readonly Identifier: string;
};

export const DescribeResourceServerRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Identifier: Schema.String.check(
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
        new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
});

export type DescribeResourceServerResponse = {
  readonly ResourceServer: ResourceServerType;
};

export const DescribeResourceServerResponse = Schema.Struct({
  ResourceServer: ResourceServerType,
});

export type DescribeRiskConfigurationRequest = {
  readonly UserPoolId: string;
  readonly ClientId?: string;
};

export const DescribeRiskConfigurationRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
});

export type DescribeRiskConfigurationResponse = {
  readonly RiskConfiguration: RiskConfigurationType;
};

export const DescribeRiskConfigurationResponse = Schema.Struct({
  RiskConfiguration: RiskConfigurationType,
});

export type DescribeTermsRequest = {
  readonly TermsId: string;
  readonly UserPoolId: string;
};

export const DescribeTermsRequest = Schema.Struct({
  TermsId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DescribeTermsResponse = { readonly Terms?: TermsType };

export const DescribeTermsResponse = Schema.Struct({
  Terms: Schema.optionalKey(TermsType),
});

export type DescribeTermsByClientRequest = {
  readonly ClientId: string;
  readonly UserPoolId: string;
  readonly TermsName: string;
};

export const DescribeTermsByClientRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  TermsName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^(terms-of-use|privacy-policy)$",
    }),
  ),
});

export type DescribeTermsByClientResponse = { readonly Terms?: TermsType };

export const DescribeTermsByClientResponse = Schema.Struct({
  Terms: Schema.optionalKey(TermsType),
});

export type DescribeUserImportJobRequest = {
  readonly UserPoolId: string;
  readonly JobId: string;
};

export const DescribeUserImportJobRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  JobId: Schema.String.check(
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
        new globalThis.RegExp("^import-[0-9a-zA-Z-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^import-[0-9a-zA-Z-]+$",
      }),
    ),
});

export type DescribeUserImportJobResponse = {
  readonly UserImportJob?: UserImportJobType;
};

export const DescribeUserImportJobResponse = Schema.Struct({
  UserImportJob: Schema.optionalKey(UserImportJobType),
});

export type DescribeUserPoolRequest = { readonly UserPoolId: string };

export const DescribeUserPoolRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type DescribeUserPoolResponse = { readonly UserPool?: UserPoolType };

export const DescribeUserPoolResponse = Schema.Struct({
  UserPool: Schema.optionalKey(UserPoolType),
});

export type DescribeUserPoolClientRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
};

export const DescribeUserPoolClientRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
});

export type DescribeUserPoolClientResponse = {
  readonly UserPoolClient?: UserPoolClientType;
};

export const DescribeUserPoolClientResponse = Schema.Struct({
  UserPoolClient: Schema.optionalKey(UserPoolClientType),
});

export type DescribeUserPoolDomainRequest = { readonly Domain: string };

export const DescribeUserPoolDomainRequest = Schema.Struct({
  Domain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
      }),
    ),
});

export type DescribeUserPoolDomainResponse = {
  readonly DomainDescription?: DomainDescriptionType;
};

export const DescribeUserPoolDomainResponse = Schema.Struct({
  DomainDescription: Schema.optionalKey(DomainDescriptionType),
});

export type ForgetDeviceRequest = {
  readonly AccessToken?: string;
  readonly DeviceKey: string;
};

export const ForgetDeviceRequest = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
});

export type ForgotPasswordRequest = {
  readonly ClientId: string;
  readonly SecretHash?: string;
  readonly UserContextData?: UserContextDataType;
  readonly Username: string;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly ClientMetadata?: ClientMetadataType;
};

export const ForgotPasswordRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  SecretHash: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+=/]+$",
        }),
      ),
  ),
  UserContextData: Schema.optionalKey(UserContextDataType),
  Username: Schema.String.annotate({ format: "password" })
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
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type ForgotPasswordResponse = {
  readonly CodeDeliveryDetails?: CodeDeliveryDetailsType;
};

export const ForgotPasswordResponse = Schema.Struct({
  CodeDeliveryDetails: Schema.optionalKey(CodeDeliveryDetailsType),
});

export type GetCSVHeaderRequest = { readonly UserPoolId: string };

export const GetCSVHeaderRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type GetCSVHeaderResponse = {
  readonly UserPoolId?: string;
  readonly CSVHeader?: globalThis.ReadonlyArray<string>;
};

export const GetCSVHeaderResponse = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  CSVHeader: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ),
  ),
});

export type GetClientTokenRequest = {
  readonly ClientId: string;
  readonly Secret: string;
  readonly Scopes?: globalThis.ReadonlyArray<string>;
  readonly ClientMetadata?: ClientMetadataType;
};

export const GetClientTokenRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  Secret: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(24).annotate({
        expected: "a string with at least 24 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  Scopes: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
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
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type GetClientTokenResponse = {
  readonly ClientAuthenticationResult?: ClientAuthenticationResultType;
};

export const GetClientTokenResponse = Schema.Struct({
  ClientAuthenticationResult: Schema.optionalKey(
    ClientAuthenticationResultType,
  ),
});

export type GetDeviceRequest = {
  readonly DeviceKey: string;
  readonly AccessToken?: string;
};

export const GetDeviceRequest = Schema.Struct({
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
});

export type GetDeviceResponse = { readonly Device: DeviceType };

export const GetDeviceResponse = Schema.Struct({ Device: DeviceType });

export type GetGroupRequest = {
  readonly GroupName: string;
  readonly UserPoolId: string;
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type GetGroupResponse = { readonly Group?: GroupType };

export const GetGroupResponse = Schema.Struct({
  Group: Schema.optionalKey(GroupType),
});

export type GetIdentityProviderByIdentifierRequest = {
  readonly UserPoolId: string;
  readonly IdpIdentifier: string;
};

export const GetIdentityProviderByIdentifierRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  IdpIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\s+=.@-]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w\\s+=.@-]+$" },
      ),
    ),
});

export type GetIdentityProviderByIdentifierResponse = {
  readonly IdentityProvider: IdentityProviderType;
};

export const GetIdentityProviderByIdentifierResponse = Schema.Struct({
  IdentityProvider: IdentityProviderType,
});

export type GetLogDeliveryConfigurationRequest = {
  readonly UserPoolId: string;
};

export const GetLogDeliveryConfigurationRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type GetLogDeliveryConfigurationResponse = {
  readonly LogDeliveryConfiguration?: LogDeliveryConfigurationType;
};

export const GetLogDeliveryConfigurationResponse = Schema.Struct({
  LogDeliveryConfiguration: Schema.optionalKey(LogDeliveryConfigurationType),
});

export type GetProvisionedLimitRequest = {
  readonly LimitDefinition: LimitDefinitionType;
};

export const GetProvisionedLimitRequest = Schema.Struct({
  LimitDefinition: LimitDefinitionType,
});

export type GetProvisionedLimitResponse = { readonly Limit: LimitType };

export const GetProvisionedLimitResponse = Schema.Struct({ Limit: LimitType });

export type GetSigningCertificateRequest = { readonly UserPoolId: string };

export const GetSigningCertificateRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type GetSigningCertificateResponse = { readonly Certificate?: string };

export const GetSigningCertificateResponse = Schema.Struct({
  Certificate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
});

export type GetTokensFromRefreshTokenRequest = {
  readonly RefreshToken: string;
  readonly ClientId: string;
  readonly ClientSecret?: string;
  readonly DeviceKey?: string;
  readonly ClientMetadata?: ClientMetadataType;
};

export const GetTokensFromRefreshTokenRequest = Schema.Struct({
  RefreshToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(24).annotate({
          expected: "a string with at least 24 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  DeviceKey: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
        }),
      ),
  ),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type GetTokensFromRefreshTokenResponse = {
  readonly AuthenticationResult?: AuthenticationResultType;
};

export const GetTokensFromRefreshTokenResponse = Schema.Struct({
  AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
});

export type RefreshTokenReuseException = { readonly message?: string };

export const RefreshTokenReuseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetUICustomizationRequest = {
  readonly UserPoolId: string;
  readonly ClientId?: string;
};

export const GetUICustomizationRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
});

export type GetUICustomizationResponse = {
  readonly UICustomization: UICustomizationType;
};

export const GetUICustomizationResponse = Schema.Struct({
  UICustomization: UICustomizationType,
});

export type GetUserRequest = { readonly AccessToken: string };

export const GetUserRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type GetUserResponse = {
  readonly Username: string;
  readonly UserAttributes: globalThis.ReadonlyArray<AttributeType>;
  readonly MFAOptions?: globalThis.ReadonlyArray<MFAOptionType>;
  readonly PreferredMfaSetting?: string;
  readonly UserMFASettingList?: globalThis.ReadonlyArray<string>;
};

export const GetUserResponse = Schema.Struct({
  Username: Schema.String.annotate({ format: "password" })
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
  UserAttributes: Schema.Array(AttributeType),
  MFAOptions: Schema.optionalKey(Schema.Array(MFAOptionType)),
  PreferredMfaSetting: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  UserMFASettingList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ),
  ),
});

export type GetUserAttributeVerificationCodeRequest = {
  readonly AccessToken: string;
  readonly AttributeName: string;
  readonly ClientMetadata?: ClientMetadataType;
};

export const GetUserAttributeVerificationCodeRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  AttributeName: Schema.String.check(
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
        new globalThis.RegExp(
          "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
      }),
    ),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type GetUserAttributeVerificationCodeResponse = {
  readonly CodeDeliveryDetails?: CodeDeliveryDetailsType;
};

export const GetUserAttributeVerificationCodeResponse = Schema.Struct({
  CodeDeliveryDetails: Schema.optionalKey(CodeDeliveryDetailsType),
});

export type GetUserAuthFactorsRequest = { readonly AccessToken: string };

export const GetUserAuthFactorsRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type GetUserAuthFactorsResponse = {
  readonly Username: string;
  readonly PreferredMfaSetting?: string;
  readonly UserMFASettingList?: globalThis.ReadonlyArray<string>;
  readonly ConfiguredUserAuthFactors?: globalThis.ReadonlyArray<AuthFactorType>;
};

export const GetUserAuthFactorsResponse = Schema.Struct({
  Username: Schema.String.annotate({ format: "password" })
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
  PreferredMfaSetting: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  UserMFASettingList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
    ),
  ),
  ConfiguredUserAuthFactors: Schema.optionalKey(
    Schema.Array(AuthFactorType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(8).annotate({
          expected: "a value with a length of at most 8",
        }),
      ),
  ),
});

export type GetUserPoolMfaConfigRequest = { readonly UserPoolId: string };

export const GetUserPoolMfaConfigRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
});

export type GetUserPoolMfaConfigResponse = {
  readonly SmsMfaConfiguration?: SmsMfaConfigType;
  readonly SoftwareTokenMfaConfiguration?: SoftwareTokenMfaConfigType;
  readonly EmailMfaConfiguration?: EmailMfaConfigType;
  readonly MfaConfiguration?: UserPoolMfaType;
  readonly WebAuthnConfiguration?: WebAuthnConfigurationType;
};

export const GetUserPoolMfaConfigResponse = Schema.Struct({
  SmsMfaConfiguration: Schema.optionalKey(SmsMfaConfigType),
  SoftwareTokenMfaConfiguration: Schema.optionalKey(SoftwareTokenMfaConfigType),
  EmailMfaConfiguration: Schema.optionalKey(EmailMfaConfigType),
  MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
  WebAuthnConfiguration: Schema.optionalKey(WebAuthnConfigurationType),
});

export type GlobalSignOutRequest = { readonly AccessToken: string };

export const GlobalSignOutRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type InitiateAuthRequest = {
  readonly AuthFlow: AuthFlowType;
  readonly AuthParameters?: AuthParametersType;
  readonly ClientMetadata?: ClientMetadataType;
  readonly ClientId: string;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly UserContextData?: UserContextDataType;
  readonly Session?: string;
};

export const InitiateAuthRequest = Schema.Struct({
  AuthFlow: AuthFlowType,
  AuthParameters: Schema.optionalKey(AuthParametersType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  UserContextData: Schema.optionalKey(UserContextDataType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type InitiateAuthResponse = {
  readonly ChallengeName?: ChallengeNameType;
  readonly Session?: string;
  readonly ChallengeParameters?: ChallengeParametersType;
  readonly AuthenticationResult?: AuthenticationResultType;
  readonly AvailableChallenges?: globalThis.ReadonlyArray<ChallengeNameType>;
};

export const InitiateAuthResponse = Schema.Struct({
  ChallengeName: Schema.optionalKey(ChallengeNameType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  ChallengeParameters: Schema.optionalKey(ChallengeParametersType),
  AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
  AvailableChallenges: Schema.optionalKey(Schema.Array(ChallengeNameType)),
});

export type ListDevicesRequest = {
  readonly AccessToken: string;
  readonly Limit?: number;
  readonly PaginationToken?: string;
};

export const ListDevicesRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
  ),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListDevicesResponse = {
  readonly Devices?: globalThis.ReadonlyArray<DeviceType>;
  readonly PaginationToken?: string;
};

export const ListDevicesResponse = Schema.Struct({
  Devices: Schema.optionalKey(Schema.Array(DeviceType)),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListGroupsRequest = {
  readonly UserPoolId: string;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const ListGroupsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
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
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListGroupsResponse = {
  readonly Groups?: globalThis.ReadonlyArray<GroupType>;
  readonly NextToken?: string;
};

export const ListGroupsResponse = Schema.Struct({
  Groups: Schema.optionalKey(Schema.Array(GroupType)),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListIdentityProvidersRequest = {
  readonly UserPoolId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListIdentityProvidersRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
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
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListIdentityProvidersResponse = {
  readonly Providers: globalThis.ReadonlyArray<ProviderDescription>;
  readonly NextToken?: string;
};

export const ListIdentityProvidersResponse = Schema.Struct({
  Providers: Schema.Array(ProviderDescription)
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
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListResourceServersRequest = {
  readonly UserPoolId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListResourceServersRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListResourceServersResponse = {
  readonly ResourceServers: globalThis.ReadonlyArray<ResourceServerType>;
  readonly NextToken?: string;
};

export const ListResourceServersResponse = Schema.Struct({
  ResourceServers: Schema.Array(ResourceServerType),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListTagsForResourceRequest = { readonly ResourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
});

export type ListTagsForResourceResponse = { readonly Tags?: UserPoolTagsType };

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(UserPoolTagsType),
});

export type ListTermsRequest = {
  readonly UserPoolId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTermsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
});

export type ListTermsResponse = {
  readonly Terms: globalThis.ReadonlyArray<TermsDescriptionType>;
  readonly NextToken?: string;
};

export const ListTermsResponse = Schema.Struct({
  Terms: Schema.Array(TermsDescriptionType),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
});

export type ListUserImportJobsRequest = {
  readonly UserPoolId: string;
  readonly MaxResults: number;
  readonly PaginationToken?: string;
};

export const ListUserImportJobsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListUserImportJobsResponse = {
  readonly UserImportJobs?: globalThis.ReadonlyArray<UserImportJobType>;
  readonly PaginationToken?: string;
};

export const ListUserImportJobsResponse = Schema.Struct({
  UserImportJobs: Schema.optionalKey(
    Schema.Array(UserImportJobType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListUserPoolClientSecretsRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly NextToken?: string;
};

export const ListUserPoolClientSecretsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListUserPoolClientSecretsResponse = {
  readonly ClientSecrets?: globalThis.ReadonlyArray<ClientSecretDescriptorType>;
  readonly NextToken?: string;
};

export const ListUserPoolClientSecretsResponse = Schema.Struct({
  ClientSecrets: Schema.optionalKey(Schema.Array(ClientSecretDescriptorType)),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListUserPoolClientsRequest = {
  readonly UserPoolId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListUserPoolClientsRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListUserPoolClientsResponse = {
  readonly UserPoolClients?: globalThis.ReadonlyArray<UserPoolClientDescription>;
  readonly NextToken?: string;
};

export const ListUserPoolClientsResponse = Schema.Struct({
  UserPoolClients: Schema.optionalKey(Schema.Array(UserPoolClientDescription)),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListUserPoolReplicasRequest = {
  readonly UserPoolId: string;
  readonly NextToken?: string;
};

export const ListUserPoolReplicasRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListUserPoolReplicasResponse = {
  readonly UserPoolReplicas?: globalThis.ReadonlyArray<UserPoolReplicaType>;
  readonly NextToken?: string;
};

export const ListUserPoolReplicasResponse = Schema.Struct({
  UserPoolReplicas: Schema.optionalKey(Schema.Array(UserPoolReplicaType)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListUserPoolsRequest = {
  readonly NextToken?: string;
  readonly MaxResults: number;
};

export const ListUserPoolsRequest = Schema.Struct({
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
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
});

export type ListUserPoolsResponse = {
  readonly UserPools?: globalThis.ReadonlyArray<UserPoolDescriptionType>;
  readonly NextToken?: string;
};

export const ListUserPoolsResponse = Schema.Struct({
  UserPools: Schema.optionalKey(Schema.Array(UserPoolDescriptionType)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListUsersRequest = {
  readonly UserPoolId: string;
  readonly AttributesToGet?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly PaginationToken?: string;
  readonly Filter?: string;
};

export const ListUsersRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  AttributesToGet: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp(
              "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
          }),
        ),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
  ),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
  Filter: Schema.optionalKey(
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
});

export type ListUsersResponse = {
  readonly Users?: globalThis.ReadonlyArray<UserType>;
  readonly PaginationToken?: string;
};

export const ListUsersResponse = Schema.Struct({
  Users: Schema.optionalKey(Schema.Array(UserType)),
  PaginationToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
  ),
});

export type ListUsersInGroupRequest = {
  readonly UserPoolId: string;
  readonly GroupName: string;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const ListUsersInGroupRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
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
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListUsersInGroupResponse = {
  readonly Users?: globalThis.ReadonlyArray<UserType>;
  readonly NextToken?: string;
};

export const ListUsersInGroupResponse = Schema.Struct({
  Users: Schema.optionalKey(Schema.Array(UserType)),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ListWebAuthnCredentialsRequest = {
  readonly AccessToken: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListWebAuthnCredentialsRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
});

export type ListWebAuthnCredentialsResponse = {
  readonly Credentials: globalThis.ReadonlyArray<WebAuthnCredentialDescription>;
  readonly NextToken?: string;
};

export const ListWebAuthnCredentialsResponse = Schema.Struct({
  Credentials: Schema.Array(WebAuthnCredentialDescription),
  NextToken: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
});

export type ResendConfirmationCodeRequest = {
  readonly ClientId: string;
  readonly SecretHash?: string;
  readonly UserContextData?: UserContextDataType;
  readonly Username: string;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly ClientMetadata?: ClientMetadataType;
};

export const ResendConfirmationCodeRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  SecretHash: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+=/]+$",
        }),
      ),
  ),
  UserContextData: Schema.optionalKey(UserContextDataType),
  Username: Schema.String.annotate({ format: "password" })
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
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type ResendConfirmationCodeResponse = {
  readonly CodeDeliveryDetails?: CodeDeliveryDetailsType;
};

export const ResendConfirmationCodeResponse = Schema.Struct({
  CodeDeliveryDetails: Schema.optionalKey(CodeDeliveryDetailsType),
});

export type RespondToAuthChallengeRequest = {
  readonly ClientId: string;
  readonly ChallengeName: ChallengeNameType;
  readonly Session?: string;
  readonly ChallengeResponses?: ChallengeResponsesType;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly UserContextData?: UserContextDataType;
  readonly ClientMetadata?: ClientMetadataType;
};

export const RespondToAuthChallengeRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ChallengeName: ChallengeNameType,
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  ChallengeResponses: Schema.optionalKey(ChallengeResponsesType),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  UserContextData: Schema.optionalKey(UserContextDataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type RespondToAuthChallengeResponse = {
  readonly ChallengeName?: ChallengeNameType;
  readonly Session?: string;
  readonly ChallengeParameters?: ChallengeParametersType;
  readonly AuthenticationResult?: AuthenticationResultType;
  readonly AvailableChallenges?: globalThis.ReadonlyArray<ChallengeNameType>;
};

export const RespondToAuthChallengeResponse = Schema.Struct({
  ChallengeName: Schema.optionalKey(ChallengeNameType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  ChallengeParameters: Schema.optionalKey(ChallengeParametersType),
  AuthenticationResult: Schema.optionalKey(AuthenticationResultType),
  AvailableChallenges: Schema.optionalKey(Schema.Array(ChallengeNameType)),
});

export type RevokeTokenRequest = {
  readonly Token: string;
  readonly ClientId: string;
  readonly ClientSecret?: string;
};

export const RevokeTokenRequest = Schema.Struct({
  Token: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(24).annotate({
          expected: "a string with at least 24 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
});

export type UnsupportedTokenTypeException = { readonly message?: string };

export const UnsupportedTokenTypeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UnauthorizedException = { readonly message?: string };

export const UnauthorizedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SetLogDeliveryConfigurationRequest = {
  readonly UserPoolId: string;
  readonly LogConfigurations: globalThis.ReadonlyArray<LogConfigurationType>;
};

export const SetLogDeliveryConfigurationRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  LogConfigurations: Schema.Array(LogConfigurationType)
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
});

export type SetLogDeliveryConfigurationResponse = {
  readonly LogDeliveryConfiguration?: LogDeliveryConfigurationType;
};

export const SetLogDeliveryConfigurationResponse = Schema.Struct({
  LogDeliveryConfiguration: Schema.optionalKey(LogDeliveryConfigurationType),
});

export type SetRiskConfigurationRequest = {
  readonly UserPoolId: string;
  readonly ClientId?: string;
  readonly CompromisedCredentialsRiskConfiguration?: CompromisedCredentialsRiskConfigurationType;
  readonly AccountTakeoverRiskConfiguration?: AccountTakeoverRiskConfigurationType;
  readonly RiskExceptionConfiguration?: RiskExceptionConfigurationType;
};

export const SetRiskConfigurationRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  CompromisedCredentialsRiskConfiguration: Schema.optionalKey(
    CompromisedCredentialsRiskConfigurationType,
  ),
  AccountTakeoverRiskConfiguration: Schema.optionalKey(
    AccountTakeoverRiskConfigurationType,
  ),
  RiskExceptionConfiguration: Schema.optionalKey(
    RiskExceptionConfigurationType,
  ),
});

export type SetRiskConfigurationResponse = {
  readonly RiskConfiguration: RiskConfigurationType;
};

export const SetRiskConfigurationResponse = Schema.Struct({
  RiskConfiguration: RiskConfigurationType,
});

export type SetUICustomizationRequest = {
  readonly UserPoolId: string;
  readonly ClientId?: string;
  readonly CSS?: string;
  readonly ImageFile?: string;
};

export const SetUICustomizationRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+]+$",
        }),
      ),
  ),
  CSS: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
  ImageFile: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(131072).annotate({
          expected: "a string with at most 131072 code points",
        }),
      ),
  ),
});

export type SetUICustomizationResponse = {
  readonly UICustomization: UICustomizationType;
};

export const SetUICustomizationResponse = Schema.Struct({
  UICustomization: UICustomizationType,
});

export type SetUserMFAPreferenceRequest = {
  readonly SMSMfaSettings?: SMSMfaSettingsType;
  readonly SoftwareTokenMfaSettings?: SoftwareTokenMfaSettingsType;
  readonly EmailMfaSettings?: EmailMfaSettingsType;
  readonly WebAuthnMfaSettings?: WebAuthnMfaSettingsType;
  readonly AccessToken: string;
};

export const SetUserMFAPreferenceRequest = Schema.Struct({
  SMSMfaSettings: Schema.optionalKey(SMSMfaSettingsType),
  SoftwareTokenMfaSettings: Schema.optionalKey(SoftwareTokenMfaSettingsType),
  EmailMfaSettings: Schema.optionalKey(EmailMfaSettingsType),
  WebAuthnMfaSettings: Schema.optionalKey(WebAuthnMfaSettingsType),
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type SetUserPoolMfaConfigRequest = {
  readonly UserPoolId: string;
  readonly SmsMfaConfiguration?: SmsMfaConfigType;
  readonly SoftwareTokenMfaConfiguration?: SoftwareTokenMfaConfigType;
  readonly EmailMfaConfiguration?: EmailMfaConfigType;
  readonly MfaConfiguration?: UserPoolMfaType;
  readonly WebAuthnConfiguration?: WebAuthnConfigurationType;
};

export const SetUserPoolMfaConfigRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  SmsMfaConfiguration: Schema.optionalKey(SmsMfaConfigType),
  SoftwareTokenMfaConfiguration: Schema.optionalKey(SoftwareTokenMfaConfigType),
  EmailMfaConfiguration: Schema.optionalKey(EmailMfaConfigType),
  MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
  WebAuthnConfiguration: Schema.optionalKey(WebAuthnConfigurationType),
});

export type SetUserPoolMfaConfigResponse = {
  readonly SmsMfaConfiguration?: SmsMfaConfigType;
  readonly SoftwareTokenMfaConfiguration?: SoftwareTokenMfaConfigType;
  readonly EmailMfaConfiguration?: EmailMfaConfigType;
  readonly MfaConfiguration?: UserPoolMfaType;
  readonly WebAuthnConfiguration?: WebAuthnConfigurationType;
};

export const SetUserPoolMfaConfigResponse = Schema.Struct({
  SmsMfaConfiguration: Schema.optionalKey(SmsMfaConfigType),
  SoftwareTokenMfaConfiguration: Schema.optionalKey(SoftwareTokenMfaConfigType),
  EmailMfaConfiguration: Schema.optionalKey(EmailMfaConfigType),
  MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
  WebAuthnConfiguration: Schema.optionalKey(WebAuthnConfigurationType),
});

export type SetUserSettingsRequest = {
  readonly AccessToken: string;
  readonly MFAOptions: globalThis.ReadonlyArray<MFAOptionType>;
};

export const SetUserSettingsRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  MFAOptions: Schema.Array(MFAOptionType),
});

export type SignUpRequest = {
  readonly ClientId: string;
  readonly SecretHash?: string;
  readonly Username: string;
  readonly Password?: string;
  readonly UserAttributes?: globalThis.ReadonlyArray<AttributeType>;
  readonly ValidationData?: globalThis.ReadonlyArray<AttributeType>;
  readonly AnalyticsMetadata?: AnalyticsMetadataType;
  readonly UserContextData?: UserContextDataType;
  readonly ClientMetadata?: ClientMetadataType;
};

export const SignUpRequest = Schema.Struct({
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  SecretHash: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[\\w+=/]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w+=/]+$",
        }),
      ),
  ),
  Username: Schema.String.annotate({ format: "password" })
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
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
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
        Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\S]+$",
        }),
      ),
  ),
  UserAttributes: Schema.optionalKey(Schema.Array(AttributeType)),
  ValidationData: Schema.optionalKey(Schema.Array(AttributeType)),
  AnalyticsMetadata: Schema.optionalKey(AnalyticsMetadataType),
  UserContextData: Schema.optionalKey(UserContextDataType),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type SignUpResponse = {
  readonly UserConfirmed: boolean;
  readonly CodeDeliveryDetails?: CodeDeliveryDetailsType;
  readonly UserSub: string;
  readonly Session?: string;
};

export const SignUpResponse = Schema.Struct({
  UserConfirmed: Schema.Boolean.annotate({ default: false }),
  CodeDeliveryDetails: Schema.optionalKey(CodeDeliveryDetailsType),
  UserSub: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
  ),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type StartUserImportJobRequest = {
  readonly UserPoolId: string;
  readonly JobId: string;
};

export const StartUserImportJobRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  JobId: Schema.String.check(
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
        new globalThis.RegExp("^import-[0-9a-zA-Z-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^import-[0-9a-zA-Z-]+$",
      }),
    ),
});

export type StartUserImportJobResponse = {
  readonly UserImportJob?: UserImportJobType;
};

export const StartUserImportJobResponse = Schema.Struct({
  UserImportJob: Schema.optionalKey(UserImportJobType),
});

export type StartWebAuthnRegistrationRequest = { readonly AccessToken: string };

export const StartWebAuthnRegistrationRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
});

export type StartWebAuthnRegistrationResponse = {
  readonly CredentialCreationOptions: Schema.Json;
};

export const StartWebAuthnRegistrationResponse = Schema.Struct({
  CredentialCreationOptions: Schema.Json.annotate({ expected: "JSON value" }),
});

export type WebAuthnConfigurationMissingException = {
  readonly message?: string;
};

export const WebAuthnConfigurationMissingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StopUserImportJobRequest = {
  readonly UserPoolId: string;
  readonly JobId: string;
};

export const StopUserImportJobRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  JobId: Schema.String.check(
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
        new globalThis.RegExp("^import-[0-9a-zA-Z-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^import-[0-9a-zA-Z-]+$",
      }),
    ),
});

export type StopUserImportJobResponse = {
  readonly UserImportJob?: UserImportJobType;
};

export const StopUserImportJobResponse = Schema.Struct({
  UserImportJob: Schema.optionalKey(UserImportJobType),
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly Tags: UserPoolTagsType;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
      }),
    ),
  Tags: UserPoolTagsType,
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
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
          "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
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

export type UpdateAuthEventFeedbackRequest = {
  readonly UserPoolId: string;
  readonly Username: string;
  readonly EventId: string;
  readonly FeedbackToken: string;
  readonly FeedbackValue: FeedbackValueType;
};

export const UpdateAuthEventFeedbackRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Username: Schema.String.annotate({ format: "password" })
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
  EventId: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+-]+$",
      }),
    ),
  FeedbackToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  FeedbackValue: FeedbackValueType,
});

export type UpdateDeviceStatusRequest = {
  readonly AccessToken: string;
  readonly DeviceKey: string;
  readonly DeviceRememberedStatus?: DeviceRememberedStatusType;
};

export const UpdateDeviceStatusRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  DeviceKey: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-f-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-f-]+$",
      }),
    ),
  DeviceRememberedStatus: Schema.optionalKey(DeviceRememberedStatusType),
});

export type UpdateGroupRequest = {
  readonly GroupName: string;
  readonly UserPoolId: string;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly Precedence?: number;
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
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
            "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:([\\w+=/,.@-]*)?:[0-9]+:[\\w+=/,.@-]+(:[\\w+=/,.@-]+)?(:[\\w+=/,.@-]+)?$",
        }),
      ),
  ),
  Precedence: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type UpdateGroupResponse = { readonly Group?: GroupType };

export const UpdateGroupResponse = Schema.Struct({
  Group: Schema.optionalKey(GroupType),
});

export type UpdateIdentityProviderRequest = {
  readonly UserPoolId: string;
  readonly ProviderName: string;
  readonly ProviderDetails?: ProviderDetailsType;
  readonly AttributeMapping?: AttributeMappingType;
  readonly IdpIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly AcrMapping?: AcrMappingType;
};

export const UpdateIdentityProviderRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ProviderName: Schema.String.check(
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
        new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
      }),
    ),
  ProviderDetails: Schema.optionalKey(ProviderDetailsType),
  AttributeMapping: Schema.optionalKey(AttributeMappingType),
  IdpIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(40).annotate({
            expected: "a string with at most 40 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\s+=.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\s+=.@-]+$",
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
  AcrMapping: Schema.optionalKey(AcrMappingType),
});

export type UpdateIdentityProviderResponse = {
  readonly IdentityProvider: IdentityProviderType;
};

export const UpdateIdentityProviderResponse = Schema.Struct({
  IdentityProvider: IdentityProviderType,
});

export type UpdateManagedLoginBrandingRequest = {
  readonly UserPoolId?: string;
  readonly ManagedLoginBrandingId?: string;
  readonly UseCognitoProvidedValues?: boolean;
  readonly Settings?: Schema.Json;
  readonly Assets?: globalThis.ReadonlyArray<AssetType>;
};

export const UpdateManagedLoginBrandingRequest = Schema.Struct({
  UserPoolId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
        }),
      ),
  ),
  ManagedLoginBrandingId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      }),
    ),
  ),
  UseCognitoProvidedValues: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Settings: Schema.optionalKey(
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  Assets: Schema.optionalKey(
    Schema.Array(AssetType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
  ),
});

export type UpdateManagedLoginBrandingResponse = {
  readonly ManagedLoginBranding?: ManagedLoginBrandingType;
};

export const UpdateManagedLoginBrandingResponse = Schema.Struct({
  ManagedLoginBranding: Schema.optionalKey(ManagedLoginBrandingType),
});

export type UpdateProvisionedLimitRequest = {
  readonly LimitDefinition: LimitDefinitionType;
  readonly RequestedLimitValue: number;
};

export const UpdateProvisionedLimitRequest = Schema.Struct({
  LimitDefinition: LimitDefinitionType,
  RequestedLimitValue: Schema.Number.annotate({
    default: 0,
    format: "int32",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
});

export type UpdateProvisionedLimitResponse = { readonly Limit: LimitType };

export const UpdateProvisionedLimitResponse = Schema.Struct({
  Limit: LimitType,
});

export type ServiceQuotaExceededException = { readonly message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateResourceServerRequest = {
  readonly UserPoolId: string;
  readonly Identifier: string;
  readonly Name: string;
  readonly Scopes?: globalThis.ReadonlyArray<ResourceServerScopeType>;
};

export const UpdateResourceServerRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Identifier: Schema.String.check(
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
        new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
      }),
    ),
  Name: Schema.String.check(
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
        new globalThis.RegExp("^[\\w\\s+=,.@-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w\\s+=,.@-]+$",
      }),
    ),
  Scopes: Schema.optionalKey(
    Schema.Array(ResourceServerScopeType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type UpdateResourceServerResponse = {
  readonly ResourceServer: ResourceServerType;
};

export const UpdateResourceServerResponse = Schema.Struct({
  ResourceServer: ResourceServerType,
});

export type UpdateTermsRequest = {
  readonly TermsId: string;
  readonly UserPoolId: string;
  readonly TermsName?: string;
  readonly TermsSource?: TermsSourceType;
  readonly Enforcement?: TermsEnforcementType;
  readonly Links?: LinksType;
};

export const UpdateTermsRequest = Schema.Struct({
  TermsId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[4][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
    }),
  ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  TermsName: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(terms-of-use|privacy-policy)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(terms-of-use|privacy-policy)$",
      }),
    ),
  ),
  TermsSource: Schema.optionalKey(TermsSourceType),
  Enforcement: Schema.optionalKey(TermsEnforcementType),
  Links: Schema.optionalKey(LinksType),
});

export type UpdateTermsResponse = { readonly Terms?: TermsType };

export const UpdateTermsResponse = Schema.Struct({
  Terms: Schema.optionalKey(TermsType),
});

export type UpdateUserAttributesRequest = {
  readonly UserAttributes: globalThis.ReadonlyArray<AttributeType>;
  readonly AccessToken: string;
  readonly ClientMetadata?: ClientMetadataType;
};

export const UpdateUserAttributesRequest = Schema.Struct({
  UserAttributes: Schema.Array(AttributeType),
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  ClientMetadata: Schema.optionalKey(ClientMetadataType),
});

export type UpdateUserAttributesResponse = {
  readonly CodeDeliveryDetailsList?: globalThis.ReadonlyArray<CodeDeliveryDetailsType>;
};

export const UpdateUserAttributesResponse = Schema.Struct({
  CodeDeliveryDetailsList: Schema.optionalKey(
    Schema.Array(CodeDeliveryDetailsType),
  ),
});

export type UpdateUserPoolRequest = {
  readonly UserPoolId: string;
  readonly Policies?: UserPoolPolicyType;
  readonly DeletionProtection?: DeletionProtectionType;
  readonly LambdaConfig?: LambdaConfigType;
  readonly AutoVerifiedAttributes?: globalThis.ReadonlyArray<VerifiedAttributeType>;
  readonly SmsVerificationMessage?: string;
  readonly EmailVerificationMessage?: string;
  readonly EmailVerificationSubject?: string;
  readonly VerificationMessageTemplate?: VerificationMessageTemplateType;
  readonly SmsAuthenticationMessage?: string;
  readonly UserAttributeUpdateSettings?: UserAttributeUpdateSettingsType;
  readonly MfaConfiguration?: UserPoolMfaType;
  readonly DeviceConfiguration?: DeviceConfigurationType;
  readonly EmailConfiguration?: EmailConfigurationType;
  readonly SmsConfiguration?: SmsConfigurationType;
  readonly UserPoolTags?: UserPoolTagsType;
  readonly AdminCreateUserConfig?: AdminCreateUserConfigType;
  readonly UserPoolAddOns?: UserPoolAddOnsType;
  readonly AccountRecoverySetting?: AccountRecoverySettingType;
  readonly PoolName?: string;
  readonly UserPoolTier?: UserPoolTierType;
  readonly KeyConfiguration?: KeyConfigurationType;
  readonly IssuerConfiguration?: IssuerConfigurationType;
  readonly AcrConfiguration?: AcrConfigurationType;
};

export const UpdateUserPoolRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  Policies: Schema.optionalKey(UserPoolPolicyType),
  DeletionProtection: Schema.optionalKey(DeletionProtectionType),
  LambdaConfig: Schema.optionalKey(LambdaConfigType),
  AutoVerifiedAttributes: Schema.optionalKey(
    Schema.Array(VerifiedAttributeType),
  ),
  SmsVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  EmailVerificationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20000).annotate({
          expected: "a string with at most 20000 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*\\{####\\}[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s*]*$",
        }),
      ),
  ),
  EmailVerificationSubject: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\s]+$",
        }),
      ),
  ),
  VerificationMessageTemplate: Schema.optionalKey(
    VerificationMessageTemplateType,
  ),
  SmsAuthenticationMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(140).annotate({
          expected: "a string with at most 140 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\{####\\}", "u")).annotate({
          expected: "a string matching the RegExp \\{####\\}",
        }),
      ),
  ),
  UserAttributeUpdateSettings: Schema.optionalKey(
    UserAttributeUpdateSettingsType,
  ),
  MfaConfiguration: Schema.optionalKey(UserPoolMfaType),
  DeviceConfiguration: Schema.optionalKey(DeviceConfigurationType),
  EmailConfiguration: Schema.optionalKey(EmailConfigurationType),
  SmsConfiguration: Schema.optionalKey(SmsConfigurationType),
  UserPoolTags: Schema.optionalKey(UserPoolTagsType),
  AdminCreateUserConfig: Schema.optionalKey(AdminCreateUserConfigType),
  UserPoolAddOns: Schema.optionalKey(UserPoolAddOnsType),
  AccountRecoverySetting: Schema.optionalKey(AccountRecoverySettingType),
  PoolName: Schema.optionalKey(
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
  UserPoolTier: Schema.optionalKey(UserPoolTierType),
  KeyConfiguration: Schema.optionalKey(KeyConfigurationType),
  IssuerConfiguration: Schema.optionalKey(IssuerConfigurationType),
  AcrConfiguration: Schema.optionalKey(AcrConfigurationType),
});

export type UpdateUserPoolClientRequest = {
  readonly UserPoolId: string;
  readonly ClientId: string;
  readonly ClientName?: string;
  readonly RefreshTokenValidity?: number;
  readonly AccessTokenValidity?: number;
  readonly IdTokenValidity?: number;
  readonly TokenValidityUnits?: TokenValidityUnitsType;
  readonly ReadAttributes?: globalThis.ReadonlyArray<string>;
  readonly WriteAttributes?: globalThis.ReadonlyArray<string>;
  readonly ExplicitAuthFlows?: globalThis.ReadonlyArray<ExplicitAuthFlowsType>;
  readonly SupportedIdentityProviders?: globalThis.ReadonlyArray<string>;
  readonly CallbackURLs?: globalThis.ReadonlyArray<string>;
  readonly LogoutURLs?: globalThis.ReadonlyArray<string>;
  readonly DefaultRedirectURI?: string;
  readonly AllowedOAuthFlows?: globalThis.ReadonlyArray<OAuthFlowType>;
  readonly AllowedOAuthScopes?: globalThis.ReadonlyArray<string>;
  readonly AllowedOAuthFlowsUserPoolClient?: boolean;
  readonly AnalyticsConfiguration?: AnalyticsConfigurationType;
  readonly PreventUserExistenceErrors?: PreventUserExistenceErrorTypes;
  readonly EnableTokenRevocation?: boolean;
  readonly EnablePropagateAdditionalUserContextData?: boolean;
  readonly AuthSessionValidity?: number;
  readonly RefreshTokenRotation?: RefreshTokenRotationType;
};

export const UpdateUserPoolClientRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ClientId: Schema.String.annotate({ format: "password" })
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
      Schema.isPattern(new globalThis.RegExp("^[\\w+]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+]+$",
      }),
    ),
  ClientName: Schema.optionalKey(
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
  RefreshTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(315360000).annotate({
          expected: "a value less than or equal to 315360000",
        }),
      ),
  ),
  AccessTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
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
  IdTokenValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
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
  TokenValidityUnits: Schema.optionalKey(TokenValidityUnitsType),
  ReadAttributes: Schema.optionalKey(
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
  WriteAttributes: Schema.optionalKey(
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
  ExplicitAuthFlows: Schema.optionalKey(Schema.Array(ExplicitAuthFlowsType)),
  SupportedIdentityProviders: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp(
              "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\p{Z}]+$",
          }),
        ),
    ),
  ),
  CallbackURLs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
            new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  LogoutURLs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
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
            new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  DefaultRedirectURI: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+$",
        }),
      ),
  ),
  AllowedOAuthFlows: Schema.optionalKey(
    Schema.Array(OAuthFlowType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  AllowedOAuthScopes: Schema.optionalKey(
    Schema.Array(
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
            new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$",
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
  AllowedOAuthFlowsUserPoolClient: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfigurationType),
  PreventUserExistenceErrors: Schema.optionalKey(
    PreventUserExistenceErrorTypes,
  ),
  EnableTokenRevocation: Schema.optionalKey(Schema.Boolean),
  EnablePropagateAdditionalUserContextData: Schema.optionalKey(Schema.Boolean),
  AuthSessionValidity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(3).annotate({
          expected: "a value greater than or equal to 3",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(15).annotate({
          expected: "a value less than or equal to 15",
        }),
      ),
  ),
  RefreshTokenRotation: Schema.optionalKey(RefreshTokenRotationType),
});

export type UpdateUserPoolClientResponse = {
  readonly UserPoolClient?: UserPoolClientType;
};

export const UpdateUserPoolClientResponse = Schema.Struct({
  UserPoolClient: Schema.optionalKey(UserPoolClientType),
});

export type UpdateUserPoolDomainRequest = {
  readonly Domain: string;
  readonly UserPoolId: string;
  readonly ManagedLoginVersion?: number;
  readonly CustomDomainConfig?: CustomDomainConfigType;
  readonly Routing?: RoutingType;
};

export const UpdateUserPoolDomainRequest = Schema.Struct({
  Domain: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
      }),
    ),
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  ManagedLoginVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
  Routing: Schema.optionalKey(RoutingType),
});

export type UpdateUserPoolDomainResponse = {
  readonly ManagedLoginVersion?: number;
  readonly CloudFrontDomain?: string;
  readonly Routing?: RoutingType;
};

export const UpdateUserPoolDomainResponse = Schema.Struct({
  ManagedLoginVersion: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CloudFrontDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
            "^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9](?:[a-z0-9\\-]{0,61}[a-z0-9])?$",
        }),
      ),
  ),
  Routing: Schema.optionalKey(RoutingType),
});

export type UpdateUserPoolReplicaRequest = {
  readonly UserPoolId: string;
  readonly RegionName: string;
  readonly Status: UpdateReplicaStatusType;
};

export const UpdateUserPoolReplicaRequest = Schema.Struct({
  UserPoolId: Schema.String.check(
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
        new globalThis.RegExp("^[\\w-]+_[0-9a-zA-Z]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w-]+_[0-9a-zA-Z]+$",
      }),
    ),
  RegionName: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Status: UpdateReplicaStatusType,
});

export type UpdateUserPoolReplicaResponse = {
  readonly UserPoolReplica?: UserPoolReplicaType;
};

export const UpdateUserPoolReplicaResponse = Schema.Struct({
  UserPoolReplica: Schema.optionalKey(UserPoolReplicaType),
});

export type VerifySoftwareTokenRequest = {
  readonly AccessToken?: string;
  readonly Session?: string;
  readonly UserCode: string;
  readonly FriendlyDeviceName?: string;
};

export const VerifySoftwareTokenRequest = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$",
      }),
    ),
  ),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
  UserCode: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
  FriendlyDeviceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(131072).annotate({
        expected: "a string with at most 131072 code points",
      }),
    ),
  ),
});

export type VerifySoftwareTokenResponse = {
  readonly Status?: VerifySoftwareTokenResponseType;
  readonly Session?: string;
};

export const VerifySoftwareTokenResponse = Schema.Struct({
  Status: Schema.optionalKey(VerifySoftwareTokenResponseType),
  Session: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      ),
  ),
});

export type EnableSoftwareTokenMFAException = { readonly message?: string };

export const EnableSoftwareTokenMFAException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type VerifyUserAttributeRequest = {
  readonly AccessToken: string;
  readonly AttributeName: string;
  readonly Code: string;
};

export const VerifyUserAttributeRequest = Schema.Struct({
  AccessToken: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=.]+$", "u")).annotate(
      { expected: "a string matching the RegExp ^[A-Za-z0-9-_=.]+$" },
    ),
  ),
  AttributeName: Schema.String.check(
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
        new globalThis.RegExp(
          "^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+$",
      }),
    ),
  Code: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\S]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\S]+$",
      }),
    ),
});
