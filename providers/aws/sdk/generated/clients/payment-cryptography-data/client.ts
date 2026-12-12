import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  DecryptDataInput as Schemas_DecryptDataInput,
  DecryptDataResponseContent as Schemas_DecryptDataResponseContent,
  EncryptDataInput as Schemas_EncryptDataInput,
  EncryptDataResponseContent as Schemas_EncryptDataResponseContent,
  GenerateAs2805KekValidationInput as Schemas_GenerateAs2805KekValidationInput,
  GenerateAs2805KekValidationResponseContent as Schemas_GenerateAs2805KekValidationResponseContent,
  GenerateAuthRequestCryptogramInput as Schemas_GenerateAuthRequestCryptogramInput,
  GenerateAuthRequestCryptogramResponseContent as Schemas_GenerateAuthRequestCryptogramResponseContent,
  GenerateCardValidationDataInput as Schemas_GenerateCardValidationDataInput,
  GenerateCardValidationDataResponseContent as Schemas_GenerateCardValidationDataResponseContent,
  GenerateMacEmvPinChangeInput as Schemas_GenerateMacEmvPinChangeInput,
  GenerateMacEmvPinChangeResponseContent as Schemas_GenerateMacEmvPinChangeResponseContent,
  GenerateMacInput as Schemas_GenerateMacInput,
  GenerateMacResponseContent as Schemas_GenerateMacResponseContent,
  GeneratePinDataInput as Schemas_GeneratePinDataInput,
  GeneratePinDataResponseContent as Schemas_GeneratePinDataResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ReEncryptDataInput as Schemas_ReEncryptDataInput,
  ReEncryptDataResponseContent as Schemas_ReEncryptDataResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  TranslateKeyMaterialInput as Schemas_TranslateKeyMaterialInput,
  TranslateKeyMaterialResponseContent as Schemas_TranslateKeyMaterialResponseContent,
  TranslatePinDataInput as Schemas_TranslatePinDataInput,
  TranslatePinDataResponseContent as Schemas_TranslatePinDataResponseContent,
  ValidationException as Schemas_ValidationException,
  VerificationFailedException as Schemas_VerificationFailedException,
  VerifyAuthRequestCryptogramInput as Schemas_VerifyAuthRequestCryptogramInput,
  VerifyAuthRequestCryptogramResponseContent as Schemas_VerifyAuthRequestCryptogramResponseContent,
  VerifyCardValidationDataInput as Schemas_VerifyCardValidationDataInput,
  VerifyCardValidationDataResponseContent as Schemas_VerifyCardValidationDataResponseContent,
  VerifyMacInput as Schemas_VerifyMacInput,
  VerifyMacResponseContent as Schemas_VerifyMacResponseContent,
  VerifyPinDataInput as Schemas_VerifyPinDataInput,
  VerifyPinDataResponseContent as Schemas_VerifyPinDataResponseContent,
} from "./schemas.js";

export const paymentCryptographyDataService: AwsServiceDefinition = {
  service: "com.amazonaws.paymentcryptographydata#PaymentCryptographyDataPlane",
  version: "2022-02-03",
  protocol: "restJson1",
  signingName: "payment-cryptography",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataplane.payment-cryptography.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataplane.payment-cryptography.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataplane.payment-cryptography.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataplane.payment-cryptography.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataplane.payment-cryptography.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataplane.payment-cryptography.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataplane.payment-cryptography-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataplane.payment-cryptography-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataplane.payment-cryptography-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataplane.payment-cryptography-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataplane.payment-cryptography-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataplane.payment-cryptography-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataplane.payment-cryptography.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataplane.payment-cryptography.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataplane.payment-cryptography.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataplane.payment-cryptography.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataplane.payment-cryptography.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataplane.payment-cryptography.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dataplane.payment-cryptography-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dataplane.payment-cryptography-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dataplane.payment-cryptography-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dataplane.payment-cryptography-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dataplane.payment-cryptography-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dataplane.payment-cryptography-fips.{region}.api.amazonwebservices.eu",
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

const paymentCryptographyDataErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const paymentCryptographyDataErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const paymentCryptographyDataErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const paymentCryptographyDataErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const paymentCryptographyDataErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const paymentCryptographyDataErrorVerificationFailedException = {
  name: "VerificationFailedException",
  retryable: null,
  schema: Schemas_VerificationFailedException,
};

const decryptDataOperation = () =>
  ({
    name: "DecryptData",
    method: "POST",
    path: "/keys/:KeyIdentifier/decrypt",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DecryptDataInput.mapFields(
        FxStruct_pick(["KeyIdentifier"]),
      ),
      payload: Schemas_DecryptDataInput.mapFields(
        FxStruct_pick(["CipherText", "WrappedKey", "DecryptionAttributes"]),
      ),
    },
    input: Schemas_DecryptDataInput,
    output: Schemas_DecryptDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const encryptDataOperation = () =>
  ({
    name: "EncryptData",
    method: "POST",
    path: "/keys/:KeyIdentifier/encrypt",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_EncryptDataInput.mapFields(
        FxStruct_pick(["KeyIdentifier"]),
      ),
      payload: Schemas_EncryptDataInput.mapFields(
        FxStruct_pick(["EncryptionAttributes", "PlainText", "WrappedKey"]),
      ),
    },
    input: Schemas_EncryptDataInput,
    output: Schemas_EncryptDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const generateAs2805KekValidationOperation = () =>
  ({
    name: "GenerateAs2805KekValidation",
    method: "POST",
    path: "/as2805kekvalidation/generate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateAs2805KekValidationInput.mapFields(
        FxStruct_pick([
          "KeyIdentifier",
          "KekValidationType",
          "RandomKeySendVariantMask",
        ]),
      ),
    },
    input: Schemas_GenerateAs2805KekValidationInput,
    output: Schemas_GenerateAs2805KekValidationResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const generateAuthRequestCryptogramOperation = () =>
  ({
    name: "GenerateAuthRequestCryptogram",
    method: "POST",
    path: "/cryptogram/generate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateAuthRequestCryptogramInput.mapFields(
        FxStruct_pick([
          "SessionKeyDerivationAttributes",
          "KeyIdentifier",
          "TransactionData",
          "MajorKeyDerivationMode",
        ]),
      ),
    },
    input: Schemas_GenerateAuthRequestCryptogramInput,
    output: Schemas_GenerateAuthRequestCryptogramResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const generateCardValidationDataOperation = () =>
  ({
    name: "GenerateCardValidationData",
    method: "POST",
    path: "/cardvalidationdata/generate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateCardValidationDataInput.mapFields(
        FxStruct_pick([
          "GenerationAttributes",
          "KeyIdentifier",
          "PrimaryAccountNumber",
          "ValidationDataLength",
        ]),
      ),
    },
    input: Schemas_GenerateCardValidationDataInput,
    output: Schemas_GenerateCardValidationDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const generateMacOperation = () =>
  ({
    name: "GenerateMac",
    method: "POST",
    path: "/mac/generate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateMacInput.mapFields(
        FxStruct_pick([
          "GenerationAttributes",
          "KeyIdentifier",
          "MessageData",
          "MacLength",
        ]),
      ),
    },
    input: Schemas_GenerateMacInput,
    output: Schemas_GenerateMacResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const generateMacEmvPinChangeOperation = () =>
  ({
    name: "GenerateMacEmvPinChange",
    method: "POST",
    path: "/macemvpinchange/generate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateMacEmvPinChangeInput.mapFields(
        FxStruct_pick([
          "NewPinPekIdentifier",
          "NewEncryptedPinBlock",
          "MessageData",
          "DerivationMethodAttributes",
          "SecureMessagingIntegrityKeyIdentifier",
          "SecureMessagingConfidentialityKeyIdentifier",
          "PinBlockFormat",
        ]),
      ),
    },
    input: Schemas_GenerateMacEmvPinChangeInput,
    output: Schemas_GenerateMacEmvPinChangeResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const generatePinDataOperation = () =>
  ({
    name: "GeneratePinData",
    method: "POST",
    path: "/pindata/generate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GeneratePinDataInput.mapFields(
        FxStruct_pick([
          "GenerationAttributes",
          "GenerationKeyIdentifier",
          "EncryptionKeyIdentifier",
          "PrimaryAccountNumber",
          "EncryptionWrappedKey",
          "PinBlockFormat",
          "PinDataLength",
        ]),
      ),
    },
    input: Schemas_GeneratePinDataInput,
    output: Schemas_GeneratePinDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const reEncryptDataOperation = () =>
  ({
    name: "ReEncryptData",
    method: "POST",
    path: "/keys/:IncomingKeyIdentifier/reencrypt",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ReEncryptDataInput.mapFields(
        FxStruct_pick(["IncomingKeyIdentifier"]),
      ),
      payload: Schemas_ReEncryptDataInput.mapFields(
        FxStruct_pick([
          "OutgoingKeyIdentifier",
          "CipherText",
          "OutgoingWrappedKey",
          "IncomingEncryptionAttributes",
          "OutgoingEncryptionAttributes",
          "IncomingWrappedKey",
        ]),
      ),
    },
    input: Schemas_ReEncryptDataInput,
    output: Schemas_ReEncryptDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const translateKeyMaterialOperation = () =>
  ({
    name: "TranslateKeyMaterial",
    method: "POST",
    path: "/keymaterial/translate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TranslateKeyMaterialInput.mapFields(
        FxStruct_pick([
          "OutgoingKeyMaterial",
          "KeyCheckValueAlgorithm",
          "IncomingKeyMaterial",
        ]),
      ),
    },
    input: Schemas_TranslateKeyMaterialInput,
    output: Schemas_TranslateKeyMaterialResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const translatePinDataOperation = () =>
  ({
    name: "TranslatePinData",
    method: "POST",
    path: "/pindata/translate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TranslatePinDataInput.mapFields(
        FxStruct_pick([
          "OutgoingKeyIdentifier",
          "IncomingDukptAttributes",
          "IncomingAs2805Attributes",
          "IncomingKeyIdentifier",
          "IncomingTranslationAttributes",
          "OutgoingWrappedKey",
          "OutgoingDukptAttributes",
          "EncryptedPinBlock",
          "OutgoingTranslationAttributes",
          "IncomingWrappedKey",
        ]),
      ),
    },
    input: Schemas_TranslatePinDataInput,
    output: Schemas_TranslatePinDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
    ],
  }) as const;

const verifyAuthRequestCryptogramOperation = () =>
  ({
    name: "VerifyAuthRequestCryptogram",
    method: "POST",
    path: "/cryptogram/verify",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_VerifyAuthRequestCryptogramInput.mapFields(
        FxStruct_pick([
          "SessionKeyDerivationAttributes",
          "KeyIdentifier",
          "AuthRequestCryptogram",
          "TransactionData",
          "AuthResponseAttributes",
          "MajorKeyDerivationMode",
        ]),
      ),
    },
    input: Schemas_VerifyAuthRequestCryptogramInput,
    output: Schemas_VerifyAuthRequestCryptogramResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
      paymentCryptographyDataErrorVerificationFailedException,
    ],
  }) as const;

const verifyCardValidationDataOperation = () =>
  ({
    name: "VerifyCardValidationData",
    method: "POST",
    path: "/cardvalidationdata/verify",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_VerifyCardValidationDataInput.mapFields(
        FxStruct_pick([
          "ValidationData",
          "KeyIdentifier",
          "PrimaryAccountNumber",
          "VerificationAttributes",
        ]),
      ),
    },
    input: Schemas_VerifyCardValidationDataInput,
    output: Schemas_VerifyCardValidationDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
      paymentCryptographyDataErrorVerificationFailedException,
    ],
  }) as const;

const verifyMacOperation = () =>
  ({
    name: "VerifyMac",
    method: "POST",
    path: "/mac/verify",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_VerifyMacInput.mapFields(
        FxStruct_pick([
          "KeyIdentifier",
          "MessageData",
          "MacLength",
          "VerificationAttributes",
          "Mac",
        ]),
      ),
    },
    input: Schemas_VerifyMacInput,
    output: Schemas_VerifyMacResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
      paymentCryptographyDataErrorVerificationFailedException,
    ],
  }) as const;

const verifyPinDataOperation = () =>
  ({
    name: "VerifyPinData",
    method: "POST",
    path: "/pindata/verify",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_VerifyPinDataInput.mapFields(
        FxStruct_pick([
          "VerificationKeyIdentifier",
          "DukptAttributes",
          "EncryptionKeyIdentifier",
          "PrimaryAccountNumber",
          "EncryptionWrappedKey",
          "EncryptedPinBlock",
          "VerificationAttributes",
          "PinBlockFormat",
          "PinDataLength",
        ]),
      ),
    },
    input: Schemas_VerifyPinDataInput,
    output: Schemas_VerifyPinDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
      paymentCryptographyDataErrorVerificationFailedException,
    ],
  }) as const;

/** Decrypts ciphertext data to plaintext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT or EMV) encryption key scheme. For more information, see Decrypt data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeDecryptData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(decryptDataOperation()),
  );

/** Encrypts plaintext data to ciphertext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT or EMV) encryption key scheme. For more information, see Encrypt data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeEncryptData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(encryptDataOperation()),
  );

/** Generates a KekValidationRequest or a KekValidationResponse for node-to-node initialization between payment processing nodes using Australian Standard 2805 (AS2805). */
export const makeGenerateAs2805KekValidation = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateAs2805KekValidationOperation(),
    ),
  );

/** Generates an Authorization Request Cryptogram (ARQC) for an EMV chip payment card authorization. For more information, see Generate auth request cryptogram in the Amazon Web Services Payment Cryptography User Guide. */
export const makeGenerateAuthRequestCryptogram = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateAuthRequestCryptogramOperation(),
    ),
  );

/** Generates card-related validation data using algorithms such as Card Verification Values (CVV/CVV2), Dynamic Card Verification Values (dCVV/dCVV2), or Card Security Codes (CSC). For more information, see Generate card data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeGenerateCardValidationData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateCardValidationDataOperation(),
    ),
  );

/** Generates a Message Authentication Code (MAC) cryptogram within Amazon Web Services Payment Cryptography. */
export const makeGenerateMac = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(generateMacOperation()),
  );

/** Generates an issuer script mac for EMV payment cards that use offline PINs as the cardholder verification method (CVM). */
export const makeGenerateMacEmvPinChange = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateMacEmvPinChangeOperation(),
    ),
  );

/** Generates pin-related data such as PIN, PIN Verification Value (PVV), PIN Block, and PIN Offset during new card issuance or reissuance. For more information, see Generate PIN data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeGeneratePinData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generatePinDataOperation(),
    ),
  );

/** Re-encrypts ciphertext using DUKPT, symmetric, or asymmetric data encryption keys. */
export const makeReEncryptData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(reEncryptDataOperation()),
  );

/** Translates an cryptographic key between different wrapping keys without importing the key into Amazon Web Services Payment Cryptography. */
export const makeTranslateKeyMaterial = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      translateKeyMaterialOperation(),
    ),
  );

/** Translates encrypted PIN block from and to ISO 9564 formats 0,1,3,4. For more information, see Translate PIN data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeTranslatePinData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      translatePinDataOperation(),
    ),
  );

/** Verifies Authorization Request Cryptogram (ARQC) for a EMV chip payment card authorization. For more information, see Verify auth request cryptogram in the Amazon Web Services Payment Cryptography User Guide. */
export const makeVerifyAuthRequestCryptogram = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      verifyAuthRequestCryptogramOperation(),
    ),
  );

/** Verifies card-related validation data using algorithms such as Card Verification Values (CVV/CVV2), Dynamic Card Verification Values (dCVV/dCVV2) and Card Security Codes (CSC). For more information, see Verify card data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeVerifyCardValidationData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      verifyCardValidationDataOperation(),
    ),
  );

/** Verifies a Message Authentication Code (MAC). */
export const makeVerifyMac = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(verifyMacOperation()),
  );

/** Verifies pin-related data such as PIN and PIN Offset using algorithms including VISA PVV and IBM3624. For more information, see Verify PIN data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeVerifyPinData = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(verifyPinDataOperation()),
  );

/** The makePaymentCryptographyDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePaymentCryptographyDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(paymentCryptographyDataService);
    return {
      /** Decrypts ciphertext data to plaintext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT or EMV) encryption key scheme. For more information, see Decrypt data in the Amazon Web Services Payment Cryptography User Guide. */
      decryptData: bindOperation(decryptDataOperation()),
      /** Encrypts plaintext data to ciphertext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT or EMV) encryption key scheme. For more information, see Encrypt data in the Amazon Web Services Payment Cryptography User Guide. */
      encryptData: bindOperation(encryptDataOperation()),
      /** Generates a KekValidationRequest or a KekValidationResponse for node-to-node initialization between payment processing nodes using Australian Standard 2805 (AS2805). */
      generateAs2805KekValidation: bindOperation(
        generateAs2805KekValidationOperation(),
      ),
      /** Generates an Authorization Request Cryptogram (ARQC) for an EMV chip payment card authorization. For more information, see Generate auth request cryptogram in the Amazon Web Services Payment Cryptography User Guide. */
      generateAuthRequestCryptogram: bindOperation(
        generateAuthRequestCryptogramOperation(),
      ),
      /** Generates card-related validation data using algorithms such as Card Verification Values (CVV/CVV2), Dynamic Card Verification Values (dCVV/dCVV2), or Card Security Codes (CSC). For more information, see Generate card data in the Amazon Web Services Payment Cryptography User Guide. */
      generateCardValidationData: bindOperation(
        generateCardValidationDataOperation(),
      ),
      /** Generates a Message Authentication Code (MAC) cryptogram within Amazon Web Services Payment Cryptography. */
      generateMac: bindOperation(generateMacOperation()),
      /** Generates an issuer script mac for EMV payment cards that use offline PINs as the cardholder verification method (CVM). */
      generateMacEmvPinChange: bindOperation(
        generateMacEmvPinChangeOperation(),
      ),
      /** Generates pin-related data such as PIN, PIN Verification Value (PVV), PIN Block, and PIN Offset during new card issuance or reissuance. For more information, see Generate PIN data in the Amazon Web Services Payment Cryptography User Guide. */
      generatePinData: bindOperation(generatePinDataOperation()),
      /** Re-encrypts ciphertext using DUKPT, symmetric, or asymmetric data encryption keys. */
      reEncryptData: bindOperation(reEncryptDataOperation()),
      /** Translates an cryptographic key between different wrapping keys without importing the key into Amazon Web Services Payment Cryptography. */
      translateKeyMaterial: bindOperation(translateKeyMaterialOperation()),
      /** Translates encrypted PIN block from and to ISO 9564 formats 0,1,3,4. For more information, see Translate PIN data in the Amazon Web Services Payment Cryptography User Guide. */
      translatePinData: bindOperation(translatePinDataOperation()),
      /** Verifies Authorization Request Cryptogram (ARQC) for a EMV chip payment card authorization. For more information, see Verify auth request cryptogram in the Amazon Web Services Payment Cryptography User Guide. */
      verifyAuthRequestCryptogram: bindOperation(
        verifyAuthRequestCryptogramOperation(),
      ),
      /** Verifies card-related validation data using algorithms such as Card Verification Values (CVV/CVV2), Dynamic Card Verification Values (dCVV/dCVV2) and Card Security Codes (CSC). For more information, see Verify card data in the Amazon Web Services Payment Cryptography User Guide. */
      verifyCardValidationData: bindOperation(
        verifyCardValidationDataOperation(),
      ),
      /** Verifies a Message Authentication Code (MAC). */
      verifyMac: bindOperation(verifyMacOperation()),
      /** Verifies pin-related data such as PIN and PIN Offset using algorithms including VISA PVV and IBM3624. For more information, see Verify PIN data in the Amazon Web Services Payment Cryptography User Guide. */
      verifyPinData: bindOperation(verifyPinDataOperation()),
    };
  },
);
