// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type PrimaryEmailUpdateStatus =
  | "PENDING"
  | "ACCEPTED"
  | "COMPLETED"
  | "FAILED"
  | string;

export const PrimaryEmailUpdateStatus = Schema.Union([
  Schema.Literal("PENDING"),
  Schema.Literal("ACCEPTED"),
  Schema.Literal("COMPLETED"),
  Schema.Literal("FAILED"),
  Schema.String,
]).annotate({ identifier: "PrimaryEmailUpdateStatus" });

export type ValidationExceptionReason =
  | "invalidRegionOptTarget"
  | "fieldValidationFailed"
  | string;

export const ValidationExceptionReason = Schema.Union([
  Schema.Literal("invalidRegionOptTarget"),
  Schema.Literal("fieldValidationFailed"),
  Schema.String,
]).annotate({ identifier: "ValidationExceptionReason" });

export type ValidationExceptionField = {
  readonly name: string;
  readonly message: string;
};

export const ValidationExceptionField = Schema.Struct({
  name: Schema.String,
  message: Schema.String.annotate({ format: "password" }),
}).annotate({ identifier: "ValidationExceptionField" });

export type AlternateContactType =
  | "BILLING"
  | "OPERATIONS"
  | "SECURITY"
  | string;

export const AlternateContactType = Schema.Union([
  Schema.Literal("BILLING"),
  Schema.Literal("OPERATIONS"),
  Schema.Literal("SECURITY"),
  Schema.String,
]).annotate({ identifier: "AlternateContactType" });

export type AccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "CLOSED"
  | string;

export const AccountState = Schema.Union([
  Schema.Literal("PENDING_ACTIVATION"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("SUSPENDED"),
  Schema.Literal("CLOSED"),
  Schema.String,
]).annotate({ identifier: "AccountState" });

export type AlternateContact = {
  readonly Name?: string;
  readonly Title?: string;
  readonly EmailAddress?: string;
  readonly PhoneNumber?: string;
  readonly AlternateContactType?: AlternateContactType;
};

export const AlternateContact = Schema.Struct({
  Name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
    ),
  ),
  Title: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
  ),
  EmailAddress: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(254).annotate({
            expected: "a string with at most 254 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
          }),
        ),
    ),
  ),
  PhoneNumber: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(25).annotate({
            expected: "a string with at most 25 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\s0-9()+-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\s0-9()+-]+$",
          }),
        ),
    ),
  ),
  AlternateContactType: Schema.optionalKey(
    optionalRestJsonMember(AlternateContactType),
  ),
}).annotate({ identifier: "AlternateContact" });

export type ContactInformation = {
  readonly FullName: string;
  readonly AddressLine1: string;
  readonly AddressLine2?: string;
  readonly AddressLine3?: string;
  readonly City: string;
  readonly StateOrRegion?: string;
  readonly DistrictOrCounty?: string;
  readonly PostalCode: string;
  readonly CountryCode: string;
  readonly PhoneNumber: string;
  readonly CompanyName?: string;
  readonly WebsiteUrl?: string;
};

export const ContactInformation = Schema.Struct({
  FullName: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  AddressLine1: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    ),
  AddressLine2: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        ),
    ),
  ),
  AddressLine3: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        ),
    ),
  ),
  City: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  StateOrRegion: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
  ),
  DistrictOrCounty: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
  ),
  PostalCode: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  CountryCode: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  PhoneNumber: Schema.String.annotate({ format: "password" })
    .check(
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
        new globalThis.RegExp("^[+][\\s0-9()-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[+][\\s0-9()-]+$",
      }),
    ),
  CompanyName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
  ),
  WebsiteUrl: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "ContactInformation" });

export type PhoneNumberVerificationStatus =
  | "PENDING"
  | "VERIFIED"
  | "UNVERIFIED"
  | "NOT_SUPPORTED"
  | string;

export const PhoneNumberVerificationStatus = Schema.Union([
  Schema.Literal("PENDING"),
  Schema.Literal("VERIFIED"),
  Schema.Literal("UNVERIFIED"),
  Schema.Literal("NOT_SUPPORTED"),
  Schema.String,
]).annotate({ identifier: "PhoneNumberVerificationStatus" });

export type AwsAccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "CLOSED"
  | string;

export const AwsAccountState = Schema.Union([
  Schema.Literal("PENDING_ACTIVATION"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("SUSPENDED"),
  Schema.Literal("CLOSED"),
  Schema.String,
]).annotate({ identifier: "AwsAccountState" });

export type RegionOptStatus =
  | "ENABLED"
  | "ENABLING"
  | "DISABLING"
  | "DISABLED"
  | "ENABLED_BY_DEFAULT"
  | string;

export const RegionOptStatus = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("ENABLING"),
  Schema.Literal("DISABLING"),
  Schema.Literal("DISABLED"),
  Schema.Literal("ENABLED_BY_DEFAULT"),
  Schema.String,
]).annotate({ identifier: "RegionOptStatus" });

export type Region = {
  readonly RegionName?: string;
  readonly RegionOptStatus?: RegionOptStatus;
};

export const Region = Schema.Struct({
  RegionName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
  ),
  RegionOptStatus: Schema.optionalKey(optionalRestJsonMember(RegionOptStatus)),
}).annotate({ identifier: "Region" });

export type AcceptPrimaryEmailUpdateRequest = {
  readonly AccountId: string;
  readonly PrimaryEmail: string;
  readonly Otp: string;
};

export const AcceptPrimaryEmailUpdateRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  PrimaryEmail: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  Otp: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{6}$", "u")).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9]{6}$",
    }),
  ),
});

export type AcceptPrimaryEmailUpdateResponseContent = {
  readonly Status?: PrimaryEmailUpdateStatus;
};

export const AcceptPrimaryEmailUpdateResponseContent = Schema.Struct({
  Status: Schema.optionalKey(optionalRestJsonMember(PrimaryEmailUpdateStatus)),
});

export type AccessDeniedException = {
  readonly message: string;
  readonly errorType?: string;
};

export const AccessDeniedException = Schema.Struct({
  message: Schema.String,
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ConflictException = {
  readonly message: string;
  readonly errorType?: string;
};

export const ConflictException = Schema.Struct({
  message: Schema.String,
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InternalServerException = {
  readonly message: string;
  readonly errorType?: string;
};

export const InternalServerException = Schema.Struct({
  message: Schema.String,
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceNotFoundException = {
  readonly message: string;
  readonly errorType?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.String,
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TooManyRequestsException = {
  readonly message: string;
  readonly errorType?: string;
};

export const TooManyRequestsException = Schema.Struct({
  message: Schema.String,
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ValidationException = {
  readonly message: string;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: globalThis.ReadonlyArray<ValidationExceptionField>;
};

export const ValidationException = Schema.Struct({
  message: Schema.String.annotate({ format: "password" }),
  reason: Schema.optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
  fieldList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ValidationExceptionField)),
  ),
});

export type DeleteAlternateContactRequest = {
  readonly AlternateContactType: AlternateContactType;
  readonly AccountId?: string;
};

export const DeleteAlternateContactRequest = Schema.Struct({
  AlternateContactType: AlternateContactType,
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type DisableRegionRequest = {
  readonly AccountId?: string;
  readonly RegionName: string;
};

export const DisableRegionRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
  RegionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
});

export type EnableRegionRequest = {
  readonly AccountId?: string;
  readonly RegionName: string;
};

export const EnableRegionRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
  RegionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
});

export type GetAccountInformationRequest = { readonly AccountId?: string };

export const GetAccountInformationRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type GetAccountInformationResponseContent = {
  readonly AccountId?: string;
  readonly AccountName?: string;
  readonly AccountCreatedDate?: string;
  readonly AccountState?: AccountState;
};

export const GetAccountInformationResponseContent = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
  AccountName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(new globalThis.RegExp("^[ -;=?-~]+$", "u")).annotate(
            { expected: "a string matching the RegExp ^[ -;=?-~]+$" },
          ),
        ),
    ),
  ),
  AccountCreatedDate: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  AccountState: Schema.optionalKey(optionalRestJsonMember(AccountState)),
});

export type GetAlternateContactRequest = {
  readonly AlternateContactType: AlternateContactType;
  readonly AccountId?: string;
};

export const GetAlternateContactRequest = Schema.Struct({
  AlternateContactType: AlternateContactType,
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type GetAlternateContactResponseContent = {
  readonly AlternateContact?: AlternateContact;
};

export const GetAlternateContactResponseContent = Schema.Struct({
  AlternateContact: Schema.optionalKey(
    optionalRestJsonMember(AlternateContact),
  ),
});

export type GetContactInformationRequest = { readonly AccountId?: string };

export const GetContactInformationRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type GetContactInformationResponseContent = {
  readonly ContactInformation?: ContactInformation;
  readonly VerificationStatus?: PhoneNumberVerificationStatus;
};

export const GetContactInformationResponseContent = Schema.Struct({
  ContactInformation: Schema.optionalKey(
    optionalRestJsonMember(ContactInformation),
  ),
  VerificationStatus: Schema.optionalKey(
    optionalRestJsonMember(PhoneNumberVerificationStatus),
  ),
});

export type GetGovCloudAccountInformationRequest = {
  readonly StandardAccountId?: string;
};

export const GetGovCloudAccountInformationRequest = Schema.Struct({
  StandardAccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type GetGovCloudAccountInformationResponseContent = {
  readonly GovCloudAccountId: string;
  readonly AccountState: AwsAccountState;
};

export const GetGovCloudAccountInformationResponseContent = Schema.Struct({
  GovCloudAccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  AccountState: AwsAccountState,
});

export type ResourceUnavailableException = {
  readonly message: string;
  readonly errorType?: string;
};

export const ResourceUnavailableException = Schema.Struct({
  message: Schema.String,
  errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetPrimaryEmailRequest = { readonly AccountId: string };

export const GetPrimaryEmailRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
});

export type GetPrimaryEmailResponseContent = { readonly PrimaryEmail?: string };

export const GetPrimaryEmailResponseContent = Schema.Struct({
  PrimaryEmail: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
    ),
  ),
});

export type GetPrimaryEmailUpdateStatusRequest = {
  readonly AccountId?: string;
};

export const GetPrimaryEmailUpdateStatusRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type GetPrimaryEmailUpdateStatusResponseContent = {
  readonly Status: PrimaryEmailUpdateStatus;
  readonly UpdatedAt?: number;
};

export const GetPrimaryEmailUpdateStatusResponseContent = Schema.Struct({
  Status: PrimaryEmailUpdateStatus,
  UpdatedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type GetRegionOptStatusRequest = {
  readonly AccountId?: string;
  readonly RegionName: string;
};

export const GetRegionOptStatusRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
  RegionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  ),
});

export type GetRegionOptStatusResponseContent = {
  readonly RegionName?: string;
  readonly RegionOptStatus?: RegionOptStatus;
};

export const GetRegionOptStatusResponseContent = Schema.Struct({
  RegionName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ),
  ),
  RegionOptStatus: Schema.optionalKey(optionalRestJsonMember(RegionOptStatus)),
});

export type ListRegionsRequest = {
  readonly AccountId?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly RegionOptStatusContains?: globalThis.ReadonlyArray<RegionOptStatus>;
};

export const ListRegionsRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
  MaxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
  ),
  RegionOptStatusContains: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(RegionOptStatus)),
  ),
});

export type ListRegionsResponseContent = {
  readonly NextToken?: string;
  readonly Regions?: globalThis.ReadonlyArray<Region>;
};

export const ListRegionsResponseContent = Schema.Struct({
  NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Regions: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Region))),
});

export type PutAccountNameRequest = {
  readonly AccountName: string;
  readonly AccountId?: string;
};

export const PutAccountNameRequest = Schema.Struct({
  AccountName: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[ -;=?-~]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[ -;=?-~]+$",
      }),
    ),
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type PutAlternateContactRequest = {
  readonly Name: string;
  readonly Title: string;
  readonly EmailAddress: string;
  readonly PhoneNumber: string;
  readonly AlternateContactType: AlternateContactType;
  readonly AccountId?: string;
};

export const PutAlternateContactRequest = Schema.Struct({
  Name: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  Title: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  EmailAddress: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(254).annotate({
        expected: "a string with at most 254 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
      }),
    ),
  PhoneNumber: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s0-9()+-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s0-9()+-]+$",
      }),
    ),
  AlternateContactType: AlternateContactType,
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type PutContactInformationRequest = {
  readonly ContactInformation: ContactInformation;
  readonly AccountId?: string;
};

export const PutContactInformationRequest = Schema.Struct({
  ContactInformation: ContactInformation,
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type SendPhoneNumberVerificationRequest = {
  readonly AccountId?: string;
};

export const SendPhoneNumberVerificationRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
});

export type SendPhoneNumberVerificationResponseContent = {
  readonly Status?: PhoneNumberVerificationStatus;
};

export const SendPhoneNumberVerificationResponseContent = Schema.Struct({
  Status: Schema.optionalKey(
    optionalRestJsonMember(PhoneNumberVerificationStatus),
  ),
});

export type StartPrimaryEmailUpdateRequest = {
  readonly AccountId: string;
  readonly PrimaryEmail: string;
};

export const StartPrimaryEmailUpdateRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  PrimaryEmail: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
});

export type StartPrimaryEmailUpdateResponseContent = {
  readonly Status?: PrimaryEmailUpdateStatus;
};

export const StartPrimaryEmailUpdateResponseContent = Schema.Struct({
  Status: Schema.optionalKey(optionalRestJsonMember(PrimaryEmailUpdateStatus)),
});

export type VerifyPhoneNumberRequest = {
  readonly AccountId?: string;
  readonly Otp: string;
};

export const VerifyPhoneNumberRequest = Schema.Struct({
  AccountId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  ),
  Otp: Schema.String.annotate({ format: "password" }).check(
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{6}$", "u")).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9]{6}$",
    }),
  ),
});

export type VerifyPhoneNumberResponseContent = {
  readonly Status?: PhoneNumberVerificationStatus;
};

export const VerifyPhoneNumberResponseContent = Schema.Struct({
  Status: Schema.optionalKey(
    optionalRestJsonMember(PhoneNumberVerificationStatus),
  ),
});
