// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Boolean as Schema_Boolean,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[a-f0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^[A-Za-z_][A-Za-z0-9@\\._-]{0,30}[A-Za-z0-9\\$_-]?$)|(^(?=.{2,32}$)[0-9]{1,32}[A-Za-z@\\._-][A-Za-z0-9@\\._-]*[A-Za-z0-9\\$_-]?$)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\w+-){2,3}\\d+\\w+$", "u")),
);

export const SendSSHPublicKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestId: Schema_optionalKey(Schema_String),
    Success: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type SendSSHPublicKeyResponse = typeof SendSSHPublicKeyResponse.Type;

export const EC2InstanceStateInvalidException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
  );

export type EC2InstanceStateInvalidException =
  typeof EC2InstanceStateInvalidException.Type;

export const InvalidArgsException = EC2InstanceStateInvalidException;

export type InvalidArgsException = typeof InvalidArgsException.Type;

export const AuthException = EC2InstanceStateInvalidException;

export type AuthException = typeof AuthException.Type;

export const EC2InstanceNotFoundException = EC2InstanceStateInvalidException;

export type EC2InstanceNotFoundException =
  typeof EC2InstanceNotFoundException.Type;

export const ThrottlingException = EC2InstanceStateInvalidException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ServiceException = EC2InstanceStateInvalidException;

export type ServiceException = typeof ServiceException.Type;

export const EC2InstanceUnavailableException = EC2InstanceStateInvalidException;

export type EC2InstanceUnavailableException =
  typeof EC2InstanceUnavailableException.Type;

export const SendSerialConsoleSSHPublicKeyResponse = SendSSHPublicKeyResponse;

export type SendSerialConsoleSSHPublicKeyResponse =
  typeof SendSerialConsoleSSHPublicKeyResponse.Type;

export const EC2InstanceTypeInvalidException = EC2InstanceStateInvalidException;

export type EC2InstanceTypeInvalidException =
  typeof EC2InstanceTypeInvalidException.Type;

export const SerialConsoleSessionLimitExceededException =
  EC2InstanceStateInvalidException;

export type SerialConsoleSessionLimitExceededException =
  typeof SerialConsoleSessionLimitExceededException.Type;

export const SerialConsoleSessionUnsupportedException =
  EC2InstanceStateInvalidException;

export type SerialConsoleSessionUnsupportedException =
  typeof SerialConsoleSessionUnsupportedException.Type;

export const SerialConsoleAccessDisabledException =
  EC2InstanceStateInvalidException;

export type SerialConsoleAccessDisabledException =
  typeof SerialConsoleAccessDisabledException.Type;

export const SerialConsoleSessionUnavailableException =
  EC2InstanceStateInvalidException;

export type SerialConsoleSessionUnavailableException =
  typeof SerialConsoleSessionUnavailableException.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof InstanceId.Type;

export const InstanceOSUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "InstanceOSUser" }),
  ),
);

export type InstanceOSUser = typeof InstanceOSUser.Type;

export const SSHPublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(80),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "SSHPublicKey" }),
  ),
);

export type SSHPublicKey = typeof SSHPublicKey.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const SendSerialConsoleSSHPublicKeyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceId: InstanceId,
      SerialPort: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
      SSHPublicKey: SSHPublicKey,
    }),
  );

export type SendSerialConsoleSSHPublicKeyRequest =
  typeof SendSerialConsoleSSHPublicKeyRequest.Type;

export const SendSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: InstanceId,
    InstanceOSUser: InstanceOSUser,
    SSHPublicKey: SSHPublicKey,
    AvailabilityZone: Schema_optionalKey(AvailabilityZone),
  }),
);

export type SendSSHPublicKeyRequest = typeof SendSSHPublicKeyRequest.Type;
