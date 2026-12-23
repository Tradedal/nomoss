// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Never,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{6}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:mpa:[a-z0-9-]{1,20}:[0-9]{12}:session\\/[a-zA-Z0-9._-]+\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -;=?-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:mpa:[a-z0-9-]{1,20}:[0-9]{12}:approval-team\\/[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s0-9()+-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[+][\\s0-9()-]+$", "u")),
);

export const AcceptPrimaryEmailUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrimaryEmail: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(5),
        isMaxCodePoints(64),
      ),
      Otp: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_2,
      ),
      RequesterComment: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(200),
          ),
        ),
      ),
    }),
);

export type AcceptPrimaryEmailUpdateRequest =
  typeof AcceptPrimaryEmailUpdateRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    errorType: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const DeleteMpaConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RequesterComment: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMaxCodePoints(200),
          ),
        ),
      ),
    }),
);

export type DeleteMpaConfigurationRequest =
  typeof DeleteMpaConfigurationRequest.Type;

export const DeleteMpaConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MpaSessionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type DeleteMpaConfigurationResponseContent =
  typeof DeleteMpaConfigurationResponseContent.Type;

export const DisableRegionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    RegionName: Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
  }),
);

export type DisableRegionRequest = typeof DisableRegionRequest.Type;

export const EnableRegionRequest = DisableRegionRequest;

export type EnableRegionRequest = typeof EnableRegionRequest.Type;

export const GetAccountInformationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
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
    Struct({
      StandardAccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type GetGovCloudAccountInformationRequest =
  typeof GetGovCloudAccountInformationRequest.Type;

export const ResourceUnavailableException = AccessDeniedException;

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const GetMpaConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetMpaConfigurationRequest = typeof GetMpaConfigurationRequest.Type;

export const GetPrimaryEmailRequest = GetAccountInformationRequest;

export type GetPrimaryEmailRequest = typeof GetPrimaryEmailRequest.Type;

export const GetPrimaryEmailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrimaryEmail: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(5),
            isMaxCodePoints(64),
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
  Struct({
    AccountName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_4,
    ),
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type PutAccountNameRequest = typeof PutAccountNameRequest.Type;

export const PutMpaConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CurrentTeamSessionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      NewTeamSessionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type PutMpaConfigurationResponseContent =
  typeof PutMpaConfigurationResponseContent.Type;

export const SendPhoneNumberVerificationRequest = GetAccountInformationRequest;

export type SendPhoneNumberVerificationRequest =
  typeof SendPhoneNumberVerificationRequest.Type;

export const StartPrimaryEmailUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      PrimaryEmail: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(5),
        isMaxCodePoints(64),
      ),
    }),
);

export type StartPrimaryEmailUpdateRequest =
  typeof StartPrimaryEmailUpdateRequest.Type;

export const VerifyPhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Otp: Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
  }),
);

export type VerifyPhoneNumberRequest = typeof VerifyPhoneNumberRequest.Type;

export const PrimaryEmailUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrimaryEmailUpdateStatus" }),
);

export type PrimaryEmailUpdateStatus = typeof PrimaryEmailUpdateStatus.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AlternateContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlternateContactType" }),
);

export type AlternateContactType = typeof AlternateContactType.Type;

export const AccountState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountState" }),
);

export type AccountState = typeof AccountState.Type;

export const ContactInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FullName: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
    ),
    AddressLine1: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(60),
    ),
    AddressLine2: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(60),
        ),
      ),
    ),
    AddressLine3: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(60),
        ),
      ),
    ),
    City: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
    ),
    StateOrRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
    DistrictOrCounty: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
    PostalCode: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(20),
    ),
    CountryCode: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
    ),
    PhoneNumber: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_8,
    ),
    CompanyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
    WebsiteUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "ContactInformation" }),
);

export type ContactInformation = typeof ContactInformation.Type;

export const PhoneNumberVerificationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PhoneNumberVerificationStatus" }),
);

export type PhoneNumberVerificationStatus =
  typeof PhoneNumberVerificationStatus.Type;

export const AwsAccountState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AwsAccountState" }),
);

export type AwsAccountState = typeof AwsAccountState.Type;

export const ProtectedActionsVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtectedActionsVersion" }),
);

export type ProtectedActionsVersion = typeof ProtectedActionsVersion.Type;

export const RegionOptStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegionOptStatus" }),
);

export type RegionOptStatus = typeof RegionOptStatus.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const RequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequestStatus" }),
);

export type RequestStatus = typeof RequestStatus.Type;

export const PrimaryEmailMpaSessionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PrimaryEmailMpaSessionStatus" }),
);

export type PrimaryEmailMpaSessionStatus =
  typeof PrimaryEmailMpaSessionStatus.Type;

export const AcceptPrimaryEmailUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(PrimaryEmailUpdateStatus)),
      MpaSessionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type AcceptPrimaryEmailUpdateResponseContent =
  typeof AcceptPrimaryEmailUpdateResponseContent.Type;

export const StartPrimaryEmailUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(PrimaryEmailUpdateStatus)),
    }),
  );

export type StartPrimaryEmailUpdateResponseContent =
  typeof StartPrimaryEmailUpdateResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.annotate({ format: "password" }),
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteAlternateContactRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AlternateContactType: AlternateContactType,
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type DeleteAlternateContactRequest =
  typeof DeleteAlternateContactRequest.Type;

export const GetAlternateContactRequest = DeleteAlternateContactRequest;

export type GetAlternateContactRequest = typeof GetAlternateContactRequest.Type;

export const PutAlternateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    Title: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(50),
    ),
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(254),
      schemaPattern_6,
    ),
    PhoneNumber: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(25),
      schemaPattern_7,
    ),
    AlternateContactType: AlternateContactType,
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type PutAlternateContactRequest = typeof PutAlternateContactRequest.Type;

export const AlternateContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
    Title: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(50),
        ),
      ),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(254),
          schemaPattern_6,
        ),
      ),
    ),
    PhoneNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(25),
          schemaPattern_7,
        ),
      ),
    ),
    AlternateContactType: optionalKey(
      optionalRestJsonMember(AlternateContactType),
    ),
  }).annotate({ identifier: "AlternateContact" }),
);

export type AlternateContact = typeof AlternateContact.Type;

export const GetAccountInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AccountName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      AccountCreatedDate: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      AccountState: optionalKey(optionalRestJsonMember(AccountState)),
    }),
  );

export type GetAccountInformationResponseContent =
  typeof GetAccountInformationResponseContent.Type;

export const PutContactInformationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContactInformation: ContactInformation,
      AccountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type PutContactInformationRequest =
  typeof PutContactInformationRequest.Type;

export const GetContactInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactInformation: optionalKey(
        optionalRestJsonMember(ContactInformation),
      ),
      VerificationStatus: optionalKey(
        optionalRestJsonMember(PhoneNumberVerificationStatus),
      ),
    }),
  );

export type GetContactInformationResponseContent =
  typeof GetContactInformationResponseContent.Type;

export const SendPhoneNumberVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(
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
    Struct({
      GovCloudAccountId: Schema_String.check(schemaPattern),
      AccountState: AwsAccountState,
    }),
  );

export type GetGovCloudAccountInformationResponseContent =
  typeof GetGovCloudAccountInformationResponseContent.Type;

export const PutMpaConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MpaApprovalTeamArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    ProtectedActionsVersion: ProtectedActionsVersion,
    ClientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    RequesterComment: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(200),
        ),
      ),
    ),
  }),
);

export type PutMpaConfigurationRequest = typeof PutMpaConfigurationRequest.Type;

export const GetRegionOptStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        ),
      ),
      RegionOptStatus: optionalKey(optionalRestJsonMember(RegionOptStatus)),
    }),
  );

export type GetRegionOptStatusResponseContent =
  typeof GetRegionOptStatusResponseContent.Type;

export const ListRegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
    ),
    RegionOptStatusContains: optionalKey(
      optionalRestJsonMember(Schema_Array(RegionOptStatus)),
    ),
  }),
);

export type ListRegionsRequest = typeof ListRegionsRequest.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    RegionOptStatus: optionalKey(optionalRestJsonMember(RegionOptStatus)),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const ConfigurationRequestDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CurrentTeamSessionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      NewTeamSessionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      Operation: optionalKey(optionalRestJsonMember(Operation)),
      Status: optionalKey(optionalRestJsonMember(RequestStatus)),
      RequestedTeamArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      RequestedProtectedActionsVersion: optionalKey(
        optionalRestJsonMember(ProtectedActionsVersion),
      ),
      StartedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CompletedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ConfigurationRequestDetails" }),
);

export type ConfigurationRequestDetails =
  typeof ConfigurationRequestDetails.Type;

export const PrimaryEmailMpaStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(PrimaryEmailMpaSessionStatus)),
  }).annotate({ identifier: "PrimaryEmailMpaStatus" }),
);

export type PrimaryEmailMpaStatus = typeof PrimaryEmailMpaStatus.Type;

export const GetAlternateContactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AlternateContact: optionalKey(optionalRestJsonMember(AlternateContact)),
    }),
  );

export type GetAlternateContactResponseContent =
  typeof GetAlternateContactResponseContent.Type;

export const ListRegionsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Regions: optionalKey(optionalRestJsonMember(Schema_Array(Region))),
  }),
);

export type ListRegionsResponseContent = typeof ListRegionsResponseContent.Type;

export const GetMpaConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MpaApprovalTeamArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      ProtectedActionsVersion: optionalKey(
        optionalRestJsonMember(ProtectedActionsVersion),
      ),
      ConfigurationRequest: optionalKey(
        optionalRestJsonMember(ConfigurationRequestDetails),
      ),
    }),
  );

export type GetMpaConfigurationResponseContent =
  typeof GetMpaConfigurationResponseContent.Type;

export const GetPrimaryEmailUpdateStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: PrimaryEmailUpdateStatus,
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      MpaStatus: optionalKey(optionalRestJsonMember(PrimaryEmailMpaStatus)),
    }),
  );

export type GetPrimaryEmailUpdateStatusResponseContent =
  typeof GetPrimaryEmailUpdateStatusResponseContent.Type;
