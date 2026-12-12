// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{6}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -;=?-~]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s0-9()+-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[+][\\s0-9()-]+$", "u")),
);

export const AcceptPrimaryEmailUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.String.check(schemaPattern),
      PrimaryEmail: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
      Otp: Schema.String.annotate({ format: "password" }).check(
        schemaPattern_2,
      ),
    }),
);

export type AcceptPrimaryEmailUpdateRequest =
  typeof AcceptPrimaryEmailUpdateRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.String,
    errorType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = AccessDeniedException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const DisableRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    RegionName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
  }),
);

export type DisableRegionRequest = typeof DisableRegionRequest.Type;

export const EnableRegionRequest = DisableRegionRequest;

export type EnableRegionRequest = typeof EnableRegionRequest.Type;

export const GetAccountInformationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
    }),
);

export type GetAccountInformationRequest =
  typeof GetAccountInformationRequest.Type;

export const GetContactInformationRequest = GetAccountInformationRequest;

export type GetContactInformationRequest =
  typeof GetContactInformationRequest.Type;

export const GetGovCloudAccountInformationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StandardAccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
    }),
  );

export type GetGovCloudAccountInformationRequest =
  typeof GetGovCloudAccountInformationRequest.Type;

export const ResourceUnavailableException = AccessDeniedException;

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const GetPrimaryEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(schemaPattern),
  }),
);

export type GetPrimaryEmailRequest = typeof GetPrimaryEmailRequest.Type;

export const GetPrimaryEmailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PrimaryEmail: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(5).annotate({
              expected: "a string with at least 5 code points",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
          ),
        ),
      ),
    }),
);

export type GetPrimaryEmailResponseContent =
  typeof GetPrimaryEmailResponseContent.Type;

export const GetPrimaryEmailUpdateStatusRequest = GetAccountInformationRequest;

export type GetPrimaryEmailUpdateStatusRequest =
  typeof GetPrimaryEmailUpdateStatusRequest.Type;

export const GetRegionOptStatusRequest = DisableRegionRequest;

export type GetRegionOptStatusRequest = typeof GetRegionOptStatusRequest.Type;

export const PutAccountNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountName: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_3,
    ),
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
  }),
);

export type PutAccountNameRequest = typeof PutAccountNameRequest.Type;

export const SendPhoneNumberVerificationRequest = GetAccountInformationRequest;

export type SendPhoneNumberVerificationRequest =
  typeof SendPhoneNumberVerificationRequest.Type;

export const StartPrimaryEmailUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.String.check(schemaPattern),
      PrimaryEmail: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    }),
);

export type StartPrimaryEmailUpdateRequest =
  typeof StartPrimaryEmailUpdateRequest.Type;

export const VerifyPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    Otp: Schema.String.annotate({ format: "password" }).check(schemaPattern_2),
  }),
);

export type VerifyPhoneNumberRequest = typeof VerifyPhoneNumberRequest.Type;

export const PrimaryEmailUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PrimaryEmailUpdateStatus" }),
);

export type PrimaryEmailUpdateStatus = typeof PrimaryEmailUpdateStatus.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    message: Schema.String.annotate({ format: "password" }),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AlternateContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AlternateContactType" }),
);

export type AlternateContactType = typeof AlternateContactType.Type;

export const AccountState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AccountState" }),
);

export type AccountState = typeof AccountState.Type;

export const ContactInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FullName: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
    AddressLine1: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    ),
    AddressLine2: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        ),
      ),
    ),
    AddressLine3: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        ),
      ),
    ),
    City: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
    StateOrRegion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    DistrictOrCounty: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    PostalCode: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
    CountryCode: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(2).annotate({
        expected: "a string with at least 2 code points",
      }),
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
    PhoneNumber: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
      schemaPattern_6,
    ),
    CompanyName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    WebsiteUrl: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ContactInformation" }),
);

export type ContactInformation = typeof ContactInformation.Type;

export const PhoneNumberVerificationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "PhoneNumberVerificationStatus" }),
);

export type PhoneNumberVerificationStatus =
  typeof PhoneNumberVerificationStatus.Type;

export const AwsAccountState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AwsAccountState" }),
);

export type AwsAccountState = typeof AwsAccountState.Type;

export const RegionOptStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RegionOptStatus" }),
);

export type RegionOptStatus = typeof RegionOptStatus.Type;

export const AcceptPrimaryEmailUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: Schema.optionalKey(
        optionalRestJsonMember(PrimaryEmailUpdateStatus),
      ),
    }),
  );

export type AcceptPrimaryEmailUpdateResponseContent =
  typeof AcceptPrimaryEmailUpdateResponseContent.Type;

export const GetPrimaryEmailUpdateStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: PrimaryEmailUpdateStatus,
      UpdatedAt: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
  );

export type GetPrimaryEmailUpdateStatusResponseContent =
  typeof GetPrimaryEmailUpdateStatusResponseContent.Type;

export const StartPrimaryEmailUpdateResponseContent =
  AcceptPrimaryEmailUpdateResponseContent;

export type StartPrimaryEmailUpdateResponseContent =
  typeof StartPrimaryEmailUpdateResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.String.annotate({ format: "password" }),
    reason: Schema.optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteAlternateContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AlternateContactType: AlternateContactType,
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
    }),
);

export type DeleteAlternateContactRequest =
  typeof DeleteAlternateContactRequest.Type;

export const GetAlternateContactRequest = DeleteAlternateContactRequest;

export type GetAlternateContactRequest = typeof GetAlternateContactRequest.Type;

export const PutAlternateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    Title: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
    EmailAddress: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(254).annotate({
        expected: "a string with at most 254 code points",
      }),
      schemaPattern_4,
    ),
    PhoneNumber: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(25).annotate({
        expected: "a string with at most 25 code points",
      }),
      schemaPattern_5,
    ),
    AlternateContactType: AlternateContactType,
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
  }),
);

export type PutAlternateContactRequest = typeof PutAlternateContactRequest.Type;

export const AlternateContact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
    ),
    Title: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    EmailAddress: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(254).annotate({
            expected: "a string with at most 254 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    PhoneNumber: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(25).annotate({
            expected: "a string with at most 25 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    AlternateContactType: Schema.optionalKey(
      optionalRestJsonMember(AlternateContactType),
    ),
  }).annotate({ identifier: "AlternateContact" }),
);

export type AlternateContact = typeof AlternateContact.Type;

export const GetAccountInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      AccountName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(50).annotate({
              expected: "a string with at most 50 code points",
            }),
            schemaPattern_3,
          ),
        ),
      ),
      AccountCreatedDate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      AccountState: Schema.optionalKey(optionalRestJsonMember(AccountState)),
    }),
  );

export type GetAccountInformationResponseContent =
  typeof GetAccountInformationResponseContent.Type;

export const PutContactInformationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ContactInformation: ContactInformation,
      AccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
    }),
);

export type PutContactInformationRequest =
  typeof PutContactInformationRequest.Type;

export const GetContactInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ContactInformation: Schema.optionalKey(
        optionalRestJsonMember(ContactInformation),
      ),
      VerificationStatus: Schema.optionalKey(
        optionalRestJsonMember(PhoneNumberVerificationStatus),
      ),
    }),
  );

export type GetContactInformationResponseContent =
  typeof GetContactInformationResponseContent.Type;

export const SendPhoneNumberVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: Schema.optionalKey(
        optionalRestJsonMember(PhoneNumberVerificationStatus),
      ),
    }),
  );

export type SendPhoneNumberVerificationResponseContent =
  typeof SendPhoneNumberVerificationResponseContent.Type;

export const VerifyPhoneNumberResponseContent =
  SendPhoneNumberVerificationResponseContent;

export type VerifyPhoneNumberResponseContent =
  typeof VerifyPhoneNumberResponseContent.Type;

export const GetGovCloudAccountInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GovCloudAccountId: Schema.String.check(schemaPattern),
      AccountState: AwsAccountState,
    }),
  );

export type GetGovCloudAccountInformationResponseContent =
  typeof GetGovCloudAccountInformationResponseContent.Type;

export const GetRegionOptStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(50).annotate({
              expected: "a string with at most 50 code points",
            }),
          ),
        ),
      ),
      RegionOptStatus: Schema.optionalKey(
        optionalRestJsonMember(RegionOptStatus),
      ),
    }),
  );

export type GetRegionOptStatusResponseContent =
  typeof GetRegionOptStatusResponseContent.Type;

export const ListRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
  }),
);

export type ListRegionsRequest = typeof ListRegionsRequest.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    RegionOptStatus: Schema.optionalKey(
      optionalRestJsonMember(RegionOptStatus),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const GetAlternateContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AlternateContact: Schema.optionalKey(
        optionalRestJsonMember(AlternateContact),
      ),
    }),
  );

export type GetAlternateContactResponseContent =
  typeof GetAlternateContactResponseContent.Type;

export const ListRegionsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Regions: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Region))),
  }),
);

export type ListRegionsResponseContent = typeof ListRegionsResponseContent.Type;
