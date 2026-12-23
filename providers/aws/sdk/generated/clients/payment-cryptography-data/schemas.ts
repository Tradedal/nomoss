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
  Json,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:payment-cryptography:[a-z]{2}-[a-z]{1,16}-[0-9]+:[0-9]{12}:(key\\/[0-9a-zA-Z]{16,64}|alias\\/[a-zA-Z0-9/_-]+)$|^alias\\/[a-zA-Z0-9/_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:[0-9a-fA-F][0-9a-fA-F])+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:payment-cryptography:[a-z]{2}-[a-z]{1,16}-[0-9]+:[0-9]{12}:key\\/[0-9a-zA-Z]{16,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]{32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[0-9a-fA-F]{16}|[0-9a-fA-F]{32}|[0-9a-fA-F]{48})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[0-9a-fA-F]{16}|[0-9a-fA-F]{20}|[0-9a-fA-F]{24})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?:[0-9a-fA-F]{16}|[0-9a-fA-F]{32})$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-F]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\[;\\]<>]+$", "u")),
);

export const DecryptDataResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(150),
      schemaPattern_3,
    ),
    KeyCheckValue: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
    PlainText: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(4224),
      schemaPattern_2,
    ),
  }),
);

export type DecryptDataResponseContent = typeof DecryptDataResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const EncryptDataResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(150),
      schemaPattern_3,
    ),
    KeyCheckValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(16),
          schemaPattern_4,
        ),
      ),
    ),
    CipherText: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(4224),
      schemaPattern_2,
    ),
    RandomValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type EncryptDataResponseContent = typeof EncryptDataResponseContent.Type;

export const GenerateAs2805KekValidationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      RandomKeySend: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(16),
        isMaxCodePoints(48),
        schemaPattern_6,
      ),
      RandomKeyReceive: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(16),
        isMaxCodePoints(48),
        schemaPattern_6,
      ),
    }),
  );

export type GenerateAs2805KekValidationResponseContent =
  typeof GenerateAs2805KekValidationResponseContent.Type;

export const GenerateAuthRequestCryptogramResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      AuthRequestCryptogram: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(16), isMaxCodePoints(16), schemaPattern_4),
    }),
  );

export type GenerateAuthRequestCryptogramResponseContent =
  typeof GenerateAuthRequestCryptogramResponseContent.Type;

export const GenerateCardValidationDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      ValidationData: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(5),
        schemaPattern_7,
      ),
    }),
  );

export type GenerateCardValidationDataResponseContent =
  typeof GenerateCardValidationDataResponseContent.Type;

export const GenerateMacResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(150),
      schemaPattern_3,
    ),
    KeyCheckValue: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
    Mac: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    RandomValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type GenerateMacResponseContent = typeof GenerateMacResponseContent.Type;

export const ReEncryptDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      CipherText: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(2),
        isMaxCodePoints(4224),
        schemaPattern_2,
      ),
    }),
);

export type ReEncryptDataResponseContent =
  typeof ReEncryptDataResponseContent.Type;

export const TranslatePinDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PinBlock: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(16),
        isMaxCodePoints(32),
        schemaPattern_4,
      ),
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      RandomValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type TranslatePinDataResponseContent =
  typeof TranslatePinDataResponseContent.Type;

export const VerifyAuthRequestCryptogramResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      AuthResponseValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(16),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type VerifyAuthRequestCryptogramResponseContent =
  typeof VerifyAuthRequestCryptogramResponseContent.Type;

export const VerifyCardValidationDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      KeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
    }),
  );

export type VerifyCardValidationDataResponseContent =
  typeof VerifyCardValidationDataResponseContent.Type;

export const VerifyMacResponseContent = VerifyCardValidationDataResponseContent;

export type VerifyMacResponseContent = typeof VerifyMacResponseContent.Type;

export const VerifyPinDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VerificationKeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      VerificationKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      EncryptionKeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      EncryptionKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
    }),
);

export type VerifyPinDataResponseContent =
  typeof VerifyPinDataResponseContent.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RandomKeySendVariantMask = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RandomKeySendVariantMask" }),
);

export type RandomKeySendVariantMask = typeof RandomKeySendVariantMask.Type;

export const MajorKeyDerivationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MajorKeyDerivationMode" }),
);

export type MajorKeyDerivationMode = typeof MajorKeyDerivationMode.Type;

export const PinBlockFormatForEmvPinChange = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PinBlockFormatForEmvPinChange" }),
);

export type PinBlockFormatForEmvPinChange =
  typeof PinBlockFormatForEmvPinChange.Type;

export const VisaAmexDerivationOutputs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthorizationRequestKeyArn: Schema_String.check(
      isMinCodePoints(70),
      isMaxCodePoints(150),
      schemaPattern_3,
    ),
    AuthorizationRequestKeyCheckValue: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
    CurrentPinPekArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(70),
          isMaxCodePoints(150),
          schemaPattern_3,
        ),
      ),
    ),
    CurrentPinPekKeyCheckValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(16),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "VisaAmexDerivationOutputs" }),
);

export type VisaAmexDerivationOutputs = typeof VisaAmexDerivationOutputs.Type;

export const PinBlockFormatForPinData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PinBlockFormatForPinData" }),
);

export type PinBlockFormatForPinData = typeof PinBlockFormatForPinData.Type;

export const PinData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PinOffset: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(4),
          isMaxCodePoints(12),
          schemaPattern_7,
        ),
      }).annotate({ title: "PinOffset" }),
      Struct({
        VerificationValue: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(4),
          isMaxCodePoints(12),
          schemaPattern_7,
        ),
      }).annotate({ title: "VerificationValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PinData" }),
);

export type PinData = typeof PinData.Type;

export const KeyCheckValueAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeyCheckValueAlgorithm" }),
);

export type KeyCheckValueAlgorithm = typeof KeyCheckValueAlgorithm.Type;

export const As2805PekDerivationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SystemTraceAuditNumber: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(6),
        schemaPattern_7,
      ),
      TransactionAmount: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_7,
      ),
    }).annotate({ identifier: "As2805PekDerivationAttributes" }),
);

export type As2805PekDerivationAttributes =
  typeof As2805PekDerivationAttributes.Type;

export const IncomingZkaPekDerivationAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RandomValue: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_5,
      ),
    }).annotate({ identifier: "IncomingZkaPekDerivationAttributes" }),
  );

export type IncomingZkaPekDerivationAttributes =
  typeof IncomingZkaPekDerivationAttributes.Type;

export const OutgoingZkaPekDerivationAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RandomValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(32),
            isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
    }).annotate({ identifier: "OutgoingZkaPekDerivationAttributes" }),
  );

export type OutgoingZkaPekDerivationAttributes =
  typeof OutgoingZkaPekDerivationAttributes.Type;

export const VerificationFailedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationFailedReason" }),
);

export type VerificationFailedReason = typeof VerificationFailedReason.Type;

export const KekValidationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RandomKeySend: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(48),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "KekValidationResponse" }),
);

export type KekValidationResponse = typeof KekValidationResponse.Type;

export const SessionKeyEmvCommon = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "SessionKeyEmvCommon" }),
);

export type SessionKeyEmvCommon = typeof SessionKeyEmvCommon.Type;

export const SessionKeyMastercard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
    UnpredictableNumber: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(8),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "SessionKeyMastercard" }),
);

export type SessionKeyMastercard = typeof SessionKeyMastercard.Type;

export const SessionKeyEmv2000 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "SessionKeyEmv2000" }),
);

export type SessionKeyEmv2000 = typeof SessionKeyEmv2000.Type;

export const SessionKeyAmex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "SessionKeyAmex" }),
);

export type SessionKeyAmex = typeof SessionKeyAmex.Type;

export const SessionKeyVisa = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "SessionKeyVisa" }),
);

export type SessionKeyVisa = typeof SessionKeyVisa.Type;

export const SessionKeyUnionPay = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "SessionKeyUnionPay" }),
);

export type SessionKeyUnionPay = typeof SessionKeyUnionPay.Type;

export const AmexCardSecurityCodeVersion1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CardExpiryDate: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(4),
        isMaxCodePoints(4),
        schemaPattern_7,
      ),
    }).annotate({ identifier: "AmexCardSecurityCodeVersion1" }),
);

export type AmexCardSecurityCodeVersion1 =
  typeof AmexCardSecurityCodeVersion1.Type;

export const AmexCardSecurityCodeVersion2 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CardExpiryDate: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(4),
        isMaxCodePoints(4),
        schemaPattern_7,
      ),
      ServiceCode: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(3),
        schemaPattern_7,
      ),
    }).annotate({ identifier: "AmexCardSecurityCodeVersion2" }),
);

export type AmexCardSecurityCodeVersion2 =
  typeof AmexCardSecurityCodeVersion2.Type;

export const CardVerificationValue1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CardExpiryDate: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_7,
    ),
    ServiceCode: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "CardVerificationValue1" }),
);

export type CardVerificationValue1 = typeof CardVerificationValue1.Type;

export const CardVerificationValue2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CardExpiryDate: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "CardVerificationValue2" }),
);

export type CardVerificationValue2 = typeof CardVerificationValue2.Type;

export const CardHolderVerificationValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UnpredictableNumber: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(8),
        schemaPattern_4,
      ),
      PanSequenceNumber: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2),
        schemaPattern_7,
      ),
      ApplicationTransactionCounter: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(4),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "CardHolderVerificationValue" }),
);

export type CardHolderVerificationValue =
  typeof CardHolderVerificationValue.Type;

export const DynamicCardVerificationCode = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UnpredictableNumber: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(8),
        schemaPattern_4,
      ),
      PanSequenceNumber: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2),
        schemaPattern_7,
      ),
      ApplicationTransactionCounter: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(4),
        schemaPattern_4,
      ),
      TrackData: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(2),
        isMaxCodePoints(160),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "DynamicCardVerificationCode" }),
);

export type DynamicCardVerificationCode =
  typeof DynamicCardVerificationCode.Type;

export const DynamicCardVerificationValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PanSequenceNumber: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(2),
        schemaPattern_7,
      ),
      CardExpiryDate: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(4),
        isMaxCodePoints(4),
        schemaPattern_7,
      ),
      ServiceCode: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(3),
        schemaPattern_7,
      ),
      ApplicationTransactionCounter: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(4),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "DynamicCardVerificationValue" }),
);

export type DynamicCardVerificationValue =
  typeof DynamicCardVerificationValue.Type;

export const MacAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MacAlgorithm" }),
);

export type MacAlgorithm = typeof MacAlgorithm.Type;

export const VisaPin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PinVerificationKeyIndex: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(6).annotate({
        expected: "a value less than or equal to 6",
      }),
    ),
  }).annotate({ identifier: "VisaPin" }),
);

export type VisaPin = typeof VisaPin.Type;

export const VisaPinVerificationValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(32),
      schemaPattern_4,
    ),
    PinVerificationKeyIndex: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(6).annotate({
        expected: "a value less than or equal to 6",
      }),
    ),
  }).annotate({ identifier: "VisaPinVerificationValue" }),
);

export type VisaPinVerificationValue = typeof VisaPinVerificationValue.Type;

export const Ibm3624PinOffset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(32),
      schemaPattern_4,
    ),
    DecimalizationTable: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinValidationDataPadCharacter: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1),
      schemaPattern_11,
    ),
    PinValidationData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Ibm3624PinOffset" }),
);

export type Ibm3624PinOffset = typeof Ibm3624PinOffset.Type;

export const Ibm3624NaturalPin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DecimalizationTable: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinValidationDataPadCharacter: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1),
      schemaPattern_11,
    ),
    PinValidationData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Ibm3624NaturalPin" }),
);

export type Ibm3624NaturalPin = typeof Ibm3624NaturalPin.Type;

export const Ibm3624RandomPin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DecimalizationTable: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinValidationDataPadCharacter: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1),
      schemaPattern_11,
    ),
    PinValidationData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Ibm3624RandomPin" }),
);

export type Ibm3624RandomPin = typeof Ibm3624RandomPin.Type;

export const Ibm3624PinFromOffset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DecimalizationTable: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinValidationDataPadCharacter: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1),
      schemaPattern_11,
    ),
    PinValidationData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinOffset: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Ibm3624PinFromOffset" }),
);

export type Ibm3624PinFromOffset = typeof Ibm3624PinFromOffset.Type;

export const OutgoingTr31KeyBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappingKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
  }).annotate({ identifier: "OutgoingTr31KeyBlock" }),
);

export type OutgoingTr31KeyBlock = typeof OutgoingTr31KeyBlock.Type;

export const WrappedKeyMaterialFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WrappedKeyMaterialFormat" }),
);

export type WrappedKeyMaterialFormat = typeof WrappedKeyMaterialFormat.Type;

export const TranslationPinDataIsoFormat034 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrimaryAccountNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(19), schemaPattern_7),
    }).annotate({ identifier: "TranslationPinDataIsoFormat034" }),
);

export type TranslationPinDataIsoFormat034 =
  typeof TranslationPinDataIsoFormat034.Type;

export const TranslationPinDataIsoFormat1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "TranslationPinDataIsoFormat1" }),
);

export type TranslationPinDataIsoFormat1 =
  typeof TranslationPinDataIsoFormat1.Type;

export const TranslationPinDataAs2805Format0 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrimaryAccountNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(19), schemaPattern_7),
    }).annotate({ identifier: "TranslationPinDataAs2805Format0" }),
);

export type TranslationPinDataAs2805Format0 =
  typeof TranslationPinDataAs2805Format0.Type;

export const DukptDerivationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DukptDerivationType" }),
);

export type DukptDerivationType = typeof DukptDerivationType.Type;

export const DukptKeyVariant = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DukptKeyVariant" }),
);

export type DukptKeyVariant = typeof DukptKeyVariant.Type;

export const CryptogramVerificationArpcMethod1 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthResponseCode: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(4),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "CryptogramVerificationArpcMethod1" }),
  );

export type CryptogramVerificationArpcMethod1 =
  typeof CryptogramVerificationArpcMethod1.Type;

export const CryptogramVerificationArpcMethod2 =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CardStatusUpdate: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(8),
        schemaPattern_4,
      ),
      ProprietaryAuthenticationData: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(16),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "CryptogramVerificationArpcMethod2" }),
  );

export type CryptogramVerificationArpcMethod2 =
  typeof CryptogramVerificationArpcMethod2.Type;

export const DiscoverDynamicCardVerificationCode =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CardExpiryDate: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(4),
        isMaxCodePoints(4),
        schemaPattern_7,
      ),
      UnpredictableNumber: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(8),
        schemaPattern_4,
      ),
      ApplicationTransactionCounter: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(4),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "DiscoverDynamicCardVerificationCode" }),
  );

export type DiscoverDynamicCardVerificationCode =
  typeof DiscoverDynamicCardVerificationCode.Type;

export const VisaPinVerification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PinVerificationKeyIndex: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(6).annotate({
        expected: "a value less than or equal to 6",
      }),
    ),
    VerificationValue: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "VisaPinVerification" }),
);

export type VisaPinVerification = typeof VisaPinVerification.Type;

export const Ibm3624PinVerification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DecimalizationTable: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinValidationDataPadCharacter: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1),
      schemaPattern_11,
    ),
    PinValidationData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
    PinOffset: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "Ibm3624PinVerification" }),
);

export type Ibm3624PinVerification = typeof Ibm3624PinVerification.Type;

export const EncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionMode" }),
);

export type EncryptionMode = typeof EncryptionMode.Type;

export const PaddingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaddingType" }),
);

export type PaddingType = typeof PaddingType.Type;

export const DukptEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DukptEncryptionMode" }),
);

export type DukptEncryptionMode = typeof DukptEncryptionMode.Type;

export const EmvMajorKeyDerivationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmvMajorKeyDerivationMode" }),
);

export type EmvMajorKeyDerivationMode = typeof EmvMajorKeyDerivationMode.Type;

export const EmvEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmvEncryptionMode" }),
);

export type EmvEncryptionMode = typeof EmvEncryptionMode.Type;

export const ZkaEncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZkaEncryptionMode" }),
);

export type ZkaEncryptionMode = typeof ZkaEncryptionMode.Type;

export const SymmetricKeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SymmetricKeyAlgorithm" }),
);

export type SymmetricKeyAlgorithm = typeof SymmetricKeyAlgorithm.Type;

export const RandomKeyMaxLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RandomKeyMaxLength" }),
);

export type RandomKeyMaxLength = typeof RandomKeyMaxLength.Type;

export const SessionKeyDerivationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionKeyDerivationMode" }),
);

export type SessionKeyDerivationMode = typeof SessionKeyDerivationMode.Type;

export const SessionKeyDerivationValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ApplicationCryptogram: Schema_String.annotate({
          format: "password",
        }).check(isMinCodePoints(16), isMaxCodePoints(16), schemaPattern_4),
      }).annotate({ title: "ApplicationCryptogram" }),
      Struct({
        ApplicationTransactionCounter: Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(4),
          schemaPattern_4,
        ),
      }).annotate({ title: "ApplicationTransactionCounter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SessionKeyDerivationValue" }),
);

export type SessionKeyDerivationValue = typeof SessionKeyDerivationValue.Type;

export const ZkaMacAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZkaMacAlgorithm" }),
);

export type ZkaMacAlgorithm = typeof ZkaMacAlgorithm.Type;

export const PinBlockPaddingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PinBlockPaddingType" }),
);

export type PinBlockPaddingType = typeof PinBlockPaddingType.Type;

export const PinBlockLengthPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PinBlockLengthPosition" }),
);

export type PinBlockLengthPosition = typeof PinBlockLengthPosition.Type;

export const CurrentPinAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrentPinPekIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    CurrentEncryptedPinBlock: Schema_String.annotate({
      format: "password",
    }).check(isMinCodePoints(16), isMaxCodePoints(16), schemaPattern_4),
  }).annotate({ identifier: "CurrentPinAttributes" }),
);

export type CurrentPinAttributes = typeof CurrentPinAttributes.Type;

export const KeyDerivationFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeyDerivationFunction" }),
);

export type KeyDerivationFunction = typeof KeyDerivationFunction.Type;

export const KeyDerivationHashAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeyDerivationHashAlgorithm" }),
);

export type KeyDerivationHashAlgorithm = typeof KeyDerivationHashAlgorithm.Type;

export const DiffieHellmanDerivationData = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          SharedInformation: Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        }).annotate({ title: "SharedInformation" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DiffieHellmanDerivationData" }),
);

export type DiffieHellmanDerivationData =
  typeof DiffieHellmanDerivationData.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const Emv2000Attributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: MajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "Emv2000Attributes" }),
);

export type Emv2000Attributes = typeof Emv2000Attributes.Type;

export const MasterCardAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: MajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationCryptogram: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "MasterCardAttributes" }),
);

export type MasterCardAttributes = typeof MasterCardAttributes.Type;

export const GenerateMacEmvPinChangeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NewPinPekArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      SecureMessagingIntegrityKeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      SecureMessagingConfidentialityKeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      Mac: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(8),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(16),
        isMaxCodePoints(32),
        schemaPattern_4,
      ),
      NewPinPekKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      SecureMessagingIntegrityKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      SecureMessagingConfidentialityKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      VisaAmexDerivationOutputs: optionalKey(
        optionalRestJsonMember(VisaAmexDerivationOutputs),
      ),
    }),
  );

export type GenerateMacEmvPinChangeResponseContent =
  typeof GenerateMacEmvPinChangeResponseContent.Type;

export const StoredPinBlockVerification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(32),
      schemaPattern_4,
    ),
    PinBlockFormat: PinBlockFormatForPinData,
  }).annotate({ identifier: "StoredPinBlockVerification" }),
);

export type StoredPinBlockVerification = typeof StoredPinBlockVerification.Type;

export const GeneratePinDataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GenerationKeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      GenerationKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      EncryptionKeyArn: Schema_String.check(
        isMinCodePoints(70),
        isMaxCodePoints(150),
        schemaPattern_3,
      ),
      EncryptionKeyCheckValue: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(16),
        schemaPattern_4,
      ),
      EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(16),
        isMaxCodePoints(32),
        schemaPattern_4,
      ),
      PinData: PinData,
    }),
);

export type GeneratePinDataResponseContent =
  typeof GeneratePinDataResponseContent.Type;

export const VerificationFailedException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Reason: VerificationFailedReason,
      Message: Schema_String,
    }),
);

export type VerificationFailedException =
  typeof VerificationFailedException.Type;

export const SessionKeyDerivation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        EmvCommon: SessionKeyEmvCommon,
      }).annotate({ title: "EmvCommon" }),
      Struct({
        Mastercard: SessionKeyMastercard,
      }).annotate({ title: "Mastercard" }),
      Struct({
        Emv2000: SessionKeyEmv2000,
      }).annotate({ title: "Emv2000" }),
      Struct({
        Amex: SessionKeyAmex,
      }).annotate({ title: "Amex" }),
      Struct({
        Visa: SessionKeyVisa,
      }).annotate({ title: "Visa" }),
      Struct({
        UnionPay: SessionKeyUnionPay,
      }).annotate({ title: "UnionPay" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SessionKeyDerivation" }),
);

export type SessionKeyDerivation = typeof SessionKeyDerivation.Type;

export const CardGenerationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AmexCardSecurityCodeVersion1: AmexCardSecurityCodeVersion1,
      }).annotate({ title: "AmexCardSecurityCodeVersion1" }),
      Struct({
        AmexCardSecurityCodeVersion2: AmexCardSecurityCodeVersion2,
      }).annotate({ title: "AmexCardSecurityCodeVersion2" }),
      Struct({
        CardVerificationValue1: CardVerificationValue1,
      }).annotate({ title: "CardVerificationValue1" }),
      Struct({
        CardVerificationValue2: CardVerificationValue2,
      }).annotate({ title: "CardVerificationValue2" }),
      Struct({
        CardHolderVerificationValue: CardHolderVerificationValue,
      }).annotate({ title: "CardHolderVerificationValue" }),
      Struct({
        DynamicCardVerificationCode: DynamicCardVerificationCode,
      }).annotate({ title: "DynamicCardVerificationCode" }),
      Struct({
        DynamicCardVerificationValue: DynamicCardVerificationValue,
      }).annotate({ title: "DynamicCardVerificationValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CardGenerationAttributes" }),
);

export type CardGenerationAttributes = typeof CardGenerationAttributes.Type;

export const PinGenerationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        VisaPin: VisaPin,
      }).annotate({ title: "VisaPin" }),
      Struct({
        VisaPinVerificationValue: VisaPinVerificationValue,
      }).annotate({ title: "VisaPinVerificationValue" }),
      Struct({
        Ibm3624PinOffset: Ibm3624PinOffset,
      }).annotate({ title: "Ibm3624PinOffset" }),
      Struct({
        Ibm3624NaturalPin: Ibm3624NaturalPin,
      }).annotate({ title: "Ibm3624NaturalPin" }),
      Struct({
        Ibm3624RandomPin: Ibm3624RandomPin,
      }).annotate({ title: "Ibm3624RandomPin" }),
      Struct({
        Ibm3624PinFromOffset: Ibm3624PinFromOffset,
      }).annotate({ title: "Ibm3624PinFromOffset" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PinGenerationAttributes" }),
);

export type PinGenerationAttributes = typeof PinGenerationAttributes.Type;

export const OutgoingKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Tr31KeyBlock: OutgoingTr31KeyBlock,
      }).annotate({ title: "Tr31KeyBlock" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutgoingKeyMaterial" }),
);

export type OutgoingKeyMaterial = typeof OutgoingKeyMaterial.Type;

export const WrappedWorkingKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappedKeyMaterial: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(32),
      isMaxCodePoints(16384),
    ),
    KeyCheckValue: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
    WrappedKeyMaterialFormat: WrappedKeyMaterialFormat,
  }).annotate({ identifier: "WrappedWorkingKey" }),
);

export type WrappedWorkingKey = typeof WrappedWorkingKey.Type;

export const TranslationIsoFormats = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        IsoFormat0: TranslationPinDataIsoFormat034,
      }).annotate({ title: "IsoFormat0" }),
      Struct({
        IsoFormat1: TranslationPinDataIsoFormat1,
      }).annotate({ title: "IsoFormat1" }),
      Struct({
        IsoFormat3: TranslationPinDataIsoFormat034,
      }).annotate({ title: "IsoFormat3" }),
      Struct({
        IsoFormat4: TranslationPinDataIsoFormat034,
      }).annotate({ title: "IsoFormat4" }),
      Struct({
        As2805Format0: TranslationPinDataAs2805Format0,
      }).annotate({ title: "As2805Format0" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TranslationIsoFormats" }),
);

export type TranslationIsoFormats = typeof TranslationIsoFormats.Type;

export const DukptAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeySerialNumber: Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(24),
      schemaPattern_8,
    ),
    DukptDerivationType: DukptDerivationType,
  }).annotate({ identifier: "DukptAttributes" }),
);

export type DukptAttributes = typeof DukptAttributes.Type;

export const DukptDerivationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeySerialNumber: Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(24),
      schemaPattern_8,
    ),
    DukptKeyDerivationType: optionalKey(
      optionalRestJsonMember(DukptDerivationType),
    ),
    DukptKeyVariant: optionalKey(optionalRestJsonMember(DukptKeyVariant)),
  }).annotate({ identifier: "DukptDerivationAttributes" }),
);

export type DukptDerivationAttributes = typeof DukptDerivationAttributes.Type;

export const MacAlgorithmDukpt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeySerialNumber: Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(24),
      schemaPattern_8,
    ),
    DukptKeyVariant: DukptKeyVariant,
    DukptDerivationType: optionalKey(
      optionalRestJsonMember(DukptDerivationType),
    ),
  }).annotate({ identifier: "MacAlgorithmDukpt" }),
);

export type MacAlgorithmDukpt = typeof MacAlgorithmDukpt.Type;

export const CryptogramAuthResponse = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ArpcMethod1: CryptogramVerificationArpcMethod1,
      }).annotate({ title: "ArpcMethod1" }),
      Struct({
        ArpcMethod2: CryptogramVerificationArpcMethod2,
      }).annotate({ title: "ArpcMethod2" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CryptogramAuthResponse" }),
);

export type CryptogramAuthResponse = typeof CryptogramAuthResponse.Type;

export const CardVerificationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AmexCardSecurityCodeVersion1: AmexCardSecurityCodeVersion1,
      }).annotate({ title: "AmexCardSecurityCodeVersion1" }),
      Struct({
        AmexCardSecurityCodeVersion2: AmexCardSecurityCodeVersion2,
      }).annotate({ title: "AmexCardSecurityCodeVersion2" }),
      Struct({
        CardVerificationValue1: CardVerificationValue1,
      }).annotate({ title: "CardVerificationValue1" }),
      Struct({
        CardVerificationValue2: CardVerificationValue2,
      }).annotate({ title: "CardVerificationValue2" }),
      Struct({
        CardHolderVerificationValue: CardHolderVerificationValue,
      }).annotate({ title: "CardHolderVerificationValue" }),
      Struct({
        DynamicCardVerificationCode: DynamicCardVerificationCode,
      }).annotate({ title: "DynamicCardVerificationCode" }),
      Struct({
        DynamicCardVerificationValue: DynamicCardVerificationValue,
      }).annotate({ title: "DynamicCardVerificationValue" }),
      Struct({
        DiscoverDynamicCardVerificationCode:
          DiscoverDynamicCardVerificationCode,
      }).annotate({ title: "DiscoverDynamicCardVerificationCode" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CardVerificationAttributes" }),
);

export type CardVerificationAttributes = typeof CardVerificationAttributes.Type;

export const SymmetricEncryptionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Mode: EncryptionMode,
      InitializationVector: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(16),
            isMaxCodePoints(32),
            schemaPattern_9,
          ),
        ),
      ),
      PaddingType: optionalKey(optionalRestJsonMember(PaddingType)),
    }).annotate({ identifier: "SymmetricEncryptionAttributes" }),
);

export type SymmetricEncryptionAttributes =
  typeof SymmetricEncryptionAttributes.Type;

export const AsymmetricEncryptionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PaddingType: optionalKey(optionalRestJsonMember(PaddingType)),
    }).annotate({ identifier: "AsymmetricEncryptionAttributes" }),
);

export type AsymmetricEncryptionAttributes =
  typeof AsymmetricEncryptionAttributes.Type;

export const DukptEncryptionAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeySerialNumber: Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(24),
      schemaPattern_8,
    ),
    Mode: optionalKey(optionalRestJsonMember(DukptEncryptionMode)),
    DukptKeyDerivationType: optionalKey(
      optionalRestJsonMember(DukptDerivationType),
    ),
    DukptKeyVariant: optionalKey(optionalRestJsonMember(DukptKeyVariant)),
    InitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(16),
          isMaxCodePoints(32),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "DukptEncryptionAttributes" }),
);

export type DukptEncryptionAttributes = typeof DukptEncryptionAttributes.Type;

export const EmvEncryptionAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: EmvMajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    SessionDerivationData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
    Mode: optionalKey(optionalRestJsonMember(EmvEncryptionMode)),
    InitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(16),
          isMaxCodePoints(32),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "EmvEncryptionAttributes" }),
);

export type EmvEncryptionAttributes = typeof EmvEncryptionAttributes.Type;

export const ZkaEncryptAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: ZkaEncryptionMode,
    RandomValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    InitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(16),
          isMaxCodePoints(32),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "ZkaEncryptAttributes" }),
);

export type ZkaEncryptAttributes = typeof ZkaEncryptAttributes.Type;

export const ZkaDecryptAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: ZkaEncryptionMode,
    RandomValue: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_5,
    ),
    InitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(16),
          isMaxCodePoints(32),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "ZkaDecryptAttributes" }),
);

export type ZkaDecryptAttributes = typeof ZkaDecryptAttributes.Type;

export const KekValidationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeriveKeyAlgorithm: SymmetricKeyAlgorithm,
    RandomKeyMaxLength: optionalKey(optionalRestJsonMember(RandomKeyMaxLength)),
  }).annotate({ identifier: "KekValidationRequest" }),
);

export type KekValidationRequest = typeof KekValidationRequest.Type;

export const MacAlgorithmEmv = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: MajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    SessionKeyDerivationMode: SessionKeyDerivationMode,
    SessionKeyDerivationValue: SessionKeyDerivationValue,
  }).annotate({ identifier: "MacAlgorithmEmv" }),
);

export type MacAlgorithmEmv = typeof MacAlgorithmEmv.Type;

export const MacAlgorithmZkaGenerate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Algorithm: ZkaMacAlgorithm,
    RandomValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "MacAlgorithmZkaGenerate" }),
);

export type MacAlgorithmZkaGenerate = typeof MacAlgorithmZkaGenerate.Type;

export const MacAlgorithmZkaVerify = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Algorithm: ZkaMacAlgorithm,
    RandomValue: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "MacAlgorithmZkaVerify" }),
);

export type MacAlgorithmZkaVerify = typeof MacAlgorithmZkaVerify.Type;

export const EmvCommonAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: MajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationCryptogram: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(16),
      schemaPattern_4,
    ),
    Mode: EmvEncryptionMode,
    PinBlockPaddingType: PinBlockPaddingType,
    PinBlockLengthPosition: PinBlockLengthPosition,
  }).annotate({ identifier: "EmvCommonAttributes" }),
);

export type EmvCommonAttributes = typeof EmvCommonAttributes.Type;

export const AmexAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: MajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
    AuthorizationRequestKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    CurrentPinAttributes: optionalKey(
      optionalRestJsonMember(CurrentPinAttributes),
    ),
  }).annotate({ identifier: "AmexAttributes" }),
);

export type AmexAttributes = typeof AmexAttributes.Type;

export const VisaAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorKeyDerivationMode: MajorKeyDerivationMode,
    PrimaryAccountNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(12),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    PanSequenceNumber: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_7,
    ),
    ApplicationTransactionCounter: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(4),
      schemaPattern_4,
    ),
    AuthorizationRequestKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    CurrentPinAttributes: optionalKey(
      optionalRestJsonMember(CurrentPinAttributes),
    ),
  }).annotate({ identifier: "VisaAttributes" }),
);

export type VisaAttributes = typeof VisaAttributes.Type;

export const EcdhDerivationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityPublicKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    PublicKeyCertificate: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32768),
      schemaPattern_12,
    ),
    KeyAlgorithm: SymmetricKeyAlgorithm,
    KeyDerivationFunction: KeyDerivationFunction,
    KeyDerivationHashAlgorithm: KeyDerivationHashAlgorithm,
    SharedInformation: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "EcdhDerivationAttributes" }),
);

export type EcdhDerivationAttributes = typeof EcdhDerivationAttributes.Type;

export const IncomingDiffieHellmanTr31KeyBlock =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrivateKeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      CertificateAuthorityPublicKeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      PublicKeyCertificate: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32768),
        schemaPattern_12,
      ),
      DeriveKeyAlgorithm: SymmetricKeyAlgorithm,
      KeyDerivationFunction: KeyDerivationFunction,
      KeyDerivationHashAlgorithm: KeyDerivationHashAlgorithm,
      DerivationData: DiffieHellmanDerivationData,
      WrappedKeyBlock: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(56),
        isMaxCodePoints(9984),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "IncomingDiffieHellmanTr31KeyBlock" }),
  );

export type IncomingDiffieHellmanTr31KeyBlock =
  typeof IncomingDiffieHellmanTr31KeyBlock.Type;

export const PinVerificationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        VisaPin: VisaPinVerification,
      }).annotate({ title: "VisaPin" }),
      Struct({
        Ibm3624Pin: Ibm3624PinVerification,
      }).annotate({ title: "Ibm3624Pin" }),
      Struct({
        StoredPinBlock: StoredPinBlockVerification,
      }).annotate({ title: "StoredPinBlock" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PinVerificationAttributes" }),
);

export type PinVerificationAttributes = typeof PinVerificationAttributes.Type;

export const GenerateAuthRequestCryptogramInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      TransactionData: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(2),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      MajorKeyDerivationMode: MajorKeyDerivationMode,
      SessionKeyDerivationAttributes: SessionKeyDerivation,
    }),
  );

export type GenerateAuthRequestCryptogramInput =
  typeof GenerateAuthRequestCryptogramInput.Type;

export const GenerateCardValidationDataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      PrimaryAccountNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(19), schemaPattern_7),
      GenerationAttributes: CardGenerationAttributes,
      ValidationDataLength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            isLessThanOrEqualTo(5).annotate({
              expected: "a value less than or equal to 5",
            }),
          ),
        ),
      ),
    }),
);

export type GenerateCardValidationDataInput =
  typeof GenerateCardValidationDataInput.Type;

export const TranslateKeyMaterialResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WrappedKey: WrappedWorkingKey,
    }),
  );

export type TranslateKeyMaterialResponseContent =
  typeof TranslateKeyMaterialResponseContent.Type;

export const VerifyAuthRequestCryptogramInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      TransactionData: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(2),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      AuthRequestCryptogram: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(16), isMaxCodePoints(16), schemaPattern_4),
      MajorKeyDerivationMode: MajorKeyDerivationMode,
      SessionKeyDerivationAttributes: SessionKeyDerivation,
      AuthResponseAttributes: optionalKey(
        optionalRestJsonMember(CryptogramAuthResponse),
      ),
    }),
  );

export type VerifyAuthRequestCryptogramInput =
  typeof VerifyAuthRequestCryptogramInput.Type;

export const VerifyCardValidationDataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      PrimaryAccountNumber: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(12), isMaxCodePoints(19), schemaPattern_7),
      VerificationAttributes: CardVerificationAttributes,
      ValidationData: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(3),
        isMaxCodePoints(5),
        schemaPattern_7,
      ),
    }),
);

export type VerifyCardValidationDataInput =
  typeof VerifyCardValidationDataInput.Type;

export const ReEncryptionAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Symmetric: SymmetricEncryptionAttributes,
      }).annotate({ title: "Symmetric" }),
      Struct({
        Asymmetric: AsymmetricEncryptionAttributes,
      }).annotate({ title: "Asymmetric" }),
      Struct({
        Dukpt: DukptEncryptionAttributes,
      }).annotate({ title: "Dukpt" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReEncryptionAttributes" }),
);

export type ReEncryptionAttributes = typeof ReEncryptionAttributes.Type;

export const EncryptionDecryptionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Symmetric: SymmetricEncryptionAttributes,
        }).annotate({ title: "Symmetric" }),
        Struct({
          Asymmetric: AsymmetricEncryptionAttributes,
        }).annotate({ title: "Asymmetric" }),
        Struct({
          Dukpt: DukptEncryptionAttributes,
        }).annotate({ title: "Dukpt" }),
        Struct({
          Emv: EmvEncryptionAttributes,
        }).annotate({ title: "Emv" }),
        Struct({
          ZkaEncrypt: ZkaEncryptAttributes,
        }).annotate({ title: "ZkaEncrypt" }),
        Struct({
          ZkaDecrypt: ZkaDecryptAttributes,
        }).annotate({ title: "ZkaDecrypt" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EncryptionDecryptionAttributes" }),
);

export type EncryptionDecryptionAttributes =
  typeof EncryptionDecryptionAttributes.Type;

export const As2805KekValidationType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        KekValidationRequest: KekValidationRequest,
      }).annotate({ title: "KekValidationRequest" }),
      Struct({
        KekValidationResponse: KekValidationResponse,
      }).annotate({ title: "KekValidationResponse" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "As2805KekValidationType" }),
);

export type As2805KekValidationType = typeof As2805KekValidationType.Type;

export const MacAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Algorithm: MacAlgorithm,
      }).annotate({ title: "Algorithm" }),
      Struct({
        EmvMac: MacAlgorithmEmv,
      }).annotate({ title: "EmvMac" }),
      Struct({
        DukptIso9797Algorithm1: MacAlgorithmDukpt,
      }).annotate({ title: "DukptIso9797Algorithm1" }),
      Struct({
        DukptIso9797Algorithm3: MacAlgorithmDukpt,
      }).annotate({ title: "DukptIso9797Algorithm3" }),
      Struct({
        DukptCmac: MacAlgorithmDukpt,
      }).annotate({ title: "DukptCmac" }),
      Struct({
        ZkaGenerate: MacAlgorithmZkaGenerate,
      }).annotate({ title: "ZkaGenerate" }),
      Struct({
        ZkaVerify: MacAlgorithmZkaVerify,
      }).annotate({ title: "ZkaVerify" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MacAttributes" }),
);

export type MacAttributes = typeof MacAttributes.Type;

export const DerivationMethodAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        EmvCommon: EmvCommonAttributes,
      }).annotate({ title: "EmvCommon" }),
      Struct({
        Amex: AmexAttributes,
      }).annotate({ title: "Amex" }),
      Struct({
        Visa: VisaAttributes,
      }).annotate({ title: "Visa" }),
      Struct({
        Emv2000: Emv2000Attributes,
      }).annotate({ title: "Emv2000" }),
      Struct({
        Mastercard: MasterCardAttributes,
      }).annotate({ title: "Mastercard" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DerivationMethodAttributes" }),
);

export type DerivationMethodAttributes = typeof DerivationMethodAttributes.Type;

export const WrappedKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Tr31KeyBlock: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(56),
          isMaxCodePoints(9984),
          schemaPattern_10,
        ),
      }).annotate({ title: "Tr31KeyBlock" }),
      Struct({
        DiffieHellmanSymmetricKey: EcdhDerivationAttributes,
      }).annotate({ title: "DiffieHellmanSymmetricKey" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WrappedKeyMaterial" }),
);

export type WrappedKeyMaterial = typeof WrappedKeyMaterial.Type;

export const IncomingKeyMaterial = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        DiffieHellmanTr31KeyBlock: IncomingDiffieHellmanTr31KeyBlock,
      }).annotate({ title: "DiffieHellmanTr31KeyBlock" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IncomingKeyMaterial" }),
);

export type IncomingKeyMaterial = typeof IncomingKeyMaterial.Type;

export const GenerateAs2805KekValidationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      KekValidationType: As2805KekValidationType,
      RandomKeySendVariantMask: RandomKeySendVariantMask,
    }),
  );

export type GenerateAs2805KekValidationInput =
  typeof GenerateAs2805KekValidationInput.Type;

export const GenerateMacInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    MessageData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(8192),
      schemaPattern_2,
    ),
    GenerationAttributes: MacAttributes,
    MacLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
  }),
);

export type GenerateMacInput = typeof GenerateMacInput.Type;

export const VerifyMacInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    MessageData: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(8192),
      schemaPattern_2,
    ),
    Mac: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(4),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    VerificationAttributes: MacAttributes,
    MacLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
  }),
);

export type VerifyMacInput = typeof VerifyMacInput.Type;

export const GenerateMacEmvPinChangeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NewPinPekIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      NewEncryptedPinBlock: Schema_String.annotate({
        format: "password",
      }).check(isMinCodePoints(16), isMaxCodePoints(16), schemaPattern_4),
      PinBlockFormat: PinBlockFormatForEmvPinChange,
      SecureMessagingIntegrityKeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      SecureMessagingConfidentialityKeyIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(322),
        schemaPattern,
      ),
      MessageData: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(16),
        isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      DerivationMethodAttributes: DerivationMethodAttributes,
    }),
);

export type GenerateMacEmvPinChangeInput =
  typeof GenerateMacEmvPinChangeInput.Type;

export const WrappedKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WrappedKeyMaterial: WrappedKeyMaterial,
    KeyCheckValueAlgorithm: optionalKey(
      optionalRestJsonMember(KeyCheckValueAlgorithm),
    ),
  }).annotate({ identifier: "WrappedKey" }),
);

export type WrappedKey = typeof WrappedKey.Type;

export const TranslateKeyMaterialInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncomingKeyMaterial: IncomingKeyMaterial,
    OutgoingKeyMaterial: OutgoingKeyMaterial,
    KeyCheckValueAlgorithm: optionalKey(
      optionalRestJsonMember(KeyCheckValueAlgorithm),
    ),
  }),
);

export type TranslateKeyMaterialInput = typeof TranslateKeyMaterialInput.Type;

export const DecryptDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    CipherText: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(4224),
      schemaPattern_2,
    ),
    DecryptionAttributes: EncryptionDecryptionAttributes,
    WrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
  }),
);

export type DecryptDataInput = typeof DecryptDataInput.Type;

export const EncryptDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    PlainText: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(4096),
      schemaPattern_2,
    ),
    EncryptionAttributes: EncryptionDecryptionAttributes,
    WrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
  }),
);

export type EncryptDataInput = typeof EncryptDataInput.Type;

export const GeneratePinDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GenerationKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    EncryptionKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    GenerationAttributes: PinGenerationAttributes,
    PinDataLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
    ),
    PrimaryAccountNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(12),
          isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    PinBlockFormat: PinBlockFormatForPinData,
    EncryptionWrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
  }),
);

export type GeneratePinDataInput = typeof GeneratePinDataInput.Type;

export const ReEncryptDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncomingKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    OutgoingKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    CipherText: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(2),
      isMaxCodePoints(4224),
      schemaPattern_2,
    ),
    IncomingEncryptionAttributes: ReEncryptionAttributes,
    OutgoingEncryptionAttributes: ReEncryptionAttributes,
    IncomingWrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
    OutgoingWrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
  }),
);

export type ReEncryptDataInput = typeof ReEncryptDataInput.Type;

export const TranslatePinDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncomingKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    OutgoingKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    IncomingTranslationAttributes: TranslationIsoFormats,
    OutgoingTranslationAttributes: TranslationIsoFormats,
    EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    IncomingDukptAttributes: optionalKey(
      optionalRestJsonMember(DukptDerivationAttributes),
    ),
    OutgoingDukptAttributes: optionalKey(
      optionalRestJsonMember(DukptDerivationAttributes),
    ),
    IncomingWrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
    OutgoingWrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
    IncomingAs2805Attributes: optionalKey(
      optionalRestJsonMember(As2805PekDerivationAttributes),
    ),
    IncomingZkaAttributes: optionalKey(
      optionalRestJsonMember(IncomingZkaPekDerivationAttributes),
    ),
    OutgoingZkaAttributes: optionalKey(
      optionalRestJsonMember(OutgoingZkaPekDerivationAttributes),
    ),
  }),
);

export type TranslatePinDataInput = typeof TranslatePinDataInput.Type;

export const VerifyPinDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VerificationKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    EncryptionKeyIdentifier: Schema_String.check(
      isMinCodePoints(7),
      isMaxCodePoints(322),
      schemaPattern,
    ),
    VerificationAttributes: PinVerificationAttributes,
    EncryptedPinBlock: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(16),
      isMaxCodePoints(32),
      schemaPattern_4,
    ),
    PrimaryAccountNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(12),
          isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    PinBlockFormat: PinBlockFormatForPinData,
    PinDataLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
    ),
    DukptAttributes: optionalKey(optionalRestJsonMember(DukptAttributes)),
    EncryptionWrappedKey: optionalKey(optionalRestJsonMember(WrappedKey)),
  }),
);

export type VerifyPinDataInput = typeof VerifyPinDataInput.Type;
