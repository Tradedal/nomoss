import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  DecryptDataInput,
  DecryptDataResponseContent,
  EncryptDataInput,
  EncryptDataResponseContent,
  GenerateAs2805KekValidationInput,
  GenerateAs2805KekValidationResponseContent,
  GenerateAuthRequestCryptogramInput,
  GenerateAuthRequestCryptogramResponseContent,
  GenerateCardValidationDataInput,
  GenerateCardValidationDataResponseContent,
  GenerateMacEmvPinChangeInput,
  GenerateMacEmvPinChangeResponseContent,
  GenerateMacInput,
  GenerateMacResponseContent,
  GeneratePinDataInput,
  GeneratePinDataResponseContent,
  InternalServerException,
  ReEncryptDataInput,
  ReEncryptDataResponseContent,
  ResourceNotFoundException,
  ThrottlingException,
  TranslateKeyMaterialInput,
  TranslateKeyMaterialResponseContent,
  TranslatePinDataInput,
  TranslatePinDataResponseContent,
  ValidationException,
  VerificationFailedException,
  VerifyAuthRequestCryptogramInput,
  VerifyAuthRequestCryptogramResponseContent,
  VerifyCardValidationDataInput,
  VerifyCardValidationDataResponseContent,
  VerifyMacInput,
  VerifyMacResponseContent,
  VerifyPinDataInput,
  VerifyPinDataResponseContent,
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
  schema: AccessDeniedException,
};

const paymentCryptographyDataErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const paymentCryptographyDataErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const paymentCryptographyDataErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const paymentCryptographyDataErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const paymentCryptographyDataErrorVerificationFailedException = {
  name: "VerificationFailedException",
  retryable: null,
  schema: VerificationFailedException,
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
      params: DecryptDataInput.mapFields(pick(["KeyIdentifier"])),
      payload: DecryptDataInput.mapFields(
        pick(["CipherText", "WrappedKey", "DecryptionAttributes"]),
      ),
    },
    input: DecryptDataInput,
    output: DecryptDataResponseContent,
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
      params: EncryptDataInput.mapFields(pick(["KeyIdentifier"])),
      payload: EncryptDataInput.mapFields(
        pick(["EncryptionAttributes", "PlainText", "WrappedKey"]),
      ),
    },
    input: EncryptDataInput,
    output: EncryptDataResponseContent,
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
      payload: GenerateAs2805KekValidationInput.mapFields(
        pick([
          "KeyIdentifier",
          "KekValidationType",
          "RandomKeySendVariantMask",
        ]),
      ),
    },
    input: GenerateAs2805KekValidationInput,
    output: GenerateAs2805KekValidationResponseContent,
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
      payload: GenerateAuthRequestCryptogramInput.mapFields(
        pick([
          "SessionKeyDerivationAttributes",
          "KeyIdentifier",
          "TransactionData",
          "MajorKeyDerivationMode",
        ]),
      ),
    },
    input: GenerateAuthRequestCryptogramInput,
    output: GenerateAuthRequestCryptogramResponseContent,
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
      payload: GenerateCardValidationDataInput.mapFields(
        pick([
          "GenerationAttributes",
          "KeyIdentifier",
          "PrimaryAccountNumber",
          "ValidationDataLength",
        ]),
      ),
    },
    input: GenerateCardValidationDataInput,
    output: GenerateCardValidationDataResponseContent,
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
      payload: GenerateMacInput.mapFields(
        pick([
          "GenerationAttributes",
          "KeyIdentifier",
          "MessageData",
          "MacLength",
        ]),
      ),
    },
    input: GenerateMacInput,
    output: GenerateMacResponseContent,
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
      payload: GenerateMacEmvPinChangeInput.mapFields(
        pick([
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
    input: GenerateMacEmvPinChangeInput,
    output: GenerateMacEmvPinChangeResponseContent,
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
      payload: GeneratePinDataInput.mapFields(
        pick([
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
    input: GeneratePinDataInput,
    output: GeneratePinDataResponseContent,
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
      params: ReEncryptDataInput.mapFields(pick(["IncomingKeyIdentifier"])),
      payload: ReEncryptDataInput.mapFields(
        pick([
          "OutgoingKeyIdentifier",
          "CipherText",
          "OutgoingWrappedKey",
          "IncomingEncryptionAttributes",
          "OutgoingEncryptionAttributes",
          "IncomingWrappedKey",
        ]),
      ),
    },
    input: ReEncryptDataInput,
    output: ReEncryptDataResponseContent,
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
      payload: TranslateKeyMaterialInput.mapFields(
        pick([
          "OutgoingKeyMaterial",
          "KeyCheckValueAlgorithm",
          "IncomingKeyMaterial",
        ]),
      ),
    },
    input: TranslateKeyMaterialInput,
    output: TranslateKeyMaterialResponseContent,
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
      payload: TranslatePinDataInput.mapFields(
        pick([
          "OutgoingKeyIdentifier",
          "IncomingDukptAttributes",
          "IncomingAs2805Attributes",
          "IncomingKeyIdentifier",
          "IncomingTranslationAttributes",
          "OutgoingWrappedKey",
          "OutgoingDukptAttributes",
          "EncryptedPinBlock",
          "OutgoingZkaAttributes",
          "OutgoingTranslationAttributes",
          "IncomingZkaAttributes",
          "IncomingWrappedKey",
        ]),
      ),
    },
    input: TranslatePinDataInput,
    output: TranslatePinDataResponseContent,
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
      payload: VerifyAuthRequestCryptogramInput.mapFields(
        pick([
          "SessionKeyDerivationAttributes",
          "KeyIdentifier",
          "AuthRequestCryptogram",
          "TransactionData",
          "AuthResponseAttributes",
          "MajorKeyDerivationMode",
        ]),
      ),
    },
    input: VerifyAuthRequestCryptogramInput,
    output: VerifyAuthRequestCryptogramResponseContent,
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
      payload: VerifyCardValidationDataInput.mapFields(
        pick([
          "ValidationData",
          "KeyIdentifier",
          "PrimaryAccountNumber",
          "VerificationAttributes",
        ]),
      ),
    },
    input: VerifyCardValidationDataInput,
    output: VerifyCardValidationDataResponseContent,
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
      payload: VerifyMacInput.mapFields(
        pick([
          "KeyIdentifier",
          "MessageData",
          "MacLength",
          "VerificationAttributes",
          "Mac",
        ]),
      ),
    },
    input: VerifyMacInput,
    output: VerifyMacResponseContent,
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
      payload: VerifyPinDataInput.mapFields(
        pick([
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
    input: VerifyPinDataInput,
    output: VerifyPinDataResponseContent,
    errors: [
      paymentCryptographyDataErrorAccessDeniedException,
      paymentCryptographyDataErrorInternalServerException,
      paymentCryptographyDataErrorResourceNotFoundException,
      paymentCryptographyDataErrorThrottlingException,
      paymentCryptographyDataErrorValidationException,
      paymentCryptographyDataErrorVerificationFailedException,
    ],
  }) as const;

/** Decrypts ciphertext data to plaintext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT, EMV, or DK (ZKA)) encryption key scheme. For more information, see Decrypt data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeDecryptData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(decryptDataOperation()),
  );

/** Encrypts plaintext data to ciphertext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT, EMV, or DK (ZKA)) encryption key scheme. For more information, see Encrypt data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeEncryptData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(encryptDataOperation()),
  );

/** Generates a KekValidationRequest or a KekValidationResponse for node-to-node initialization between payment processing nodes using Australian Standard 2805 (AS2805). */
export const makeGenerateAs2805KekValidation = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateAs2805KekValidationOperation(),
    ),
  );

/** Generates an Authorization Request Cryptogram (ARQC) for an EMV chip payment card authorization. For more information, see Generate auth request cryptogram in the Amazon Web Services Payment Cryptography User Guide. */
export const makeGenerateAuthRequestCryptogram = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateAuthRequestCryptogramOperation(),
    ),
  );

/** Generates card-related validation data using algorithms such as Card Verification Values (CVV/CVV2), Dynamic Card Verification Values (dCVV/dCVV2), or Card Security Codes (CSC). For more information, see Generate card data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeGenerateCardValidationData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateCardValidationDataOperation(),
    ),
  );

/** Generates a Message Authentication Code (MAC) cryptogram within Amazon Web Services Payment Cryptography. */
export const makeGenerateMac = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(generateMacOperation()),
  );

/** Generates an issuer script mac for EMV payment cards that use offline PINs as the cardholder verification method (CVM). */
export const makeGenerateMacEmvPinChange = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generateMacEmvPinChangeOperation(),
    ),
  );

/** Generates pin-related data such as PIN, PIN Verification Value (PVV), PIN Block, and PIN Offset during new card issuance or reissuance. For more information, see Generate PIN data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeGeneratePinData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      generatePinDataOperation(),
    ),
  );

/** Re-encrypts ciphertext using DUKPT, symmetric, or asymmetric data encryption keys. */
export const makeReEncryptData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(reEncryptDataOperation()),
  );

/** Translates an cryptographic key between different wrapping keys without importing the key into Amazon Web Services Payment Cryptography. */
export const makeTranslateKeyMaterial = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      translateKeyMaterialOperation(),
    ),
  );

/** Translates encrypted PIN block from and to ISO 9564 formats 0,1,3,4. For more information, see Translate PIN data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeTranslatePinData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      translatePinDataOperation(),
    ),
  );

/** Verifies Authorization Request Cryptogram (ARQC) for a EMV chip payment card authorization. For more information, see Verify auth request cryptogram in the Amazon Web Services Payment Cryptography User Guide. */
export const makeVerifyAuthRequestCryptogram = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      verifyAuthRequestCryptogramOperation(),
    ),
  );

/** Verifies card-related validation data using algorithms such as Card Verification Values (CVV/CVV2), Dynamic Card Verification Values (dCVV/dCVV2) and Card Security Codes (CSC). For more information, see Verify card data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeVerifyCardValidationData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(
      verifyCardValidationDataOperation(),
    ),
  );

/** Verifies a Message Authentication Code (MAC). */
export const makeVerifyMac = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(verifyMacOperation()),
  );

/** Verifies pin-related data such as PIN and PIN Offset using algorithms including VISA PVV, IBM3624, and stored PIN block comparison. For more information, see Verify PIN data in the Amazon Web Services Payment Cryptography User Guide. */
export const makeVerifyPinData = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(paymentCryptographyDataService)(verifyPinDataOperation()),
  );

/** The makePaymentCryptographyDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePaymentCryptographyDataClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(paymentCryptographyDataService);
    return {
      /** Decrypts ciphertext data to plaintext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT, EMV, or DK (ZKA)) encryption key scheme. For more information, see Decrypt data in the Amazon Web Services Payment Cryptography User Guide. */
      decryptData: bindOperation(decryptDataOperation()),
      /** Encrypts plaintext data to ciphertext using a symmetric (TDES, AES), asymmetric (RSA), or derived (DUKPT, EMV, or DK (ZKA)) encryption key scheme. For more information, see Encrypt data in the Amazon Web Services Payment Cryptography User Guide. */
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
      /** Verifies pin-related data such as PIN and PIN Offset using algorithms including VISA PVV, IBM3624, and stored PIN block comparison. For more information, see Verify PIN data in the Amazon Web Services Payment Cryptography User Guide. */
      verifyPinData: bindOperation(verifyPinDataOperation()),
    };
  },
);
