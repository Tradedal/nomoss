// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https.*\\S.*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-A-Za-z0-9_+=\\/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s*$)[\\s\\S]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,20}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_.-]+)\\.([pP][dD][fF]|[jJ][pP][gG]|[pP][nN][gG])$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\d{4}-(0[0-9]|1[0-2])-([0-2][0-9]|3[0-1]))$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(IG|C|CS|P|D|F|FA|PT|TA|TC|TN|TR|TP|J|LE)[0-9]{10,13}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9]{12}|LL[0-9]{5})$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9A-Z/-]+)$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9]{10})(TQ[0-9]{4})?$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9]{6}-[0-9]{1})$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9\\u3130-\\u318F\\uAC00-\\uD7AF,.( )-\\\\s]*$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9]{10})$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Z]{6,7}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9A-Z]{1,15})$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9]{11}|[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z])$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(01|02|03|07|08)$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-zA-Z0-9/.\\-]{0,200})$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\d{10}|(\\d{10}-\\d{3}))$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{17}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\d{17}|[A-Za-z]{3}\\d{13}|(?=[^A-Za-z]*[A-Za-z][^A-Za-z]*$)[0-9A-Za-z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{39}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{4}\\.[A-Z]\\d{5}\\.\\d{4}$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{10}$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{9}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,12}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^DE[0-9]{9}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((10|11|21|22|23|24|26|27|28|30|31|32|40|41)[0-9]{11}|[59][0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{3}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{1,2}\\d{2}$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{5}[0-9]{4}[A-Z]{1}$", "u")),
);

export const BatchDeleteTaxRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    }),
  );

export type BatchDeleteTaxRegistrationRequest =
  typeof BatchDeleteTaxRegistrationRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    errorCode: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const BatchGetTaxExemptionsRequest = BatchDeleteTaxRegistrationRequest;

export type BatchGetTaxExemptionsRequest =
  typeof BatchGetTaxExemptionsRequest.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteSupplementalTaxRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authorityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteSupplementalTaxRegistrationRequest =
  typeof DeleteSupplementalTaxRegistrationRequest.Type;

export const DeleteTaxRegistrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type DeleteTaxRegistrationRequest =
  typeof DeleteTaxRegistrationRequest.Type;

export const GetTaxExemptionTypesRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetTaxExemptionTypesRequest =
  typeof GetTaxExemptionTypesRequest.Type;

export const GetTaxInheritanceRequest = GetTaxExemptionTypesRequest;

export type GetTaxInheritanceRequest = typeof GetTaxInheritanceRequest.Type;

export const GetTaxRegistrationRequest = DeleteTaxRegistrationRequest;

export type GetTaxRegistrationRequest = typeof GetTaxRegistrationRequest.Type;

export const GetTaxRegistrationDocumentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationFilePath: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      presignedS3Url: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type GetTaxRegistrationDocumentResponseContent =
  typeof GetTaxRegistrationDocumentResponseContent.Type;

export const ListSupplementalTaxRegistrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListSupplementalTaxRegistrationsRequest =
  typeof ListSupplementalTaxRegistrationsRequest.Type;

export const ListTaxExemptionsRequest = ListSupplementalTaxRegistrationsRequest;

export type ListTaxExemptionsRequest = typeof ListTaxExemptionsRequest.Type;

export const ListTaxRegistrationsRequest =
  ListSupplementalTaxRegistrationsRequest;

export type ListTaxRegistrationsRequest =
  typeof ListTaxRegistrationsRequest.Type;

export const PutTaxExemptionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      caseId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type PutTaxExemptionResponseContent =
  typeof PutTaxExemptionResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const AttachmentUploadException = AccessDeniedException;

export type AttachmentUploadException = typeof AttachmentUploadException.Type;

export const CaseCreationLimitExceededException = AccessDeniedException;

export type CaseCreationLimitExceededException =
  typeof CaseCreationLimitExceededException.Type;

export const BatchDeleteTaxRegistrationError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      message: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      code: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchDeleteTaxRegistrationError" }),
);

export type BatchDeleteTaxRegistrationError =
  typeof BatchDeleteTaxRegistrationError.Type;

export const ValidationExceptionErrorCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ValidationExceptionErrorCode" }),
);

export type ValidationExceptionErrorCode =
  typeof ValidationExceptionErrorCode.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_5),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const TaxRegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaxRegistrationStatus" }),
);

export type TaxRegistrationStatus = typeof TaxRegistrationStatus.Type;

export const BatchPutTaxRegistrationError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
      message: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      code: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "BatchPutTaxRegistrationError" }),
);

export type BatchPutTaxRegistrationError =
  typeof BatchPutTaxRegistrationError.Type;

export const HeritageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HeritageStatus" }),
);

export type HeritageStatus = typeof HeritageStatus.Type;

export const DestinationS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_7,
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "DestinationS3Location" }),
);

export type DestinationS3Location = typeof DestinationS3Location.Type;

export const TaxDocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxDocumentAccessToken: Schema_String.check(schemaPattern_2),
    taxDocumentName: Schema_String.check(schemaPattern_2),
  }).annotate({ identifier: "TaxDocumentMetadata" }),
);

export type TaxDocumentMetadata = typeof TaxDocumentMetadata.Type;

export const Authority = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    country: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(2),
      schemaPattern_9,
    ),
    state: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Authority" }),
);

export type Authority = typeof Authority.Type;

export const ExemptionCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_10,
    ),
    documentFile: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4194304),
    ),
  }).annotate({ identifier: "ExemptionCertificate" }),
);

export type ExemptionCertificate = typeof ExemptionCertificate.Type;

export const TaxRegistrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaxRegistrationType" }),
);

export type TaxRegistrationType = typeof TaxRegistrationType.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addressLine1: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "Unknown" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(180),
          schemaPattern_5,
        ),
      ),
    ),
    addressLine2: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_5,
        ),
      ),
    ),
    addressLine3: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_5,
        ),
      ),
    ),
    districtOrCounty: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    city: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "Unknown" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    stateOrRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    postalCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_5,
    ),
    countryCode: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(2),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const Sector = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Sector" }),
);

export type Sector = typeof Sector.Type;

export const SupplementalTaxRegistrationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SupplementalTaxRegistrationType" }),
);

export type SupplementalTaxRegistrationType =
  typeof SupplementalTaxRegistrationType.Type;

export const TaxInheritanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parentEntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    inheritanceObtainedReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "TaxInheritanceDetails" }),
);

export type TaxInheritanceDetails = typeof TaxInheritanceDetails.Type;

export const EstoniaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryCommercialCode: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(8),
      schemaPattern,
    ),
  }).annotate({ identifier: "EstoniaAdditionalInfo" }),
);

export type EstoniaAdditionalInfo = typeof EstoniaAdditionalInfo.Type;

export const CanadaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provincialSalesTaxId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(7),
          Schema_isMaxCodePoints(16),
          schemaPattern_14,
        ),
      ),
    ),
    canadaQuebecSalesTaxNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    canadaRetailSalesTaxNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    isResellerAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "CanadaAdditionalInfo" }),
);

export type CanadaAdditionalInfo = typeof CanadaAdditionalInfo.Type;

export const SouthKoreaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    businessRepresentativeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_17,
    ),
    lineOfBusiness: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
    itemOfBusiness: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_17,
    ),
  }).annotate({ identifier: "SouthKoreaAdditionalInfo" }),
);

export type SouthKoreaAdditionalInfo = typeof SouthKoreaAdditionalInfo.Type;

export const VietnamAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enterpriseIdentificationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    electronicTransactionCodeNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    paymentVoucherNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    paymentVoucherNumberDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }).annotate({ identifier: "VietnamAdditionalInfo" }),
);

export type VietnamAdditionalInfo = typeof VietnamAdditionalInfo.Type;

export const EgyptAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uniqueIdentificationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    uniqueIdentificationNumberExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }).annotate({ identifier: "EgyptAdditionalInfo" }),
);

export type EgyptAdditionalInfo = typeof EgyptAdditionalInfo.Type;

export const GreeceAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractingAuthorityCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
  }).annotate({ identifier: "GreeceAdditionalInfo" }),
);

export type GreeceAdditionalInfo = typeof GreeceAdditionalInfo.Type;

export const PhilippinesAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isVatRegistered: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PhilippinesAdditionalInfo" }),
);

export type PhilippinesAdditionalInfo = typeof PhilippinesAdditionalInfo.Type;

export const BelgiumAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    peppolId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    isMercuriusBoxEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "BelgiumAdditionalInfo" }),
);

export type BelgiumAdditionalInfo = typeof BelgiumAdditionalInfo.Type;

export const FranceAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sirenNumber: Schema_String.check(schemaPattern_31),
    eInvoiceRoutingCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "FranceAdditionalInfo" }),
);

export type FranceAdditionalInfo = typeof FranceAdditionalInfo.Type;

export const MonacoAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    businessNumber: Schema_String.check(schemaPattern_32),
  }).annotate({ identifier: "MonacoAdditionalInfo" }),
);

export type MonacoAdditionalInfo = typeof MonacoAdditionalInfo.Type;

export const GermanyAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    economicIdentificationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
    steuernummer: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
  }).annotate({ identifier: "GermanyAdditionalInfo" }),
);

export type GermanyAdditionalInfo = typeof GermanyAdditionalInfo.Type;

export const MexicoAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxRegime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_35)),
    ),
    taxRegimeFullName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(150)),
      ),
    ),
    cfdiUsageCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
    ),
  }).annotate({ identifier: "MexicoAdditionalInfo" }),
);

export type MexicoAdditionalInfo = typeof MexicoAdditionalInfo.Type;

export const BrazilAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ccmCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern),
      ),
    ),
    legalNatureCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern),
      ),
    ),
  }).annotate({ identifier: "BrazilAdditionalInfo" }),
);

export type BrazilAdditionalInfo = typeof BrazilAdditionalInfo.Type;

export const IndiaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pan: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_37)),
    ),
  }).annotate({ identifier: "IndiaAdditionalInfo" }),
);

export type IndiaAdditionalInfo = typeof IndiaAdditionalInfo.Type;

export const Jurisdiction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stateOrRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    countryCode: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(2),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Jurisdiction" }),
);

export type Jurisdiction = typeof Jurisdiction.Type;

export const AddressRoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AddressRoleType" }),
);

export type AddressRoleType = typeof AddressRoleType.Type;

export const EntityExemptionAccountStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EntityExemptionAccountStatus" }),
);

export type EntityExemptionAccountStatus =
  typeof EntityExemptionAccountStatus.Type;

export const MalaysiaServiceTaxCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MalaysiaServiceTaxCode" }),
);

export type MalaysiaServiceTaxCode = typeof MalaysiaServiceTaxCode.Type;

export const IsraelDealerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsraelDealerType" }),
);

export type IsraelDealerType = typeof IsraelDealerType.Type;

export const IsraelCustomerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsraelCustomerType" }),
);

export type IsraelCustomerType = typeof IsraelCustomerType.Type;

export const RegistrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistrationType" }),
);

export type RegistrationType = typeof RegistrationType.Type;

export const PersonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonType" }),
);

export type PersonType = typeof PersonType.Type;

export const Industries = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Industries" }),
);

export type Industries = typeof Industries.Type;

export const CustomerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomerType" }),
);

export type CustomerType = typeof CustomerType.Type;

export const TaxRegistrationNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaxRegistrationNumberType" }),
);

export type TaxRegistrationNumberType = typeof TaxRegistrationNumberType.Type;

export const UkraineTrnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UkraineTrnType" }),
);

export type UkraineTrnType = typeof UkraineTrnType.Type;

export const PolandTaxRegistrationNumberType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PolandTaxRegistrationNumberType" }),
);

export type PolandTaxRegistrationNumberType =
  typeof PolandTaxRegistrationNumberType.Type;

export const SaudiArabiaTaxRegistrationNumberType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SaudiArabiaTaxRegistrationNumberType",
    }),
  );

export type SaudiArabiaTaxRegistrationNumberType =
  typeof SaudiArabiaTaxRegistrationNumberType.Type;

export const IndonesiaTaxRegistrationNumberType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "IndonesiaTaxRegistrationNumberType",
    }),
  );

export type IndonesiaTaxRegistrationNumberType =
  typeof IndonesiaTaxRegistrationNumberType.Type;

export const UzbekistanTaxRegistrationNumberType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UzbekistanTaxRegistrationNumberType",
    }),
  );

export type UzbekistanTaxRegistrationNumberType =
  typeof UzbekistanTaxRegistrationNumberType.Type;

export const ChileDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChileDocumentType" }),
);

export type ChileDocumentType = typeof ChileDocumentType.Type;

export const SourceS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_7,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "SourceS3Location" }),
);

export type SourceS3Location = typeof SourceS3Location.Type;

export const TaxRegistrationDocFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileName: Schema_String.check(schemaPattern_2),
    fileContent: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5242880),
    ),
  }).annotate({ identifier: "TaxRegistrationDocFile" }),
);

export type TaxRegistrationDocFile = typeof TaxRegistrationDocFile.Type;

export const BatchDeleteTaxRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_Array(BatchDeleteTaxRegistrationError),
    }),
  );

export type BatchDeleteTaxRegistrationResponseContent =
  typeof BatchDeleteTaxRegistrationResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    errorCode: ValidationExceptionErrorCode,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const PutSupplementalTaxRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authorityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      status: TaxRegistrationStatus,
    }),
  );

export type PutSupplementalTaxRegistrationResponseContent =
  typeof PutSupplementalTaxRegistrationResponseContent.Type;

export const PutTaxRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(TaxRegistrationStatus)),
    }),
  );

export type PutTaxRegistrationResponseContent =
  typeof PutTaxRegistrationResponseContent.Type;

export const BatchPutTaxRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(TaxRegistrationStatus)),
      errors: Schema_Array(BatchPutTaxRegistrationError),
    }),
  );

export type BatchPutTaxRegistrationResponseContent =
  typeof BatchPutTaxRegistrationResponseContent.Type;

export const GetTaxInheritanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      heritageStatus: Schema_optionalKey(
        optionalRestJsonMember(HeritageStatus),
      ),
    }),
  );

export type GetTaxInheritanceResponseContent =
  typeof GetTaxInheritanceResponseContent.Type;

export const PutTaxInheritanceRequest = GetTaxInheritanceResponseContent;

export type PutTaxInheritanceRequest = typeof PutTaxInheritanceRequest.Type;

export const GetTaxRegistrationDocumentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationS3Location: Schema_optionalKey(
        optionalRestJsonMember(DestinationS3Location),
      ),
      taxDocumentMetadata: TaxDocumentMetadata,
    }),
  );

export type GetTaxRegistrationDocumentRequest =
  typeof GetTaxRegistrationDocumentRequest.Type;

export const TaxExemptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
    applicableJurisdictions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Authority)),
    ),
  }).annotate({ identifier: "TaxExemptionType" }),
);

export type TaxExemptionType = typeof TaxExemptionType.Type;

export const PutTaxExemptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(550)),
    authority: Authority,
    exemptionType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    exemptionCertificate: ExemptionCertificate,
  }),
);

export type PutTaxExemptionRequest = typeof PutTaxExemptionRequest.Type;

export const SupplementalTaxRegistration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_5,
      ),
      registrationType: SupplementalTaxRegistrationType,
      legalName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_5,
      ),
      address: Address,
      authorityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      status: TaxRegistrationStatus,
    }).annotate({
      identifier: "SupplementalTaxRegistration",
      format: "password",
    }),
);

export type SupplementalTaxRegistration =
  typeof SupplementalTaxRegistration.Type;

export const SupplementalTaxRegistrationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_5,
      ),
      registrationType: SupplementalTaxRegistrationType,
      legalName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_5,
      ),
      address: Address,
    }).annotate({
      identifier: "SupplementalTaxRegistrationEntry",
      format: "password",
    }),
  );

export type SupplementalTaxRegistrationEntry =
  typeof SupplementalTaxRegistrationEntry.Type;

export const AddressRoleMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Jurisdiction).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AddressRoleMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AddressRoleMap = typeof AddressRoleMap.Type;

export const MalaysiaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceTaxCodes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MalaysiaServiceTaxCode)
          .annotate({ default: [] })
          .check(
            Schema_isMaxLength(4),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
      ),
    ),
    taxInformationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    businessRegistrationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
  }).annotate({ identifier: "MalaysiaAdditionalInfo" }),
);

export type MalaysiaAdditionalInfo = typeof MalaysiaAdditionalInfo.Type;

export const IsraelAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dealerType: IsraelDealerType,
    customerType: IsraelCustomerType,
  }).annotate({ identifier: "IsraelAdditionalInfo" }),
);

export type IsraelAdditionalInfo = typeof IsraelAdditionalInfo.Type;

export const SpainAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registrationType: RegistrationType,
  }).annotate({ identifier: "SpainAdditionalInfo" }),
);

export type SpainAdditionalInfo = typeof SpainAdditionalInfo.Type;

export const KenyaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    personType: PersonType,
  }).annotate({ identifier: "KenyaAdditionalInfo" }),
);

export type KenyaAdditionalInfo = typeof KenyaAdditionalInfo.Type;

export const GeorgiaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    personType: PersonType,
  }).annotate({ identifier: "GeorgiaAdditionalInfo" }),
);

export type GeorgiaAdditionalInfo = typeof GeorgiaAdditionalInfo.Type;

export const TurkeyAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxOffice: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    kepEmailId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    secondaryTaxId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    industries: Schema_optionalKey(optionalRestJsonMember(Industries)),
  }).annotate({ identifier: "TurkeyAdditionalInfo" }),
);

export type TurkeyAdditionalInfo = typeof TurkeyAdditionalInfo.Type;

export const ItalyAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sdiAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    cigNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    cupNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
    ),
    taxCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    customerType: Schema_optionalKey(optionalRestJsonMember(CustomerType)),
  }).annotate({ identifier: "ItalyAdditionalInfo" }),
);

export type ItalyAdditionalInfo = typeof ItalyAdditionalInfo.Type;

export const RomaniaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxRegistrationNumberType: TaxRegistrationNumberType,
  }).annotate({ identifier: "RomaniaAdditionalInfo" }),
);

export type RomaniaAdditionalInfo = typeof RomaniaAdditionalInfo.Type;

export const UkraineAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ukraineTrnType: UkraineTrnType,
  }).annotate({ identifier: "UkraineAdditionalInfo" }),
);

export type UkraineAdditionalInfo = typeof UkraineAdditionalInfo.Type;

export const PolandAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    individualRegistrationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    isGroupVatEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    taxRegistrationNumberType: Schema_optionalKey(
      optionalRestJsonMember(PolandTaxRegistrationNumberType),
    ),
  }).annotate({ identifier: "PolandAdditionalInfo" }),
);

export type PolandAdditionalInfo = typeof PolandAdditionalInfo.Type;

export const SaudiArabiaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxRegistrationNumberType: Schema_optionalKey(
      optionalRestJsonMember(SaudiArabiaTaxRegistrationNumberType),
    ),
  }).annotate({ identifier: "SaudiArabiaAdditionalInfo" }),
);

export type SaudiArabiaAdditionalInfo = typeof SaudiArabiaAdditionalInfo.Type;

export const IndonesiaAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxRegistrationNumberType: Schema_optionalKey(
      optionalRestJsonMember(IndonesiaTaxRegistrationNumberType),
    ),
    ppnExceptionDesignationCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
    ),
    decisionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
    ),
  }).annotate({ identifier: "IndonesiaAdditionalInfo" }),
);

export type IndonesiaAdditionalInfo = typeof IndonesiaAdditionalInfo.Type;

export const UzbekistanAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxRegistrationNumberType: Schema_optionalKey(
      optionalRestJsonMember(UzbekistanTaxRegistrationNumberType),
    ),
    vatRegistrationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
    ),
  }).annotate({ identifier: "UzbekistanAdditionalInfo" }),
);

export type UzbekistanAdditionalInfo = typeof UzbekistanAdditionalInfo.Type;

export const ChileAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentType: Schema_optionalKey(optionalRestJsonMember(ChileDocumentType)),
    businessActivity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ChileAdditionalInfo" }),
);

export type ChileAdditionalInfo = typeof ChileAdditionalInfo.Type;

export const TaxRegistrationDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Location: Schema_optionalKey(optionalRestJsonMember(SourceS3Location)),
    file: Schema_optionalKey(optionalRestJsonMember(TaxRegistrationDocFile)),
  }).annotate({ identifier: "TaxRegistrationDocument" }),
);

export type TaxRegistrationDocument = typeof TaxRegistrationDocument.Type;

export const GetTaxExemptionTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taxExemptionTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaxExemptionType)),
      ),
    }),
  );

export type GetTaxExemptionTypesResponseContent =
  typeof GetTaxExemptionTypesResponseContent.Type;

export const TaxExemption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authority: Authority,
    taxExemptionType: TaxExemptionType,
    effectiveDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    systemEffectiveDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(EntityExemptionAccountStatus),
    ),
  }).annotate({ identifier: "TaxExemption" }),
);

export type TaxExemption = typeof TaxExemption.Type;

export const ListSupplementalTaxRegistrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taxRegistrations: Schema_Array(SupplementalTaxRegistration),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListSupplementalTaxRegistrationsResponseContent =
  typeof ListSupplementalTaxRegistrationsResponseContent.Type;

export const PutSupplementalTaxRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taxRegistrationEntry: SupplementalTaxRegistrationEntry,
    }),
  );

export type PutSupplementalTaxRegistrationRequest =
  typeof PutSupplementalTaxRegistrationRequest.Type;

export const AccountMetaData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    seller: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    address: Schema_optionalKey(optionalRestJsonMember(Address)),
    addressType: Schema_optionalKey(optionalRestJsonMember(AddressRoleType)),
    addressRoleMap: Schema_optionalKey(optionalRestJsonMember(AddressRoleMap)),
  }).annotate({ identifier: "AccountMetaData", format: "password" }),
);

export type AccountMetaData = typeof AccountMetaData.Type;

export const AdditionalInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    malaysiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(MalaysiaAdditionalInfo),
    ),
    israelAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(IsraelAdditionalInfo),
    ),
    estoniaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(EstoniaAdditionalInfo),
    ),
    canadaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(CanadaAdditionalInfo),
    ),
    spainAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(SpainAdditionalInfo),
    ),
    kenyaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(KenyaAdditionalInfo),
    ),
    southKoreaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(SouthKoreaAdditionalInfo),
    ),
    turkeyAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(TurkeyAdditionalInfo),
    ),
    georgiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(GeorgiaAdditionalInfo),
    ),
    italyAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ItalyAdditionalInfo),
    ),
    romaniaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(RomaniaAdditionalInfo),
    ),
    ukraineAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(UkraineAdditionalInfo),
    ),
    polandAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(PolandAdditionalInfo),
    ),
    saudiArabiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(SaudiArabiaAdditionalInfo),
    ),
    indonesiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(IndonesiaAdditionalInfo),
    ),
    vietnamAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(VietnamAdditionalInfo),
    ),
    egyptAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(EgyptAdditionalInfo),
    ),
    greeceAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(GreeceAdditionalInfo),
    ),
    uzbekistanAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(UzbekistanAdditionalInfo),
    ),
    philippinesAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(PhilippinesAdditionalInfo),
    ),
    belgiumAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(BelgiumAdditionalInfo),
    ),
    chileAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ChileAdditionalInfo),
    ),
    franceAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(FranceAdditionalInfo),
    ),
    monacoAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(MonacoAdditionalInfo),
    ),
    germanyAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(GermanyAdditionalInfo),
    ),
    mexicoAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(MexicoAdditionalInfo),
    ),
  }).annotate({ identifier: "AdditionalInfoRequest" }),
);

export type AdditionalInfoRequest = typeof AdditionalInfoRequest.Type;

export const AdditionalInfoResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    malaysiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(MalaysiaAdditionalInfo),
    ),
    israelAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(IsraelAdditionalInfo),
    ),
    estoniaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(EstoniaAdditionalInfo),
    ),
    canadaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(CanadaAdditionalInfo),
    ),
    brazilAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(BrazilAdditionalInfo),
    ),
    spainAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(SpainAdditionalInfo),
    ),
    kenyaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(KenyaAdditionalInfo),
    ),
    southKoreaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(SouthKoreaAdditionalInfo),
    ),
    turkeyAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(TurkeyAdditionalInfo),
    ),
    georgiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(GeorgiaAdditionalInfo),
    ),
    italyAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ItalyAdditionalInfo),
    ),
    romaniaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(RomaniaAdditionalInfo),
    ),
    ukraineAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(UkraineAdditionalInfo),
    ),
    polandAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(PolandAdditionalInfo),
    ),
    saudiArabiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(SaudiArabiaAdditionalInfo),
    ),
    indiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(IndiaAdditionalInfo),
    ),
    indonesiaAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(IndonesiaAdditionalInfo),
    ),
    vietnamAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(VietnamAdditionalInfo),
    ),
    egyptAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(EgyptAdditionalInfo),
    ),
    greeceAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(GreeceAdditionalInfo),
    ),
    uzbekistanAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(UzbekistanAdditionalInfo),
    ),
    philippinesAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(PhilippinesAdditionalInfo),
    ),
    belgiumAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(BelgiumAdditionalInfo),
    ),
    chileAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ChileAdditionalInfo),
    ),
    franceAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(FranceAdditionalInfo),
    ),
    monacoAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(MonacoAdditionalInfo),
    ),
    germanyAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(GermanyAdditionalInfo),
    ),
    mexicoAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(MexicoAdditionalInfo),
    ),
  }).annotate({ identifier: "AdditionalInfoResponse" }),
);

export type AdditionalInfoResponse = typeof AdditionalInfoResponse.Type;

export const VerificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dateOfBirth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_11,
        ),
      ),
    ),
    taxRegistrationDocuments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaxRegistrationDocument).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VerificationDetails" }),
);

export type VerificationDetails = typeof VerificationDetails.Type;

export const TaxExemptionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxExemptions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TaxExemption)),
    ),
    heritageObtainedDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    heritageObtainedParentEntity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
    heritageObtainedReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "TaxExemptionDetails" }),
);

export type TaxExemptionDetails = typeof TaxExemptionDetails.Type;

export const TaxRegistration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registrationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_5,
    ),
    registrationType: TaxRegistrationType,
    legalName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_5,
    ),
    status: TaxRegistrationStatus,
    sector: Schema_optionalKey(optionalRestJsonMember(Sector)),
    taxDocumentMetadatas: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaxDocumentMetadata).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    certifiedEmailId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    additionalTaxInformation: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInfoResponse),
    ),
    legalAddress: Address,
  }).annotate({ identifier: "TaxRegistration", format: "password" }),
);

export type TaxRegistration = typeof TaxRegistration.Type;

export const TaxRegistrationWithJurisdiction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registrationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_5,
      ),
      registrationType: TaxRegistrationType,
      legalName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_5,
      ),
      status: TaxRegistrationStatus,
      sector: Schema_optionalKey(optionalRestJsonMember(Sector)),
      taxDocumentMetadatas: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TaxDocumentMetadata).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      certifiedEmailId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      additionalTaxInformation: Schema_optionalKey(
        optionalRestJsonMember(AdditionalInfoResponse),
      ),
      jurisdiction: Jurisdiction,
    }).annotate({
      identifier: "TaxRegistrationWithJurisdiction",
      format: "password",
    }),
);

export type TaxRegistrationWithJurisdiction =
  typeof TaxRegistrationWithJurisdiction.Type;

export const TaxRegistrationEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registrationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_5,
    ),
    registrationType: TaxRegistrationType,
    legalName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_5,
        ),
      ),
    ),
    legalAddress: Schema_optionalKey(optionalRestJsonMember(Address)),
    sector: Schema_optionalKey(optionalRestJsonMember(Sector)),
    additionalTaxInformation: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInfoRequest),
    ),
    verificationDetails: Schema_optionalKey(
      optionalRestJsonMember(VerificationDetails),
    ),
    certifiedEmailId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "TaxRegistrationEntry", format: "password" }),
);

export type TaxRegistrationEntry = typeof TaxRegistrationEntry.Type;

export const TaxExemptionDetailsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TaxExemptionDetails).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern,
      ),
    ).annotate({
      identifier: "TaxExemptionDetailsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TaxExemptionDetailsMap = typeof TaxExemptionDetailsMap.Type;

export const GetTaxRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taxRegistration: Schema_optionalKey(
        optionalRestJsonMember(TaxRegistration),
      ),
    }),
  );

export type GetTaxRegistrationResponseContent =
  typeof GetTaxRegistrationResponseContent.Type;

export const AccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    taxRegistration: Schema_optionalKey(
      optionalRestJsonMember(TaxRegistrationWithJurisdiction),
    ),
    taxInheritanceDetails: Schema_optionalKey(
      optionalRestJsonMember(TaxInheritanceDetails),
    ),
    accountMetaData: Schema_optionalKey(
      optionalRestJsonMember(AccountMetaData),
    ),
  }).annotate({ identifier: "AccountDetails", format: "password" }),
);

export type AccountDetails = typeof AccountDetails.Type;

export const BatchPutTaxRegistrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(550)),
      taxRegistrationEntry: TaxRegistrationEntry,
    }),
);

export type BatchPutTaxRegistrationRequest =
  typeof BatchPutTaxRegistrationRequest.Type;

export const PutTaxRegistrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
      ),
    ),
    taxRegistrationEntry: TaxRegistrationEntry,
  }),
);

export type PutTaxRegistrationRequest = typeof PutTaxRegistrationRequest.Type;

export const BatchGetTaxExemptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taxExemptionDetailsMap: Schema_optionalKey(
        optionalRestJsonMember(TaxExemptionDetailsMap),
      ),
      failedAccounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern,
            ),
          ),
        ),
      ),
    }),
  );

export type BatchGetTaxExemptionsResponseContent =
  typeof BatchGetTaxExemptionsResponseContent.Type;

export const ListTaxExemptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_4,
          ),
        ),
      ),
      taxExemptionDetailsMap: Schema_optionalKey(
        optionalRestJsonMember(TaxExemptionDetailsMap),
      ),
    }),
  );

export type ListTaxExemptionsResponseContent =
  typeof ListTaxExemptionsResponseContent.Type;

export const ListTaxRegistrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountDetails: Schema_Array(AccountDetails),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListTaxRegistrationsResponseContent =
  typeof ListTaxRegistrationsResponseContent.Type;
