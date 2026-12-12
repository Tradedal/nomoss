// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isUnique as Schema_isUnique,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(|\\/.*)$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*role\\/\\S+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s-([0-9a-f]{17})$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^S-1-[\\d-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^p-([0-9a-f]{17})$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^a-([0-9a-f]{17})$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^TransferSFTPConnectorSecurityPolicy-[A-Za-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^c-([0-9a-f]{17})$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\u007E\\s]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^cert-([0-9a-f]{17})$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(|arn:.*role\\/\\S+)$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x09-\\x0D\\x20-\\x7E]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^Transfer[A-Za-z0-9]*SecurityPolicy-[A-Za-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:\\S+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\s*(ssh|ecdsa)-[a-z0-9-]+[ \\t]+(([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{1,3})?(={0,3})?)(\\s*|[ \\t]+[\\S \\t]*\\s*)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w][\\w@.-]{2,99}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^webapp-[0-9a-f]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\- ]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^w-([a-z0-9]{17})$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^hostkey-[0-9a-f]{17}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^key-[0-9a-f]{17}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\t\\n\\r\\u0020-\\u00FF]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z./-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^c-([0-9a-f]{17})-[0-9a-zA-Z./-]+.json$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-fA-F.:]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/.*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0020-\\u007E\\t]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-f]{8,17}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:[a-z-]+:lambda:.*$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-fA-F{}:?]*$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 +\\-./:=@_]*$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]*$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\$\\{(\\w+.)+\\w+\\}$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]*$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]*$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type InvalidRequestException = {
  readonly Message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Resource: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = {
  readonly Message: typeof Schema_String.Type;
  readonly Resource: typeof Schema_String.Type;
  readonly ResourceType: typeof Schema_String.Type;
};

export const ResourceExistsException = ResourceNotFoundException;

export type ResourceExistsException = {
  readonly Message: typeof Schema_String.Type;
  readonly Resource: typeof Schema_String.Type;
  readonly ResourceType: typeof Schema_String.Type;
};

export const InternalServiceError = InvalidRequestException;

export type InternalServiceError = {
  readonly Message: typeof Schema_String.Type;
};

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
);

export type ServiceUnavailableException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetryAfterSeconds: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = {
  readonly RetryAfterSeconds?: typeof Schema_String.Type;
};

export const AccessDeniedException = ServiceUnavailableException;

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = InvalidRequestException;

export type ConflictException = {
  readonly Message: typeof Schema_String.Type;
};

export const InvalidNextTokenException = InvalidRequestException;

export type InvalidNextTokenException = {
  readonly Message: typeof Schema_String.Type;
};

export const HomeDirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "HomeDirectory" }),
  ),
);

export type HomeDirectory = typeof Schema_String.Type;

export const HomeDirectoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PATH"), Schema_Literal("LOGICAL")]).annotate({
    identifier: "HomeDirectoryType",
  }),
);

export type HomeDirectoryType = "PATH" | "LOGICAL";

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Schema_String.Type;

export const PosixProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uid: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    Gid: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
    SecondaryGids: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(16)),
    ),
  }).annotate({ identifier: "PosixProfile" }),
);

export type PosixProfile = {
  readonly Uid: typeof Schema_Number.Type;
  readonly Gid: typeof Schema_Number.Type;
  readonly SecondaryGids?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "Role" }),
  ),
);

export type Role = typeof Schema_String.Type;

export const ServerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(19),
    schemaPattern_3.annotate({ identifier: "ServerId" }),
  ),
);

export type ServerId = typeof Schema_String.Type;

export const ExternalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "ExternalId" }),
  ),
);

export type ExternalId = typeof Schema_String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_5.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Schema_String.Type;

export const ProfileId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(19),
    schemaPattern_6.annotate({ identifier: "ProfileId" }),
  ),
);

export type ProfileId = typeof Schema_String.Type;

export const AgreementStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "AgreementStatusType" },
  ),
);

export type AgreementStatusType = "ACTIVE" | "INACTIVE";

export const PreserveFilenameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PreserveFilenameType" }),
);

export type PreserveFilenameType = "ENABLED" | "DISABLED";

export const EnforceMessageSigningType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "EnforceMessageSigningType" }),
);

export type EnforceMessageSigningType = "ENABLED" | "DISABLED";

export const AgreementId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(19),
    schemaPattern_7.annotate({ identifier: "AgreementId" }),
  ),
);

export type AgreementId = typeof Schema_String.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Schema_String.Type;

export const ConnectorSecurityPolicyName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(100),
      schemaPattern_8.annotate({ identifier: "ConnectorSecurityPolicyName" }),
    ),
);

export type ConnectorSecurityPolicyName = typeof Schema_String.Type;

export const ConnectorsIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("DUALSTACK")]).annotate({
    identifier: "ConnectorsIpAddressType",
  }),
);

export type ConnectorsIpAddressType = "IPV4" | "DUALSTACK";

export const ConnectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(19),
    schemaPattern_9.annotate({ identifier: "ConnectorId" }),
  ),
);

export type ConnectorId = typeof Schema_String.Type;

export const As2Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_10.annotate({ identifier: "As2Id" }),
  ),
);

export type As2Id = typeof Schema_String.Type;

export const ProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LOCAL"), Schema_Literal("PARTNER")]).annotate({
    identifier: "ProfileType",
  }),
);

export type ProfileType = "LOCAL" | "PARTNER";

export const CertificateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern_11.annotate({ identifier: "CertificateId" }),
  ),
);

export type CertificateId = typeof Schema_String.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "Certificate" }),
  ),
);

export type Certificate = typeof Schema_String.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("S3"), Schema_Literal("EFS")]).annotate({
    identifier: "Domain",
  }),
);

export type Domain = "S3" | "EFS";

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUBLIC"),
    Schema_Literal("VPC"),
    Schema_Literal("VPC_ENDPOINT"),
  ]).annotate({ identifier: "EndpointType" }),
);

export type EndpointType = "PUBLIC" | "VPC" | "VPC_ENDPOINT";

export const HostKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "HostKey" }),
  ),
);

export type HostKey = typeof Schema_String.Type;

export const IdentityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE_MANAGED"),
    Schema_Literal("API_GATEWAY"),
    Schema_Literal("AWS_DIRECTORY_SERVICE"),
    Schema_Literal("AWS_LAMBDA"),
  ]).annotate({ identifier: "IdentityProviderType" }),
);

export type IdentityProviderType =
  | "SERVICE_MANAGED"
  | "API_GATEWAY"
  | "AWS_DIRECTORY_SERVICE"
  | "AWS_LAMBDA";

export const NullableRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "NullableRole" }),
  ),
);

export type NullableRole = typeof Schema_String.Type;

export const PostAuthenticationLoginBanner = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_13.annotate({
        identifier: "PostAuthenticationLoginBanner",
      }),
    ),
);

export type PostAuthenticationLoginBanner = typeof Schema_String.Type;

export const PreAuthenticationLoginBanner = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_13.annotate({ identifier: "PreAuthenticationLoginBanner" }),
    ),
);

export type PreAuthenticationLoginBanner = typeof Schema_String.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SFTP"),
    Schema_Literal("FTP"),
    Schema_Literal("FTPS"),
    Schema_Literal("AS2"),
  ]).annotate({ identifier: "Protocol" }),
);

export type Protocol = "SFTP" | "FTP" | "FTPS" | "AS2";

export const SecurityPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_14.annotate({ identifier: "SecurityPolicyName" }),
  ),
);

export type SecurityPolicyName = typeof Schema_String.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(1600),
    schemaPattern_15.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("DUALSTACK")]).annotate({
    identifier: "IpAddressType",
  }),
);

export type IpAddressType = "IPV4" | "DUALSTACK";

export const HostKeyStorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE_MANAGED"),
    Schema_Literal("SECRETS_MANAGER"),
  ]).annotate({ identifier: "HostKeyStorageType" }),
);

export type HostKeyStorageType = "SERVICE_MANAGED" | "SECRETS_MANAGER";

export const SshPublicKeyBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_16.annotate({ identifier: "SshPublicKeyBody" }),
  ),
);

export type SshPublicKeyBody = typeof Schema_String.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(100),
    schemaPattern_17.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof Schema_String.Type;

export const WebAppAccessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "WebAppAccessEndpoint",
    }),
  ),
);

export type WebAppAccessEndpoint = typeof Schema_String.Type;

export const WebAppUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Provisioned: Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      }).annotate({ title: "Provisioned" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WebAppUnits" }),
);

export type WebAppUnits = {
  readonly Provisioned: typeof Schema_Number.Type;
};

export const WebAppEndpointPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FIPS"), Schema_Literal("STANDARD")]).annotate({
    identifier: "WebAppEndpointPolicy",
  }),
);

export type WebAppEndpointPolicy = "FIPS" | "STANDARD";

export const WebAppId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(24),
    Schema_isMaxCodePoints(24),
    schemaPattern_18.annotate({ identifier: "WebAppId" }),
  ),
);

export type WebAppId = typeof Schema_String.Type;

export const WorkflowDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "WorkflowDescription" }),
  ),
);

export type WorkflowDescription = typeof Schema_String.Type;

export const WorkflowId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(19),
    Schema_isMaxCodePoints(19),
    schemaPattern_20.annotate({ identifier: "WorkflowId" }),
  ),
);

export type WorkflowId = typeof Schema_String.Type;

export const HostKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(25),
    schemaPattern_21.annotate({ identifier: "HostKeyId" }),
  ),
);

export type HostKeyId = typeof Schema_String.Type;

export const SshPublicKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(21),
    Schema_isMaxCodePoints(21),
    schemaPattern_22.annotate({ identifier: "SshPublicKeyId" }),
  ),
);

export type SshPublicKeyId = typeof Schema_String.Type;

export const ExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_23.annotate({ identifier: "ExecutionId" }),
  ),
);

export type ExecutionId = typeof Schema_String.Type;

export const CertificateUsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SIGNING"),
    Schema_Literal("ENCRYPTION"),
    Schema_Literal("TLS"),
  ]).annotate({ identifier: "CertificateUsageType" }),
);

export type CertificateUsageType = "SIGNING" | "ENCRYPTION" | "TLS";

export const CertificateBodyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16384),
    schemaPattern_24.annotate({ identifier: "CertificateBodyType" }),
  ),
);

export type CertificateBodyType = typeof Schema_String.Type;

export const CertificateChainType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2097152),
    schemaPattern_24.annotate({ identifier: "CertificateChainType" }),
  ),
);

export type CertificateChainType = typeof Schema_String.Type;

export const PrivateKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16384),
    schemaPattern_24.annotate({ identifier: "PrivateKeyType" }),
  ),
);

export type PrivateKeyType = typeof Schema_String.Type;

export const HostKeyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(200),
    schemaPattern_25.annotate({ identifier: "HostKeyDescription" }),
  ),
);

export type HostKeyDescription = typeof Schema_String.Type;

export const KmsKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(1600),
    schemaPattern_15.annotate({ identifier: "KmsKey" }),
  ),
);

export type KmsKey = typeof Schema_String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(6144).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const TransferId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_26.annotate({ identifier: "TransferId" }),
  ),
);

export type TransferId = typeof Schema_String.Type;

export const CallbackToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_27.annotate({ identifier: "CallbackToken" }),
  ),
);

export type CallbackToken = typeof Schema_String.Type;

export const CustomStepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SUCCESS"), Schema_Literal("FAILURE")]).annotate(
    { identifier: "CustomStepStatus" },
  ),
);

export type CustomStepStatus = "SUCCESS" | "FAILURE";

export const FilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_28.annotate({ identifier: "FilePath" }),
  ),
);

export type FilePath = typeof Schema_String.Type;

export const ListingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_26.annotate({ identifier: "ListingId" }),
  ),
);

export type ListingId = typeof Schema_String.Type;

export const OutputFileName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(26),
    Schema_isMaxCodePoints(537),
    schemaPattern_29.annotate({ identifier: "OutputFileName" }),
  ),
);

export type OutputFileName = typeof Schema_String.Type;

export const DeleteId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_26.annotate({ identifier: "DeleteId" }),
  ),
);

export type DeleteId = typeof Schema_String.Type;

export const MoveId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_26.annotate({ identifier: "MoveId" }),
  ),
);

export type MoveId = typeof Schema_String.Type;

export const SourceIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_30.annotate({ identifier: "SourceIp" }),
  ),
);

export type SourceIp = typeof Schema_String.Type;

export const UserPassword = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "UserPassword" }),
  ),
);

export type UserPassword = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const WebAppTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100).annotate({ identifier: "WebAppTitle" }),
  ),
);

export type WebAppTitle = typeof Schema_String.Type;

export const WebAppLogoFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(51200).annotate({ identifier: "WebAppLogoFile" }),
  ),
);

export type WebAppLogoFile = typeof Schema_String.Type;

export const WebAppFaviconFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20960).annotate({ identifier: "WebAppFaviconFile" }),
  ),
);

export type WebAppFaviconFile = typeof Schema_String.Type;

export const MapEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_31.annotate({ identifier: "MapEntry" }),
  ),
);

export type MapEntry = typeof Schema_String.Type;

export const MapTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_31.annotate({ identifier: "MapTarget" }),
  ),
);

export type MapTarget = typeof Schema_String.Type;

export const MapType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FILE"), Schema_Literal("DIRECTORY")]).annotate({
    identifier: "MapType",
  }),
);

export type MapType = "FILE" | "DIRECTORY";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const MessageSubject = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_32.annotate({ identifier: "MessageSubject" }),
  ),
);

export type MessageSubject = typeof Schema_String.Type;

export const CompressionEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ZLIB"), Schema_Literal("DISABLED")]).annotate({
    identifier: "CompressionEnum",
  }),
);

export type CompressionEnum = "ZLIB" | "DISABLED";

export const EncryptionAlg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AES128_CBC"),
    Schema_Literal("AES192_CBC"),
    Schema_Literal("AES256_CBC"),
    Schema_Literal("DES_EDE3_CBC"),
    Schema_Literal("NONE"),
  ]).annotate({ identifier: "EncryptionAlg" }),
);

export type EncryptionAlg =
  | "AES128_CBC"
  | "AES192_CBC"
  | "AES256_CBC"
  | "DES_EDE3_CBC"
  | "NONE";

export const SigningAlg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHA256"),
    Schema_Literal("SHA384"),
    Schema_Literal("SHA512"),
    Schema_Literal("SHA1"),
    Schema_Literal("NONE"),
  ]).annotate({ identifier: "SigningAlg" }),
);

export type SigningAlg = "SHA256" | "SHA384" | "SHA512" | "SHA1" | "NONE";

export const MdnSigningAlg = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHA256"),
    Schema_Literal("SHA384"),
    Schema_Literal("SHA512"),
    Schema_Literal("SHA1"),
    Schema_Literal("NONE"),
    Schema_Literal("DEFAULT"),
  ]).annotate({ identifier: "MdnSigningAlg" }),
);

export type MdnSigningAlg =
  | "SHA256"
  | "SHA384"
  | "SHA512"
  | "SHA1"
  | "NONE"
  | "DEFAULT";

export const MdnResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SYNC"),
    Schema_Literal("NONE"),
    Schema_Literal("ASYNC"),
  ]).annotate({ identifier: "MdnResponse" }),
);

export type MdnResponse = "SYNC" | "NONE" | "ASYNC";

export const As2ConnectorSecretId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "As2ConnectorSecretId",
    }),
  ),
);

export type As2ConnectorSecretId = typeof Schema_String.Type;

export const PreserveContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PreserveContentType" }),
);

export type PreserveContentType = "ENABLED" | "DISABLED";

export const SecretId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "SecretId" }),
  ),
);

export type SecretId = typeof Schema_String.Type;

export const SftpConnectorTrustedHostKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048).annotate({
        identifier: "SftpConnectorTrustedHostKey",
      }),
    ),
);

export type SftpConnectorTrustedHostKey = typeof Schema_String.Type;

export const SecretVersionStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SecretVersionStage" }),
  ),
);

export type SecretVersionStage = typeof Schema_String.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(22),
    Schema_isMaxCodePoints(22),
    schemaPattern_33.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof Schema_String.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(11),
    Schema_isMaxCodePoints(20),
    schemaPattern_34.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof Schema_String.Type;

export const DirectoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_35.annotate({ identifier: "DirectoryId" }),
  ),
);

export type DirectoryId = typeof Schema_String.Type;

export const Function1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(170),
    schemaPattern_36.annotate({ identifier: "Function" }),
  ),
);

export type Function1 = typeof Schema_String.Type;

export const SftpAuthenticationMethods = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PASSWORD"),
    Schema_Literal("PUBLIC_KEY"),
    Schema_Literal("PUBLIC_KEY_OR_PASSWORD"),
    Schema_Literal("PUBLIC_KEY_AND_PASSWORD"),
  ]).annotate({ identifier: "SftpAuthenticationMethods" }),
);

export type SftpAuthenticationMethods =
  | "PASSWORD"
  | "PUBLIC_KEY"
  | "PUBLIC_KEY_OR_PASSWORD"
  | "PUBLIC_KEY_AND_PASSWORD";

export const PassiveIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(15).annotate({ identifier: "PassiveIp" }),
  ),
);

export type PassiveIp = typeof Schema_String.Type;

export const TlsSessionResumptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISABLED"),
    Schema_Literal("ENABLED"),
    Schema_Literal("ENFORCED"),
  ]).annotate({ identifier: "TlsSessionResumptionMode" }),
);

export type TlsSessionResumptionMode = "DISABLED" | "ENABLED" | "ENFORCED";

export const SetStatOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT"),
    Schema_Literal("ENABLE_NO_OP"),
  ]).annotate({ identifier: "SetStatOption" }),
);

export type SetStatOption = "DEFAULT" | "ENABLE_NO_OP";

export const As2Transport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("HTTP").annotate({ identifier: "As2Transport" }),
);

export type As2Transport = "HTTP";

export const DirectoryListingOptimization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ENABLED"),
      Schema_Literal("DISABLED"),
    ]).annotate({ identifier: "DirectoryListingOptimization" }),
);

export type DirectoryListingOptimization = "ENABLED" | "DISABLED";

export const WorkflowStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COPY"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("TAG"),
    Schema_Literal("DELETE"),
    Schema_Literal("DECRYPT"),
  ]).annotate({ identifier: "WorkflowStepType" }),
);

export type WorkflowStepType = "COPY" | "CUSTOM" | "TAG" | "DELETE" | "DECRYPT";

export const CertificateStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("PENDING_ROTATION"),
    Schema_Literal("INACTIVE"),
  ]).annotate({ identifier: "CertificateStatusType" }),
);

export type CertificateStatusType = "ACTIVE" | "PENDING_ROTATION" | "INACTIVE";

export const CertSerial = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(48),
    schemaPattern_37.annotate({ identifier: "CertSerial" }),
  ),
);

export type CertSerial = typeof Schema_String.Type;

export const CertificateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CERTIFICATE"),
    Schema_Literal("CERTIFICATE_WITH_PRIVATE_KEY"),
  ]).annotate({ identifier: "CertificateType" }),
);

export type CertificateType = "CERTIFICATE" | "CERTIFICATE_WITH_PRIVATE_KEY";

export const ServiceManagedEgressIpAddress = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_38.annotate({
        identifier: "ServiceManagedEgressIpAddress",
      }),
    ),
);

export type ServiceManagedEgressIpAddress = typeof Schema_String.Type;

export const ConnectorEgressType: Schema_Codec<ConnectorEgressType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("SERVICE_MANAGED"),
      Schema_Literal("VPC_LATTICE"),
    ]).annotate({ identifier: "ConnectorEgressType" }),
  );

export type ConnectorEgressType = "SERVICE_MANAGED" | "VPC_LATTICE";

export const ConnectorStatus: Schema_Codec<ConnectorStatus> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("ERRORED"),
      Schema_Literal("PENDING"),
    ]).annotate({ identifier: "ConnectorStatus" }),
  );

export type ConnectorStatus = "ACTIVE" | "ERRORED" | "PENDING";

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("EXCEPTION"),
    Schema_Literal("HANDLING_EXCEPTION"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "EXCEPTION"
  | "HANDLING_EXCEPTION";

export const SecurityPolicyOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50).annotate({ identifier: "SecurityPolicyOption" }),
  ),
);

export type SecurityPolicyOption = typeof Schema_String.Type;

export const SecurityPolicyResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVER"),
    Schema_Literal("CONNECTOR"),
  ]).annotate({ identifier: "SecurityPolicyResourceType" }),
);

export type SecurityPolicyResourceType = "SERVER" | "CONNECTOR";

export const SecurityPolicyProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SFTP"), Schema_Literal("FTPS")]).annotate({
    identifier: "SecurityPolicyProtocol",
  }),
);

export type SecurityPolicyProtocol = "SFTP" | "FTPS";

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OFFLINE"),
    Schema_Literal("ONLINE"),
    Schema_Literal("STARTING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("START_FAILED"),
    Schema_Literal("STOP_FAILED"),
  ]).annotate({ identifier: "State" }),
);

export type State =
  | "OFFLINE"
  | "ONLINE"
  | "STARTING"
  | "STOPPING"
  | "START_FAILED"
  | "STOP_FAILED";

export const WebAppEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "WebAppEndpoint" }),
  ),
);

export type WebAppEndpoint = typeof Schema_String.Type;

export const WebAppEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PUBLIC"), Schema_Literal("VPC")]).annotate({
    identifier: "WebAppEndpointType",
  }),
);

export type WebAppEndpointType = "PUBLIC" | "VPC";

export const TransferTableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "TransferTableStatus" }),
);

export type TransferTableStatus =
  | "QUEUED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "FAILED";

export const CustomHttpHeaderKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_39.annotate({ identifier: "CustomHttpHeaderKeyType" }),
  ),
);

export type CustomHttpHeaderKeyType = typeof Schema_String.Type;

export const CustomHttpHeaderValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_40.annotate({ identifier: "CustomHttpHeaderValueType" }),
  ),
);

export type CustomHttpHeaderValueType = typeof Schema_String.Type;

export const SftpConnectorHostKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "SftpConnectorHostKey",
    }),
  ),
);

export type SftpConnectorHostKey = typeof Schema_String.Type;

export const VpcLatticeResourceConfigurationArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_41.annotate({
        identifier: "VpcLatticeResourceConfigurationArn",
      }),
    ),
  );

export type VpcLatticeResourceConfigurationArn = typeof Schema_String.Type;

export const CommunicationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLIENT_TALK_FIRST"),
    Schema_Literal("SERVER_TALK_FIRST"),
  ]).annotate({ identifier: "CommunicationMode" }),
);

export type CommunicationMode = "CLIENT_TALK_FIRST" | "SERVER_TALK_FIRST";

export const ProxyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("PROXY_PROTOCOL_V2_ENFORCED"),
  ]).annotate({ identifier: "ProxyMode" }),
);

export type ProxyMode = "NONE" | "PROXY_PROTOCOL_V2_ENFORCED";

export const IdentityCenterInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(1224),
    schemaPattern_42.annotate({ identifier: "IdentityCenterInstanceArn" }),
  ),
);

export type IdentityCenterInstanceArn = typeof Schema_String.Type;

export const WebAppVpcEndpointIpAddressType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("IPV4"),
      Schema_Literal("DUALSTACK"),
    ]).annotate({ identifier: "WebAppVpcEndpointIpAddressType" }),
);

export type WebAppVpcEndpointIpAddressType = "IPV4" | "DUALSTACK";

export const WorkflowStepName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(30),
    schemaPattern_43.annotate({ identifier: "WorkflowStepName" }),
  ),
);

export type WorkflowStepName = typeof Schema_String.Type;

export const OverwriteExisting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TRUE"), Schema_Literal("FALSE")]).annotate({
    identifier: "OverwriteExisting",
  }),
);

export type OverwriteExisting = "TRUE" | "FALSE";

export const SourceFileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_44.annotate({ identifier: "SourceFileLocation" }),
  ),
);

export type SourceFileLocation = typeof Schema_String.Type;

export const CustomStepTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(170),
    schemaPattern_36.annotate({ identifier: "CustomStepTarget" }),
  ),
);

export type CustomStepTarget = typeof Schema_String.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PGP").annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = "PGP";

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_45.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof Schema_String.Type;

export const S3TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_46.annotate({ identifier: "S3TagKey" }),
  ),
);

export type S3TagKey = typeof Schema_String.Type;

export const S3TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_46.annotate({ identifier: "S3TagValue" }),
  ),
);

export type S3TagValue = typeof Schema_String.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_47.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof Schema_String.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_48.annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof Schema_String.Type;

export const S3VersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_49.annotate({ identifier: "S3VersionId" }),
  ),
);

export type S3VersionId = typeof Schema_String.Type;

export const S3Etag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65536),
    schemaPattern_49.annotate({ identifier: "S3Etag" }),
  ),
);

export type S3Etag = typeof Schema_String.Type;

export const EfsFileSystemId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_50.annotate({ identifier: "EfsFileSystemId" }),
  ),
);

export type EfsFileSystemId = typeof Schema_String.Type;

export const EfsPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65536),
    schemaPattern_51.annotate({ identifier: "EfsPath" }),
  ),
);

export type EfsPath = typeof Schema_String.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_43.annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof Schema_String.Type;

export const StepResultOutputsJson = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(65536).annotate({
      identifier: "StepResultOutputsJson",
    }),
  ),
);

export type StepResultOutputsJson = typeof Schema_String.Type;

export const IdentityCenterApplicationArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(1224),
      schemaPattern_52.annotate({ identifier: "IdentityCenterApplicationArn" }),
    ),
);

export type IdentityCenterApplicationArn = typeof Schema_String.Type;

export const ExecutionErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERMISSION_DENIED"),
    Schema_Literal("CUSTOM_STEP_FAILED"),
    Schema_Literal("THROTTLED"),
    Schema_Literal("ALREADY_EXISTS"),
    Schema_Literal("NOT_FOUND"),
    Schema_Literal("BAD_REQUEST"),
    Schema_Literal("TIMEOUT"),
    Schema_Literal("INTERNAL_SERVER_ERROR"),
  ]).annotate({ identifier: "ExecutionErrorType" }),
);

export type ExecutionErrorType =
  | "PERMISSION_DENIED"
  | "CUSTOM_STEP_FAILED"
  | "THROTTLED"
  | "ALREADY_EXISTS"
  | "NOT_FOUND"
  | "BAD_REQUEST"
  | "TIMEOUT"
  | "INTERNAL_SERVER_ERROR";

export const CustomDirectoriesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedFilesDirectory: HomeDirectory,
    MdnFilesDirectory: HomeDirectory,
    PayloadFilesDirectory: HomeDirectory,
    StatusFilesDirectory: HomeDirectory,
    TemporaryFilesDirectory: HomeDirectory,
  }).annotate({ identifier: "CustomDirectoriesType" }),
);

export type CustomDirectoriesType = {
  readonly FailedFilesDirectory: HomeDirectory;
  readonly MdnFilesDirectory: HomeDirectory;
  readonly PayloadFilesDirectory: HomeDirectory;
  readonly StatusFilesDirectory: HomeDirectory;
  readonly TemporaryFilesDirectory: HomeDirectory;
};

export const UpdateWebAppIdentityCenterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Role: Schema_optionalKey(Role),
    }).annotate({ identifier: "UpdateWebAppIdentityCenterConfig" }),
  );

export type UpdateWebAppIdentityCenterConfig = {
  readonly Role?: Role;
};

export const CreateServerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
  }),
);

export type CreateServerResponse = {
  readonly ServerId: ServerId;
};

export const DeleteServerRequest = CreateServerResponse;

export type DeleteServerRequest = {
  readonly ServerId: ServerId;
};

export const DescribeServerRequest = CreateServerResponse;

export type DescribeServerRequest = {
  readonly ServerId: ServerId;
};

export const StartServerRequest = CreateServerResponse;

export type StartServerRequest = {
  readonly ServerId: ServerId;
};

export const StopServerRequest = CreateServerResponse;

export type StopServerRequest = {
  readonly ServerId: ServerId;
};

export const UpdateServerResponse = CreateServerResponse;

export type UpdateServerResponse = {
  readonly ServerId: ServerId;
};

export const CreateAccessResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    ExternalId: ExternalId,
  }),
);

export type CreateAccessResponse = {
  readonly ServerId: ServerId;
  readonly ExternalId: ExternalId;
};

export const DeleteAccessRequest = CreateAccessResponse;

export type DeleteAccessRequest = {
  readonly ServerId: ServerId;
  readonly ExternalId: ExternalId;
};

export const DescribeAccessRequest = CreateAccessResponse;

export type DescribeAccessRequest = {
  readonly ServerId: ServerId;
  readonly ExternalId: ExternalId;
};

export const UpdateAccessResponse = CreateAccessResponse;

export type UpdateAccessResponse = {
  readonly ServerId: ServerId;
  readonly ExternalId: ExternalId;
};

export const ListedAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    Role: Schema_optionalKey(Role),
    ExternalId: Schema_optionalKey(ExternalId),
  }).annotate({ identifier: "ListedAccess" }),
);

export type ListedAccess = {
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly Role?: Role;
  readonly ExternalId?: ExternalId;
};

export const CreateProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileId: ProfileId,
  }),
);

export type CreateProfileResponse = {
  readonly ProfileId: ProfileId;
};

export const DeleteProfileRequest = CreateProfileResponse;

export type DeleteProfileRequest = {
  readonly ProfileId: ProfileId;
};

export const DescribeProfileRequest = CreateProfileResponse;

export type DescribeProfileRequest = {
  readonly ProfileId: ProfileId;
};

export const UpdateProfileResponse = CreateProfileResponse;

export type UpdateProfileResponse = {
  readonly ProfileId: ProfileId;
};

export const CreateAgreementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgreementId: AgreementId,
  }),
);

export type CreateAgreementResponse = {
  readonly AgreementId: AgreementId;
};

export const DeleteAgreementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgreementId: AgreementId,
    ServerId: ServerId,
  }),
);

export type DeleteAgreementRequest = {
  readonly AgreementId: AgreementId;
  readonly ServerId: ServerId;
};

export const DescribeAgreementRequest = DeleteAgreementRequest;

export type DescribeAgreementRequest = {
  readonly AgreementId: AgreementId;
  readonly ServerId: ServerId;
};

export const UpdateAgreementResponse = CreateAgreementResponse;

export type UpdateAgreementResponse = {
  readonly AgreementId: AgreementId;
};

export const TestIdentityProviderResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Response: Schema_optionalKey(Schema_String),
      StatusCode: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
      Message: Schema_optionalKey(Schema_String),
      Url: Url,
    }),
);

export type TestIdentityProviderResponse = {
  readonly Response?: typeof Schema_String.Type;
  readonly StatusCode: typeof Schema_Number.Type;
  readonly Message?: typeof Schema_String.Type;
  readonly Url: Url;
};

export const As2AsyncMdnConnectorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(Url),
    ServerIds: Schema_optionalKey(
      Schema_Array(ServerId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "As2AsyncMdnConnectorConfig" }),
);

export type As2AsyncMdnConnectorConfig = {
  readonly Url?: Url;
  readonly ServerIds?: ReadonlyArray<ServerId>;
};

export const CreateConnectorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: ConnectorId,
  }),
);

export type CreateConnectorResponse = {
  readonly ConnectorId: ConnectorId;
};

export const DeleteConnectorRequest = CreateConnectorResponse;

export type DeleteConnectorRequest = {
  readonly ConnectorId: ConnectorId;
};

export const DescribeConnectorRequest = CreateConnectorResponse;

export type DescribeConnectorRequest = {
  readonly ConnectorId: ConnectorId;
};

export const TestConnectionRequest = CreateConnectorResponse;

export type TestConnectionRequest = {
  readonly ConnectorId: ConnectorId;
};

export const UpdateConnectorResponse = CreateConnectorResponse;

export type UpdateConnectorResponse = {
  readonly ConnectorId: ConnectorId;
};

export const DeleteCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateId: CertificateId,
  }),
);

export type DeleteCertificateRequest = {
  readonly CertificateId: CertificateId;
};

export const DescribeCertificateRequest = DeleteCertificateRequest;

export type DescribeCertificateRequest = {
  readonly CertificateId: CertificateId;
};

export const ImportCertificateResponse = DeleteCertificateRequest;

export type ImportCertificateResponse = {
  readonly CertificateId: CertificateId;
};

export const UpdateCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CertificateId: CertificateId,
    ActiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InactiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(Description),
  }),
);

export type UpdateCertificateRequest = {
  readonly CertificateId: CertificateId;
  readonly ActiveDate?: typeof Schema_Number.Type;
  readonly InactiveDate?: typeof Schema_Number.Type;
  readonly Description?: Description;
};

export const UpdateCertificateResponse = DeleteCertificateRequest;

export type UpdateCertificateResponse = {
  readonly CertificateId: CertificateId;
};

export const UpdateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProfileId: ProfileId,
    CertificateIds: Schema_optionalKey(Schema_Array(CertificateId)),
  }),
);

export type UpdateProfileRequest = {
  readonly ProfileId: ProfileId;
  readonly CertificateIds?: ReadonlyArray<CertificateId>;
};

export const DescribeSecurityPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityPolicyName: SecurityPolicyName,
    }),
);

export type DescribeSecurityPolicyRequest = {
  readonly SecurityPolicyName: SecurityPolicyName;
};

export const ListedAgreement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    AgreementId: Schema_optionalKey(AgreementId),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(AgreementStatusType),
    ServerId: Schema_optionalKey(ServerId),
    LocalProfileId: Schema_optionalKey(ProfileId),
    PartnerProfileId: Schema_optionalKey(ProfileId),
  }).annotate({ identifier: "ListedAgreement" }),
);

export type ListedAgreement = {
  readonly Arn?: Arn;
  readonly AgreementId?: AgreementId;
  readonly Description?: Description;
  readonly Status?: AgreementStatusType;
  readonly ServerId?: ServerId;
  readonly LocalProfileId?: ProfileId;
  readonly PartnerProfileId?: ProfileId;
};

export const ListedConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    ConnectorId: Schema_optionalKey(ConnectorId),
    Url: Schema_optionalKey(Url),
  }).annotate({ identifier: "ListedConnector" }),
);

export type ListedConnector = {
  readonly Arn?: Arn;
  readonly ConnectorId?: ConnectorId;
  readonly Url?: Url;
};

export const ListedProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    ProfileId: Schema_optionalKey(ProfileId),
    As2Id: Schema_optionalKey(As2Id),
    ProfileType: Schema_optionalKey(ProfileType),
  }).annotate({ identifier: "ListedProfile" }),
);

export type ListedProfile = {
  readonly Arn?: Arn;
  readonly ProfileId?: ProfileId;
  readonly As2Id?: As2Id;
  readonly ProfileType?: ProfileType;
};

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    UserName: UserName,
  }),
);

export type CreateUserResponse = {
  readonly ServerId: ServerId;
  readonly UserName: UserName;
};

export const DeleteUserRequest = CreateUserResponse;

export type DeleteUserRequest = {
  readonly ServerId: ServerId;
  readonly UserName: UserName;
};

export const DescribeUserRequest = CreateUserResponse;

export type DescribeUserRequest = {
  readonly ServerId: ServerId;
  readonly UserName: UserName;
};

export const ImportSshPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    SshPublicKeyBody: SshPublicKeyBody,
    UserName: UserName,
  }),
);

export type ImportSshPublicKeyRequest = {
  readonly ServerId: ServerId;
  readonly SshPublicKeyBody: SshPublicKeyBody;
  readonly UserName: UserName;
};

export const UpdateUserResponse = CreateUserResponse;

export type UpdateUserResponse = {
  readonly ServerId: ServerId;
  readonly UserName: UserName;
};

export const ListedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    Role: Schema_optionalKey(Role),
    SshPublicKeyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UserName: Schema_optionalKey(UserName),
  }).annotate({ identifier: "ListedUser" }),
);

export type ListedUser = {
  readonly Arn: Arn;
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly Role?: Role;
  readonly SshPublicKeyCount?: typeof Schema_Number.Type;
  readonly UserName?: UserName;
};

export const CreateWebAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebAppId: WebAppId,
  }),
);

export type CreateWebAppResponse = {
  readonly WebAppId: WebAppId;
};

export const DeleteWebAppRequest = CreateWebAppResponse;

export type DeleteWebAppRequest = {
  readonly WebAppId: WebAppId;
};

export const DeleteWebAppCustomizationRequest = CreateWebAppResponse;

export type DeleteWebAppCustomizationRequest = {
  readonly WebAppId: WebAppId;
};

export const DescribeWebAppRequest = CreateWebAppResponse;

export type DescribeWebAppRequest = {
  readonly WebAppId: WebAppId;
};

export const DescribeWebAppCustomizationRequest = CreateWebAppResponse;

export type DescribeWebAppCustomizationRequest = {
  readonly WebAppId: WebAppId;
};

export const UpdateWebAppResponse = CreateWebAppResponse;

export type UpdateWebAppResponse = {
  readonly WebAppId: WebAppId;
};

export const UpdateWebAppCustomizationResponse = CreateWebAppResponse;

export type UpdateWebAppCustomizationResponse = {
  readonly WebAppId: WebAppId;
};

export const CreateWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowId: WorkflowId,
  }),
);

export type CreateWorkflowResponse = {
  readonly WorkflowId: WorkflowId;
};

export const DeleteWorkflowRequest = CreateWorkflowResponse;

export type DeleteWorkflowRequest = {
  readonly WorkflowId: WorkflowId;
};

export const DescribeWorkflowRequest = CreateWorkflowResponse;

export type DescribeWorkflowRequest = {
  readonly WorkflowId: WorkflowId;
};

export const ListedWorkflow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowId: Schema_optionalKey(WorkflowId),
    Description: Schema_optionalKey(WorkflowDescription),
    Arn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "ListedWorkflow" }),
);

export type ListedWorkflow = {
  readonly WorkflowId?: WorkflowId;
  readonly Description?: WorkflowDescription;
  readonly Arn?: Arn;
};

export const WorkflowDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowId: WorkflowId,
    ExecutionRole: Role,
  }).annotate({ identifier: "WorkflowDetail" }),
);

export type WorkflowDetail = {
  readonly WorkflowId: WorkflowId;
  readonly ExecutionRole: Role;
};

export const DeleteHostKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    HostKeyId: HostKeyId,
  }),
);

export type DeleteHostKeyRequest = {
  readonly ServerId: ServerId;
  readonly HostKeyId: HostKeyId;
};

export const DescribeHostKeyRequest = DeleteHostKeyRequest;

export type DescribeHostKeyRequest = {
  readonly ServerId: ServerId;
  readonly HostKeyId: HostKeyId;
};

export const ImportHostKeyResponse = DeleteHostKeyRequest;

export type ImportHostKeyResponse = {
  readonly ServerId: ServerId;
  readonly HostKeyId: HostKeyId;
};

export const UpdateHostKeyResponse = DeleteHostKeyRequest;

export type UpdateHostKeyResponse = {
  readonly ServerId: ServerId;
  readonly HostKeyId: HostKeyId;
};

export const DeleteSshPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    SshPublicKeyId: SshPublicKeyId,
    UserName: UserName,
  }),
);

export type DeleteSshPublicKeyRequest = {
  readonly ServerId: ServerId;
  readonly SshPublicKeyId: SshPublicKeyId;
  readonly UserName: UserName;
};

export const ImportSshPublicKeyResponse = DeleteSshPublicKeyRequest;

export type ImportSshPublicKeyResponse = {
  readonly ServerId: ServerId;
  readonly SshPublicKeyId: SshPublicKeyId;
  readonly UserName: UserName;
};

export const SshPublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DateImported: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SshPublicKeyBody: SshPublicKeyBody,
    SshPublicKeyId: SshPublicKeyId,
  }).annotate({ identifier: "SshPublicKey" }),
);

export type SshPublicKey = {
  readonly DateImported: typeof Schema_Number.Type;
  readonly SshPublicKeyBody: SshPublicKeyBody;
  readonly SshPublicKeyId: SshPublicKeyId;
};

export const DescribeExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionId: ExecutionId,
    WorkflowId: WorkflowId,
  }),
);

export type DescribeExecutionRequest = {
  readonly ExecutionId: ExecutionId;
  readonly WorkflowId: WorkflowId;
};

export const UpdateHostKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    HostKeyId: HostKeyId,
    Description: Schema_optionalKey(HostKeyDescription),
    StorageType: Schema_optionalKey(HostKeyStorageType),
    KmsKey: Schema_optionalKey(KmsKey),
  }),
);

export type UpdateHostKeyRequest = {
  readonly ServerId: ServerId;
  readonly HostKeyId: HostKeyId;
  readonly Description?: HostKeyDescription;
  readonly StorageType?: HostKeyStorageType;
  readonly KmsKey?: KmsKey;
};

export const ListAccessesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
    ServerId: ServerId,
  }),
);

export type ListAccessesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
};

export const ListAgreementsRequest = ListAccessesRequest;

export type ListAgreementsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
};

export const ListCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListCertificatesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListConnectorsRequest = ListCertificatesRequest;

export type ListConnectorsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
    WorkflowId: WorkflowId,
  }),
);

export type ListExecutionsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly WorkflowId: WorkflowId;
};

export const ListHostKeysRequest = ListAccessesRequest;

export type ListHostKeysRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
};

export const ListProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
    ProfileType: Schema_optionalKey(ProfileType),
  }),
);

export type ListProfilesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly ProfileType?: ProfileType;
};

export const ListSecurityPoliciesRequest = ListCertificatesRequest;

export type ListSecurityPoliciesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListSecurityPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      SecurityPolicyNames: Schema_Array(SecurityPolicyName),
    }),
);

export type ListSecurityPoliciesResponse = {
  readonly NextToken?: NextToken;
  readonly SecurityPolicyNames: ReadonlyArray<SecurityPolicyName>;
};

export const ListServersRequest = ListCertificatesRequest;

export type ListServersRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTagsForResourceRequest = {
  readonly Arn: Arn;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListUsersRequest = ListAccessesRequest;

export type ListUsersRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
};

export const ListWebAppsRequest = ListCertificatesRequest;

export type ListWebAppsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListWorkflowsRequest = ListCertificatesRequest;

export type ListWorkflowsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
};

export const ListFileTransferResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorId: ConnectorId,
      TransferId: TransferId,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListFileTransferResultsRequest = {
  readonly ConnectorId: ConnectorId;
  readonly TransferId: TransferId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const StartFileTransferResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransferId: TransferId,
  }),
);

export type StartFileTransferResponse = {
  readonly TransferId: TransferId;
};

export const SendWorkflowStepStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkflowId: WorkflowId,
      ExecutionId: ExecutionId,
      Token: CallbackToken,
      Status: CustomStepStatus,
    }),
);

export type SendWorkflowStepStateRequest = {
  readonly WorkflowId: WorkflowId;
  readonly ExecutionId: ExecutionId;
  readonly Token: CallbackToken;
  readonly Status: CustomStepStatus;
};

export const StartDirectoryListingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorId: ConnectorId,
      RemoteDirectoryPath: FilePath,
      MaxItems: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      OutputDirectoryPath: FilePath,
    }),
);

export type StartDirectoryListingRequest = {
  readonly ConnectorId: ConnectorId;
  readonly RemoteDirectoryPath: FilePath;
  readonly MaxItems?: typeof Schema_Number.Type;
  readonly OutputDirectoryPath: FilePath;
};

export const StartRemoteDeleteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: ConnectorId,
    DeletePath: FilePath,
  }),
);

export type StartRemoteDeleteRequest = {
  readonly ConnectorId: ConnectorId;
  readonly DeletePath: FilePath;
};

export const StartRemoteMoveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: ConnectorId,
    SourcePath: FilePath,
    TargetPath: FilePath,
  }),
);

export type StartRemoteMoveRequest = {
  readonly ConnectorId: ConnectorId;
  readonly SourcePath: FilePath;
  readonly TargetPath: FilePath;
};

export const StartDirectoryListingResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ListingId: ListingId,
      OutputFileName: OutputFileName,
    }),
);

export type StartDirectoryListingResponse = {
  readonly ListingId: ListingId;
  readonly OutputFileName: OutputFileName;
};

export const StartRemoteDeleteResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeleteId: DeleteId,
  }),
);

export type StartRemoteDeleteResponse = {
  readonly DeleteId: DeleteId;
};

export const StartRemoteMoveResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MoveId: MoveId,
  }),
);

export type StartRemoteMoveResponse = {
  readonly MoveId: MoveId;
};

export const TestIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServerId: ServerId,
      ServerProtocol: Schema_optionalKey(Protocol),
      SourceIp: Schema_optionalKey(SourceIp),
      UserName: UserName,
      UserPassword: Schema_optionalKey(UserPassword),
    }),
);

export type TestIdentityProviderRequest = {
  readonly ServerId: ServerId;
  readonly ServerProtocol?: Protocol;
  readonly SourceIp?: SourceIp;
  readonly UserName: UserName;
  readonly UserPassword?: UserPassword;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly Arn: Arn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const UpdateWebAppCustomizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebAppId: WebAppId,
      Title: Schema_optionalKey(WebAppTitle),
      LogoFile: Schema_optionalKey(WebAppLogoFile),
      FaviconFile: Schema_optionalKey(WebAppFaviconFile),
    }),
  );

export type UpdateWebAppCustomizationRequest = {
  readonly WebAppId: WebAppId;
  readonly Title?: WebAppTitle;
  readonly LogoFile?: WebAppLogoFile;
  readonly FaviconFile?: WebAppFaviconFile;
};

export const DescribedWebAppCustomization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Arn,
      WebAppId: WebAppId,
      Title: Schema_optionalKey(WebAppTitle),
      LogoFile: Schema_optionalKey(WebAppLogoFile),
      FaviconFile: Schema_optionalKey(WebAppFaviconFile),
    }).annotate({ identifier: "DescribedWebAppCustomization" }),
);

export type DescribedWebAppCustomization = {
  readonly Arn: Arn;
  readonly WebAppId: WebAppId;
  readonly Title?: WebAppTitle;
  readonly LogoFile?: WebAppLogoFile;
  readonly FaviconFile?: WebAppFaviconFile;
};

export const HomeDirectoryMapEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entry: MapEntry,
    Target: MapTarget,
    Type: Schema_optionalKey(MapType),
  }).annotate({ identifier: "HomeDirectoryMapEntry" }),
);

export type HomeDirectoryMapEntry = {
  readonly Entry: MapEntry;
  readonly Target: MapTarget;
  readonly Type?: MapType;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const ListedHostKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    HostKeyId: Schema_optionalKey(HostKeyId),
    Fingerprint: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(HostKeyDescription),
    Type: Schema_optionalKey(Schema_String),
    DateImported: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StorageType: Schema_optionalKey(HostKeyStorageType),
    SecretId: Schema_optionalKey(SecretId),
  }).annotate({ identifier: "ListedHostKey" }),
);

export type ListedHostKey = {
  readonly Arn: Arn;
  readonly HostKeyId?: HostKeyId;
  readonly Fingerprint?: typeof Schema_String.Type;
  readonly Description?: HostKeyDescription;
  readonly Type?: typeof Schema_String.Type;
  readonly DateImported?: typeof Schema_Number.Type;
  readonly StorageType?: HostKeyStorageType;
  readonly SecretId?: SecretId;
};

export const SftpConnectorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserSecretId: Schema_optionalKey(SecretId),
    TrustedHostKeys: Schema_optionalKey(
      Schema_Array(SftpConnectorTrustedHostKey).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    MaxConcurrentConnections: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 1 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    OrderedUserSecretVersionStages: Schema_optionalKey(
      Schema_Array(SecretVersionStage).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "SftpConnectorConfig" }),
);

export type SftpConnectorConfig = {
  readonly UserSecretId?: SecretId;
  readonly TrustedHostKeys?: ReadonlyArray<SftpConnectorTrustedHostKey>;
  readonly MaxConcurrentConnections?: typeof Schema_Number.Type;
  readonly OrderedUserSecretVersionStages?: ReadonlyArray<SecretVersionStage>;
};

export const DescribedWebAppVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    VpcId: Schema_optionalKey(Schema_String),
    VpcEndpointId: Schema_optionalKey(VpcEndpointId),
  }).annotate({ identifier: "DescribedWebAppVpcConfig" }),
);

export type DescribedWebAppVpcConfig = {
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcId?: typeof Schema_String.Type;
  readonly VpcEndpointId?: VpcEndpointId;
};

export const EndpointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddressAllocationIds: Schema_optionalKey(Schema_Array(Schema_String)),
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    VpcEndpointId: Schema_optionalKey(VpcEndpointId),
    VpcId: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(SecurityGroupId)),
  }).annotate({ identifier: "EndpointDetails" }),
);

export type EndpointDetails = {
  readonly AddressAllocationIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcEndpointId?: VpcEndpointId;
  readonly VpcId?: typeof Schema_String.Type;
  readonly SecurityGroupIds?: ReadonlyArray<SecurityGroupId>;
};

export const IdentityProviderDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(Url),
    InvocationRole: Schema_optionalKey(Role),
    DirectoryId: Schema_optionalKey(DirectoryId),
    Function: Schema_optionalKey(Function1),
    SftpAuthenticationMethods: Schema_optionalKey(SftpAuthenticationMethods),
  }).annotate({ identifier: "IdentityProviderDetails" }),
);

export type IdentityProviderDetails = {
  readonly Url?: Url;
  readonly InvocationRole?: Role;
  readonly DirectoryId?: DirectoryId;
  readonly Function?: Function1;
  readonly SftpAuthenticationMethods?: SftpAuthenticationMethods;
};

export const S3StorageOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectoryListingOptimization: Schema_optionalKey(
      DirectoryListingOptimization,
    ),
  }).annotate({ identifier: "S3StorageOptions" }),
);

export type S3StorageOptions = {
  readonly DirectoryListingOptimization?: DirectoryListingOptimization;
};

export const ListedCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    CertificateId: Schema_optionalKey(CertificateId),
    Usage: Schema_optionalKey(CertificateUsageType),
    Status: Schema_optionalKey(CertificateStatusType),
    ActiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InactiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(CertificateType),
    Description: Schema_optionalKey(Description),
  }).annotate({ identifier: "ListedCertificate" }),
);

export type ListedCertificate = {
  readonly Arn?: Arn;
  readonly CertificateId?: CertificateId;
  readonly Usage?: CertificateUsageType;
  readonly Status?: CertificateStatusType;
  readonly ActiveDate?: typeof Schema_Number.Type;
  readonly InactiveDate?: typeof Schema_Number.Type;
  readonly Type?: CertificateType;
  readonly Description?: Description;
};

export const DescribedSecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fips: Schema_optionalKey(Schema_Boolean),
    SecurityPolicyName: SecurityPolicyName,
    SshCiphers: Schema_optionalKey(Schema_Array(SecurityPolicyOption)),
    SshKexs: Schema_optionalKey(Schema_Array(SecurityPolicyOption)),
    SshMacs: Schema_optionalKey(Schema_Array(SecurityPolicyOption)),
    TlsCiphers: Schema_optionalKey(Schema_Array(SecurityPolicyOption)),
    SshHostKeyAlgorithms: Schema_optionalKey(
      Schema_Array(SecurityPolicyOption),
    ),
    Type: Schema_optionalKey(SecurityPolicyResourceType),
    Protocols: Schema_optionalKey(
      Schema_Array(SecurityPolicyProtocol).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "DescribedSecurityPolicy" }),
);

export type DescribedSecurityPolicy = {
  readonly Fips?: typeof Schema_Boolean.Type;
  readonly SecurityPolicyName: SecurityPolicyName;
  readonly SshCiphers?: ReadonlyArray<SecurityPolicyOption>;
  readonly SshKexs?: ReadonlyArray<SecurityPolicyOption>;
  readonly SshMacs?: ReadonlyArray<SecurityPolicyOption>;
  readonly TlsCiphers?: ReadonlyArray<SecurityPolicyOption>;
  readonly SshHostKeyAlgorithms?: ReadonlyArray<SecurityPolicyOption>;
  readonly Type?: SecurityPolicyResourceType;
  readonly Protocols?: ReadonlyArray<SecurityPolicyProtocol>;
};

export const ListedServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    Domain: Schema_optionalKey(Domain),
    IdentityProviderType: Schema_optionalKey(IdentityProviderType),
    EndpointType: Schema_optionalKey(EndpointType),
    LoggingRole: Schema_optionalKey(Role),
    ServerId: Schema_optionalKey(ServerId),
    State: Schema_optionalKey(State),
    UserCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ListedServer" }),
);

export type ListedServer = {
  readonly Arn: Arn;
  readonly Domain?: Domain;
  readonly IdentityProviderType?: IdentityProviderType;
  readonly EndpointType?: EndpointType;
  readonly LoggingRole?: Role;
  readonly ServerId?: ServerId;
  readonly State?: State;
  readonly UserCount?: typeof Schema_Number.Type;
};

export const ListedWebApp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    WebAppId: WebAppId,
    AccessEndpoint: Schema_optionalKey(WebAppAccessEndpoint),
    WebAppEndpoint: Schema_optionalKey(WebAppEndpoint),
    EndpointType: Schema_optionalKey(WebAppEndpointType),
  }).annotate({ identifier: "ListedWebApp" }),
);

export type ListedWebApp = {
  readonly Arn: Arn;
  readonly WebAppId: WebAppId;
  readonly AccessEndpoint?: WebAppAccessEndpoint;
  readonly WebAppEndpoint?: WebAppEndpoint;
  readonly EndpointType?: WebAppEndpointType;
};

export const ConnectorFileTransferResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FilePath: FilePath,
      StatusCode: TransferTableStatus,
      FailureCode: Schema_optionalKey(Schema_String),
      FailureMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ConnectorFileTransferResult" }),
);

export type ConnectorFileTransferResult = {
  readonly FilePath: FilePath;
  readonly StatusCode: TransferTableStatus;
  readonly FailureCode?: typeof Schema_String.Type;
  readonly FailureMessage?: typeof Schema_String.Type;
};

export const CustomHttpHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(CustomHttpHeaderKeyType),
    Value: Schema_optionalKey(CustomHttpHeaderValueType),
  }).annotate({ identifier: "CustomHttpHeader", format: "password" }),
);

export type CustomHttpHeader = {
  readonly Key?: CustomHttpHeaderKeyType;
  readonly Value?: CustomHttpHeaderValueType;
};

export const SftpConnectorConnectionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HostKey: Schema_optionalKey(SftpConnectorHostKey),
    }).annotate({ identifier: "SftpConnectorConnectionDetails" }),
);

export type SftpConnectorConnectionDetails = {
  readonly HostKey?: SftpConnectorHostKey;
};

export const ConnectorVpcLatticeEgressConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceConfigurationArn: VpcLatticeResourceConfigurationArn,
      PortNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "ConnectorVpcLatticeEgressConfig" }),
);

export type ConnectorVpcLatticeEgressConfig = {
  readonly ResourceConfigurationArn: VpcLatticeResourceConfigurationArn;
  readonly PortNumber?: typeof Schema_Number.Type;
};

export const UpdateConnectorVpcLatticeEgressConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceConfigurationArn: Schema_optionalKey(
        VpcLatticeResourceConfigurationArn,
      ),
      PortNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "UpdateConnectorVpcLatticeEgressConfig" }),
  );

export type UpdateConnectorVpcLatticeEgressConfig = {
  readonly ResourceConfigurationArn?: VpcLatticeResourceConfigurationArn;
  readonly PortNumber?: typeof Schema_Number.Type;
};

export const DescribedConnectorVpcLatticeEgressConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceConfigurationArn: VpcLatticeResourceConfigurationArn,
      PortNumber: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    }).annotate({ identifier: "DescribedConnectorVpcLatticeEgressConfig" }),
  );

export type DescribedConnectorVpcLatticeEgressConfig = {
  readonly ResourceConfigurationArn: VpcLatticeResourceConfigurationArn;
  readonly PortNumber?: typeof Schema_Number.Type;
};

export const SftpPortWithOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SftpPort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    CommunicationMode: Schema_optionalKey(CommunicationMode),
  }).annotate({ identifier: "SftpPortWithOptions" }),
);

export type SftpPortWithOptions = {
  readonly SftpPort: typeof Schema_Number.Type;
  readonly CommunicationMode?: CommunicationMode;
};

export const ProxyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SftpMode: Schema_optionalKey(ProxyMode),
  }).annotate({ identifier: "ProxyConfig" }),
);

export type ProxyConfig = {
  readonly SftpMode?: ProxyMode;
};

export const IdentityCenterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceArn: Schema_optionalKey(IdentityCenterInstanceArn),
    Role: Schema_optionalKey(Role),
  }).annotate({ identifier: "IdentityCenterConfig" }),
);

export type IdentityCenterConfig = {
  readonly InstanceArn?: IdentityCenterInstanceArn;
  readonly Role?: Role;
};

export const WebAppVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    VpcId: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(SecurityGroupId)),
    IpAddressType: Schema_optionalKey(WebAppVpcEndpointIpAddressType),
  }).annotate({ identifier: "WebAppVpcConfig" }),
);

export type WebAppVpcConfig = {
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcId?: typeof Schema_String.Type;
  readonly SecurityGroupIds?: ReadonlyArray<SecurityGroupId>;
  readonly IpAddressType?: WebAppVpcEndpointIpAddressType;
};

export const UpdateWebAppVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
    IpAddressType: Schema_optionalKey(WebAppVpcEndpointIpAddressType),
  }).annotate({ identifier: "UpdateWebAppVpcConfig" }),
);

export type UpdateWebAppVpcConfig = {
  readonly SubnetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly IpAddressType?: WebAppVpcEndpointIpAddressType;
};

export const DeleteStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(WorkflowStepName),
    SourceFileLocation: Schema_optionalKey(SourceFileLocation),
  }).annotate({ identifier: "DeleteStepDetails" }),
);

export type DeleteStepDetails = {
  readonly Name?: WorkflowStepName;
  readonly SourceFileLocation?: SourceFileLocation;
};

export const CustomStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(WorkflowStepName),
    Target: Schema_optionalKey(CustomStepTarget),
    TimeoutSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1800).annotate({
          expected: "a value less than or equal to 1800",
        }),
      ),
    ),
    SourceFileLocation: Schema_optionalKey(SourceFileLocation),
  }).annotate({ identifier: "CustomStepDetails" }),
);

export type CustomStepDetails = {
  readonly Name?: WorkflowStepName;
  readonly Target?: CustomStepTarget;
  readonly TimeoutSeconds?: typeof Schema_Number.Type;
  readonly SourceFileLocation?: SourceFileLocation;
};

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoggingRole: Schema_optionalKey(Role),
    LogGroupName: Schema_optionalKey(LogGroupName),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = {
  readonly LoggingRole?: Role;
  readonly LogGroupName?: LogGroupName;
};

export const S3Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: S3TagKey,
    Value: S3TagValue,
  }).annotate({ identifier: "S3Tag" }),
);

export type S3Tag = {
  readonly Key: S3TagKey;
  readonly Value: S3TagValue;
};

export const S3InputFileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_optionalKey(S3Bucket),
    Key: Schema_optionalKey(S3Key),
  }).annotate({ identifier: "S3InputFileLocation" }),
);

export type S3InputFileLocation = {
  readonly Bucket?: S3Bucket;
  readonly Key?: S3Key;
};

export const S3FileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_optionalKey(S3Bucket),
    Key: Schema_optionalKey(S3Key),
    VersionId: Schema_optionalKey(S3VersionId),
    Etag: Schema_optionalKey(S3Etag),
  }).annotate({ identifier: "S3FileLocation" }),
);

export type S3FileLocation = {
  readonly Bucket?: S3Bucket;
  readonly Key?: S3Key;
  readonly VersionId?: S3VersionId;
  readonly Etag?: S3Etag;
};

export const EfsFileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileSystemId: Schema_optionalKey(EfsFileSystemId),
    Path: Schema_optionalKey(EfsPath),
  }).annotate({ identifier: "EfsFileLocation" }),
);

export type EfsFileLocation = {
  readonly FileSystemId?: EfsFileSystemId;
  readonly Path?: EfsPath;
};

export const UserDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: UserName,
    ServerId: ServerId,
    SessionId: Schema_optionalKey(SessionId),
  }).annotate({ identifier: "UserDetails" }),
);

export type UserDetails = {
  readonly UserName: UserName;
  readonly ServerId: ServerId;
  readonly SessionId?: SessionId;
};

export const DescribedIdentityCenterConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationArn: Schema_optionalKey(IdentityCenterApplicationArn),
      InstanceArn: Schema_optionalKey(IdentityCenterInstanceArn),
      Role: Schema_optionalKey(Role),
    }).annotate({ identifier: "DescribedIdentityCenterConfig" }),
);

export type DescribedIdentityCenterConfig = {
  readonly ApplicationArn?: IdentityCenterApplicationArn;
  readonly InstanceArn?: IdentityCenterInstanceArn;
  readonly Role?: Role;
};

export const ExecutionError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ExecutionErrorType,
    Message: Schema_String,
  }).annotate({ identifier: "ExecutionError" }),
);

export type ExecutionError = {
  readonly Type: ExecutionErrorType;
  readonly Message: typeof Schema_String.Type;
};

export const UpdateAgreementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AgreementId: AgreementId,
    ServerId: ServerId,
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(AgreementStatusType),
    LocalProfileId: Schema_optionalKey(ProfileId),
    PartnerProfileId: Schema_optionalKey(ProfileId),
    BaseDirectory: Schema_optionalKey(HomeDirectory),
    AccessRole: Schema_optionalKey(Role),
    PreserveFilename: Schema_optionalKey(PreserveFilenameType),
    EnforceMessageSigning: Schema_optionalKey(EnforceMessageSigningType),
    CustomDirectories: Schema_optionalKey(CustomDirectoriesType),
  }),
);

export type UpdateAgreementRequest = {
  readonly AgreementId: AgreementId;
  readonly ServerId: ServerId;
  readonly Description?: Description;
  readonly Status?: AgreementStatusType;
  readonly LocalProfileId?: ProfileId;
  readonly PartnerProfileId?: ProfileId;
  readonly BaseDirectory?: HomeDirectory;
  readonly AccessRole?: Role;
  readonly PreserveFilename?: PreserveFilenameType;
  readonly EnforceMessageSigning?: EnforceMessageSigningType;
  readonly CustomDirectories?: CustomDirectoriesType;
};

export const UpdateWebAppIdentityProviderDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          IdentityCenterConfig: UpdateWebAppIdentityCenterConfig,
        }).annotate({ title: "IdentityCenterConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateWebAppIdentityProviderDetails" }),
  );

export type UpdateWebAppIdentityProviderDetails = {
  readonly IdentityCenterConfig: UpdateWebAppIdentityCenterConfig;
};

export const ListAccessesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ServerId: ServerId,
    Accesses: Schema_Array(ListedAccess),
  }),
);

export type ListAccessesResponse = {
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
  readonly Accesses: ReadonlyArray<ListedAccess>;
};

export const As2ConnectorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocalProfileId: Schema_optionalKey(ProfileId),
    PartnerProfileId: Schema_optionalKey(ProfileId),
    MessageSubject: Schema_optionalKey(MessageSubject),
    Compression: Schema_optionalKey(CompressionEnum),
    EncryptionAlgorithm: Schema_optionalKey(EncryptionAlg),
    SigningAlgorithm: Schema_optionalKey(SigningAlg),
    MdnSigningAlgorithm: Schema_optionalKey(MdnSigningAlg),
    MdnResponse: Schema_optionalKey(MdnResponse),
    BasicAuthSecretId: Schema_optionalKey(As2ConnectorSecretId),
    PreserveContentType: Schema_optionalKey(PreserveContentType),
    AsyncMdnConfig: Schema_optionalKey(As2AsyncMdnConnectorConfig),
  }).annotate({ identifier: "As2ConnectorConfig" }),
);

export type As2ConnectorConfig = {
  readonly LocalProfileId?: ProfileId;
  readonly PartnerProfileId?: ProfileId;
  readonly MessageSubject?: MessageSubject;
  readonly Compression?: CompressionEnum;
  readonly EncryptionAlgorithm?: EncryptionAlg;
  readonly SigningAlgorithm?: SigningAlg;
  readonly MdnSigningAlgorithm?: MdnSigningAlg;
  readonly MdnResponse?: MdnResponse;
  readonly BasicAuthSecretId?: As2ConnectorSecretId;
  readonly PreserveContentType?: PreserveContentType;
  readonly AsyncMdnConfig?: As2AsyncMdnConnectorConfig;
};

export const ListAgreementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Agreements: Schema_Array(ListedAgreement),
  }),
);

export type ListAgreementsResponse = {
  readonly NextToken?: NextToken;
  readonly Agreements: ReadonlyArray<ListedAgreement>;
};

export const ListConnectorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Connectors: Schema_Array(ListedConnector),
  }),
);

export type ListConnectorsResponse = {
  readonly NextToken?: NextToken;
  readonly Connectors: ReadonlyArray<ListedConnector>;
};

export const ListProfilesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Profiles: Schema_Array(ListedProfile),
  }),
);

export type ListProfilesResponse = {
  readonly NextToken?: NextToken;
  readonly Profiles: ReadonlyArray<ListedProfile>;
};

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ServerId: ServerId,
    Users: Schema_Array(ListedUser),
  }),
);

export type ListUsersResponse = {
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
  readonly Users: ReadonlyArray<ListedUser>;
};

export const ListWorkflowsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Workflows: Schema_Array(ListedWorkflow),
  }),
);

export type ListWorkflowsResponse = {
  readonly NextToken?: NextToken;
  readonly Workflows: ReadonlyArray<ListedWorkflow>;
};

export const WorkflowDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OnUpload: Schema_optionalKey(
      Schema_Array(WorkflowDetail).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    OnPartialUpload: Schema_optionalKey(
      Schema_Array(WorkflowDetail).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "WorkflowDetails" }),
);

export type WorkflowDetails = {
  readonly OnUpload?: ReadonlyArray<WorkflowDetail>;
  readonly OnPartialUpload?: ReadonlyArray<WorkflowDetail>;
};

export const DescribeWebAppCustomizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebAppCustomization: DescribedWebAppCustomization,
    }),
  );

export type DescribeWebAppCustomizationResponse = {
  readonly WebAppCustomization: DescribedWebAppCustomization;
};

export const CreateAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    HomeDirectoryMappings: Schema_optionalKey(
      Schema_Array(HomeDirectoryMapEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50000),
      ),
    ),
    Policy: Schema_optionalKey(Policy),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Role: Role,
    ServerId: ServerId,
    ExternalId: ExternalId,
  }),
);

export type CreateAccessRequest = {
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly HomeDirectoryMappings?: ReadonlyArray<HomeDirectoryMapEntry>;
  readonly Policy?: Policy;
  readonly PosixProfile?: PosixProfile;
  readonly Role: Role;
  readonly ServerId: ServerId;
  readonly ExternalId: ExternalId;
};

export const UpdateAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    HomeDirectoryMappings: Schema_optionalKey(
      Schema_Array(HomeDirectoryMapEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50000),
      ),
    ),
    Policy: Schema_optionalKey(Policy),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Role: Schema_optionalKey(Role),
    ServerId: ServerId,
    ExternalId: ExternalId,
  }),
);

export type UpdateAccessRequest = {
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly HomeDirectoryMappings?: ReadonlyArray<HomeDirectoryMapEntry>;
  readonly Policy?: Policy;
  readonly PosixProfile?: PosixProfile;
  readonly Role?: Role;
  readonly ServerId: ServerId;
  readonly ExternalId: ExternalId;
};

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    HomeDirectoryMappings: Schema_optionalKey(
      Schema_Array(HomeDirectoryMapEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50000),
      ),
    ),
    Policy: Schema_optionalKey(Policy),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Role: Schema_optionalKey(Role),
    ServerId: ServerId,
    UserName: UserName,
  }),
);

export type UpdateUserRequest = {
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly HomeDirectoryMappings?: ReadonlyArray<HomeDirectoryMapEntry>;
  readonly Policy?: Policy;
  readonly PosixProfile?: PosixProfile;
  readonly Role?: Role;
  readonly ServerId: ServerId;
  readonly UserName: UserName;
};

export const DescribedAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryMappings: Schema_optionalKey(
      Schema_Array(HomeDirectoryMapEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50000),
      ),
    ),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    Policy: Schema_optionalKey(Policy),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Role: Schema_optionalKey(Role),
    ExternalId: Schema_optionalKey(ExternalId),
  }).annotate({ identifier: "DescribedAccess" }),
);

export type DescribedAccess = {
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryMappings?: ReadonlyArray<HomeDirectoryMapEntry>;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly Policy?: Policy;
  readonly PosixProfile?: PosixProfile;
  readonly Role?: Role;
  readonly ExternalId?: ExternalId;
};

export const CreateAgreementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(Description),
    ServerId: ServerId,
    LocalProfileId: ProfileId,
    PartnerProfileId: ProfileId,
    BaseDirectory: Schema_optionalKey(HomeDirectory),
    AccessRole: Role,
    Status: Schema_optionalKey(AgreementStatusType),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    PreserveFilename: Schema_optionalKey(PreserveFilenameType),
    EnforceMessageSigning: Schema_optionalKey(EnforceMessageSigningType),
    CustomDirectories: Schema_optionalKey(CustomDirectoriesType),
  }),
);

export type CreateAgreementRequest = {
  readonly Description?: Description;
  readonly ServerId: ServerId;
  readonly LocalProfileId: ProfileId;
  readonly PartnerProfileId: ProfileId;
  readonly BaseDirectory?: HomeDirectory;
  readonly AccessRole: Role;
  readonly Status?: AgreementStatusType;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly PreserveFilename?: PreserveFilenameType;
  readonly EnforceMessageSigning?: EnforceMessageSigningType;
  readonly CustomDirectories?: CustomDirectoriesType;
};

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    As2Id: As2Id,
    ProfileType: ProfileType,
    CertificateIds: Schema_optionalKey(Schema_Array(CertificateId)),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateProfileRequest = {
  readonly As2Id: As2Id;
  readonly ProfileType: ProfileType;
  readonly CertificateIds?: ReadonlyArray<CertificateId>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    HomeDirectoryMappings: Schema_optionalKey(
      Schema_Array(HomeDirectoryMapEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50000),
      ),
    ),
    Policy: Schema_optionalKey(Policy),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Role: Role,
    ServerId: ServerId,
    SshPublicKeyBody: Schema_optionalKey(SshPublicKeyBody),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    UserName: UserName,
  }),
);

export type CreateUserRequest = {
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly HomeDirectoryMappings?: ReadonlyArray<HomeDirectoryMapEntry>;
  readonly Policy?: Policy;
  readonly PosixProfile?: PosixProfile;
  readonly Role: Role;
  readonly ServerId: ServerId;
  readonly SshPublicKeyBody?: SshPublicKeyBody;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly UserName: UserName;
};

export const ImportCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Usage: CertificateUsageType,
    Certificate: CertificateBodyType,
    CertificateChain: Schema_optionalKey(CertificateChainType),
    PrivateKey: Schema_optionalKey(PrivateKeyType),
    ActiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InactiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(Description),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }),
);

export type ImportCertificateRequest = {
  readonly Usage: CertificateUsageType;
  readonly Certificate: CertificateBodyType;
  readonly CertificateChain?: CertificateChainType;
  readonly PrivateKey?: PrivateKeyType;
  readonly ActiveDate?: typeof Schema_Number.Type;
  readonly InactiveDate?: typeof Schema_Number.Type;
  readonly Description?: Description;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ImportHostKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    HostKeyBody: HostKey,
    Description: Schema_optionalKey(HostKeyDescription),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    StorageType: Schema_optionalKey(HostKeyStorageType),
    KmsKey: Schema_optionalKey(KmsKey),
  }),
);

export type ImportHostKeyRequest = {
  readonly ServerId: ServerId;
  readonly HostKeyBody: HostKey;
  readonly Description?: HostKeyDescription;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly StorageType?: HostKeyStorageType;
  readonly KmsKey?: KmsKey;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(Arn),
      NextToken: Schema_optionalKey(NextToken),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Arn?: Arn;
  readonly NextToken?: NextToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = {
  readonly Arn: Arn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const DescribedAgreement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    AgreementId: Schema_optionalKey(AgreementId),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(AgreementStatusType),
    ServerId: Schema_optionalKey(ServerId),
    LocalProfileId: Schema_optionalKey(ProfileId),
    PartnerProfileId: Schema_optionalKey(ProfileId),
    BaseDirectory: Schema_optionalKey(HomeDirectory),
    AccessRole: Schema_optionalKey(Role),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    PreserveFilename: Schema_optionalKey(PreserveFilenameType),
    EnforceMessageSigning: Schema_optionalKey(EnforceMessageSigningType),
    CustomDirectories: Schema_optionalKey(CustomDirectoriesType),
  }).annotate({ identifier: "DescribedAgreement" }),
);

export type DescribedAgreement = {
  readonly Arn: Arn;
  readonly AgreementId?: AgreementId;
  readonly Description?: Description;
  readonly Status?: AgreementStatusType;
  readonly ServerId?: ServerId;
  readonly LocalProfileId?: ProfileId;
  readonly PartnerProfileId?: ProfileId;
  readonly BaseDirectory?: HomeDirectory;
  readonly AccessRole?: Role;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly PreserveFilename?: PreserveFilenameType;
  readonly EnforceMessageSigning?: EnforceMessageSigningType;
  readonly CustomDirectories?: CustomDirectoriesType;
};

export const DescribedCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    CertificateId: Schema_optionalKey(CertificateId),
    Usage: Schema_optionalKey(CertificateUsageType),
    Status: Schema_optionalKey(CertificateStatusType),
    Certificate: Schema_optionalKey(CertificateBodyType),
    CertificateChain: Schema_optionalKey(CertificateChainType),
    ActiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InactiveDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Serial: Schema_optionalKey(CertSerial),
    NotBeforeDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NotAfterDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(CertificateType),
    Description: Schema_optionalKey(Description),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "DescribedCertificate" }),
);

export type DescribedCertificate = {
  readonly Arn: Arn;
  readonly CertificateId?: CertificateId;
  readonly Usage?: CertificateUsageType;
  readonly Status?: CertificateStatusType;
  readonly Certificate?: CertificateBodyType;
  readonly CertificateChain?: CertificateChainType;
  readonly ActiveDate?: typeof Schema_Number.Type;
  readonly InactiveDate?: typeof Schema_Number.Type;
  readonly Serial?: CertSerial;
  readonly NotBeforeDate?: typeof Schema_Number.Type;
  readonly NotAfterDate?: typeof Schema_Number.Type;
  readonly Type?: CertificateType;
  readonly Description?: Description;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribedHostKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    HostKeyId: Schema_optionalKey(HostKeyId),
    HostKeyFingerprint: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(HostKeyDescription),
    Type: Schema_optionalKey(Schema_String),
    DateImported: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    StorageType: Schema_optionalKey(HostKeyStorageType),
    SecretId: Schema_optionalKey(SecretId),
  }).annotate({ identifier: "DescribedHostKey" }),
);

export type DescribedHostKey = {
  readonly Arn: Arn;
  readonly HostKeyId?: HostKeyId;
  readonly HostKeyFingerprint?: typeof Schema_String.Type;
  readonly Description?: HostKeyDescription;
  readonly Type?: typeof Schema_String.Type;
  readonly DateImported?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly StorageType?: HostKeyStorageType;
  readonly SecretId?: SecretId;
};

export const DescribedProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    ProfileId: Schema_optionalKey(ProfileId),
    ProfileType: Schema_optionalKey(ProfileType),
    As2Id: Schema_optionalKey(As2Id),
    CertificateIds: Schema_optionalKey(Schema_Array(CertificateId)),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "DescribedProfile" }),
);

export type DescribedProfile = {
  readonly Arn: Arn;
  readonly ProfileId?: ProfileId;
  readonly ProfileType?: ProfileType;
  readonly As2Id?: As2Id;
  readonly CertificateIds?: ReadonlyArray<CertificateId>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const DescribedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    HomeDirectory: Schema_optionalKey(HomeDirectory),
    HomeDirectoryMappings: Schema_optionalKey(
      Schema_Array(HomeDirectoryMapEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50000),
      ),
    ),
    HomeDirectoryType: Schema_optionalKey(HomeDirectoryType),
    Policy: Schema_optionalKey(Policy),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Role: Schema_optionalKey(Role),
    SshPublicKeys: Schema_optionalKey(
      Schema_Array(SshPublicKey).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    UserName: Schema_optionalKey(UserName),
  }).annotate({ identifier: "DescribedUser" }),
);

export type DescribedUser = {
  readonly Arn: Arn;
  readonly HomeDirectory?: HomeDirectory;
  readonly HomeDirectoryMappings?: ReadonlyArray<HomeDirectoryMapEntry>;
  readonly HomeDirectoryType?: HomeDirectoryType;
  readonly Policy?: Policy;
  readonly PosixProfile?: PosixProfile;
  readonly Role?: Role;
  readonly SshPublicKeys?: ReadonlyArray<SshPublicKey>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly UserName?: UserName;
};

export const ListHostKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ServerId: ServerId,
    HostKeys: Schema_Array(ListedHostKey),
  }),
);

export type ListHostKeysResponse = {
  readonly NextToken?: NextToken;
  readonly ServerId: ServerId;
  readonly HostKeys: ReadonlyArray<ListedHostKey>;
};

export const DescribedWebAppEndpointDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          Vpc: DescribedWebAppVpcConfig,
        }).annotate({ title: "Vpc" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DescribedWebAppEndpointDetails" }),
);

export type DescribedWebAppEndpointDetails = {
  readonly Vpc: DescribedWebAppVpcConfig;
};

export const ListCertificatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Certificates: Schema_Array(ListedCertificate),
  }),
);

export type ListCertificatesResponse = {
  readonly NextToken?: NextToken;
  readonly Certificates: ReadonlyArray<ListedCertificate>;
};

export const DescribeSecurityPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityPolicy: DescribedSecurityPolicy,
    }),
);

export type DescribeSecurityPolicyResponse = {
  readonly SecurityPolicy: DescribedSecurityPolicy;
};

export const ListServersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Servers: Schema_Array(ListedServer),
  }),
);

export type ListServersResponse = {
  readonly NextToken?: NextToken;
  readonly Servers: ReadonlyArray<ListedServer>;
};

export const ListWebAppsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    WebApps: Schema_Array(ListedWebApp),
  }),
);

export type ListWebAppsResponse = {
  readonly NextToken?: NextToken;
  readonly WebApps: ReadonlyArray<ListedWebApp>;
};

export const ListFileTransferResultsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FileTransferResults: Schema_Array(ConnectorFileTransferResult).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListFileTransferResultsResponse = {
  readonly FileTransferResults: ReadonlyArray<ConnectorFileTransferResult>;
  readonly NextToken?: NextToken;
};

export const StartFileTransferRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: ConnectorId,
    SendFilePaths: Schema_optionalKey(
      Schema_Array(FilePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    RetrieveFilePaths: Schema_optionalKey(
      Schema_Array(FilePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    LocalDirectoryPath: Schema_optionalKey(FilePath),
    RemoteDirectoryPath: Schema_optionalKey(FilePath),
    CustomHttpHeaders: Schema_optionalKey(Schema_Array(CustomHttpHeader)),
  }),
);

export type StartFileTransferRequest = {
  readonly ConnectorId: ConnectorId;
  readonly SendFilePaths?: ReadonlyArray<FilePath>;
  readonly RetrieveFilePaths?: ReadonlyArray<FilePath>;
  readonly LocalDirectoryPath?: FilePath;
  readonly RemoteDirectoryPath?: FilePath;
  readonly CustomHttpHeaders?: ReadonlyArray<CustomHttpHeader>;
};

export const TestConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: Schema_optionalKey(ConnectorId),
    Status: Schema_optionalKey(Schema_String),
    StatusMessage: Schema_optionalKey(Schema_String),
    SftpConnectionDetails: Schema_optionalKey(SftpConnectorConnectionDetails),
  }),
);

export type TestConnectionResponse = {
  readonly ConnectorId?: ConnectorId;
  readonly Status?: typeof Schema_String.Type;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly SftpConnectionDetails?: SftpConnectorConnectionDetails;
};

export const ConnectorEgressConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        VpcLattice: ConnectorVpcLatticeEgressConfig,
      }).annotate({ title: "VpcLattice" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConnectorEgressConfig" }),
);

export type ConnectorEgressConfig = {
  readonly VpcLattice: ConnectorVpcLatticeEgressConfig;
};

export const UpdateConnectorEgressConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          VpcLattice: UpdateConnectorVpcLatticeEgressConfig,
        }).annotate({ title: "VpcLattice" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateConnectorEgressConfig" }),
);

export type UpdateConnectorEgressConfig = {
  readonly VpcLattice: UpdateConnectorVpcLatticeEgressConfig;
};

export const DescribedConnectorEgressConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          VpcLattice: DescribedConnectorVpcLatticeEgressConfig,
        }).annotate({ title: "VpcLattice" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DescribedConnectorEgressConfig" }),
);

export type DescribedConnectorEgressConfig = {
  readonly VpcLattice: DescribedConnectorVpcLatticeEgressConfig;
};

export const ProtocolDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PassiveIp: Schema_optionalKey(PassiveIp),
    TlsSessionResumptionMode: Schema_optionalKey(TlsSessionResumptionMode),
    SetStatOption: Schema_optionalKey(SetStatOption),
    SftpPorts: Schema_optionalKey(
      Schema_Array(SftpPortWithOptions).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
    As2Transports: Schema_optionalKey(
      Schema_Array(As2Transport).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    ProxyConfig: Schema_optionalKey(ProxyConfig),
  }).annotate({ identifier: "ProtocolDetails" }),
);

export type ProtocolDetails = {
  readonly PassiveIp?: PassiveIp;
  readonly TlsSessionResumptionMode?: TlsSessionResumptionMode;
  readonly SetStatOption?: SetStatOption;
  readonly SftpPorts?: ReadonlyArray<SftpPortWithOptions>;
  readonly As2Transports?: ReadonlyArray<As2Transport>;
  readonly ProxyConfig?: ProxyConfig;
};

export const WebAppIdentityProviderDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          IdentityCenterConfig: IdentityCenterConfig,
        }).annotate({ title: "IdentityCenterConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WebAppIdentityProviderDetails" }),
);

export type WebAppIdentityProviderDetails = {
  readonly IdentityCenterConfig: IdentityCenterConfig;
};

export const WebAppEndpointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Vpc: WebAppVpcConfig,
      }).annotate({ title: "Vpc" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WebAppEndpointDetails" }),
);

export type WebAppEndpointDetails = {
  readonly Vpc: WebAppVpcConfig;
};

export const UpdateWebAppEndpointDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          Vpc: UpdateWebAppVpcConfig,
        }).annotate({ title: "Vpc" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateWebAppEndpointDetails" }),
);

export type UpdateWebAppEndpointDetails = {
  readonly Vpc: UpdateWebAppVpcConfig;
};

export const TagStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(WorkflowStepName),
    Tags: Schema_optionalKey(
      Schema_Array(S3Tag).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    SourceFileLocation: Schema_optionalKey(SourceFileLocation),
  }).annotate({ identifier: "TagStepDetails" }),
);

export type TagStepDetails = {
  readonly Name?: WorkflowStepName;
  readonly Tags?: ReadonlyArray<S3Tag>;
  readonly SourceFileLocation?: SourceFileLocation;
};

export const FileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3FileLocation: Schema_optionalKey(S3FileLocation),
    EfsFileLocation: Schema_optionalKey(EfsFileLocation),
  }).annotate({ identifier: "FileLocation" }),
);

export type FileLocation = {
  readonly S3FileLocation?: S3FileLocation;
  readonly EfsFileLocation?: EfsFileLocation;
};

export const InputFileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3FileLocation: Schema_optionalKey(S3InputFileLocation),
    EfsFileLocation: Schema_optionalKey(EfsFileLocation),
  }).annotate({ identifier: "InputFileLocation" }),
);

export type InputFileLocation = {
  readonly S3FileLocation?: S3InputFileLocation;
  readonly EfsFileLocation?: EfsFileLocation;
};

export const ServiceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserDetails: UserDetails,
  }).annotate({ identifier: "ServiceMetadata" }),
);

export type ServiceMetadata = {
  readonly UserDetails: UserDetails;
};

export const DescribedWebAppIdentityProviderDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          IdentityCenterConfig: DescribedIdentityCenterConfig,
        }).annotate({ title: "IdentityCenterConfig" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DescribedWebAppIdentityProviderDetails" }),
  );

export type DescribedWebAppIdentityProviderDetails = {
  readonly IdentityCenterConfig: DescribedIdentityCenterConfig;
};

export const ExecutionStepResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepType: Schema_optionalKey(WorkflowStepType),
    Outputs: Schema_optionalKey(StepResultOutputsJson),
    Error: Schema_optionalKey(ExecutionError),
  }).annotate({ identifier: "ExecutionStepResult" }),
);

export type ExecutionStepResult = {
  readonly StepType?: WorkflowStepType;
  readonly Outputs?: StepResultOutputsJson;
  readonly Error?: ExecutionError;
};

export const DescribeAccessResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    Access: DescribedAccess,
  }),
);

export type DescribeAccessResponse = {
  readonly ServerId: ServerId;
  readonly Access: DescribedAccess;
};

export const DescribeAgreementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Agreement: DescribedAgreement,
  }),
);

export type DescribeAgreementResponse = {
  readonly Agreement: DescribedAgreement;
};

export const DescribeCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Certificate: DescribedCertificate,
    }),
);

export type DescribeCertificateResponse = {
  readonly Certificate: DescribedCertificate;
};

export const DescribeHostKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostKey: DescribedHostKey,
  }),
);

export type DescribeHostKeyResponse = {
  readonly HostKey: DescribedHostKey;
};

export const DescribeProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Profile: DescribedProfile,
  }),
);

export type DescribeProfileResponse = {
  readonly Profile: DescribedProfile;
};

export const DescribeUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerId: ServerId,
    User: DescribedUser,
  }),
);

export type DescribeUserResponse = {
  readonly ServerId: ServerId;
  readonly User: DescribedUser;
};

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(Url),
    As2Config: Schema_optionalKey(As2ConnectorConfig),
    AccessRole: Role,
    LoggingRole: Schema_optionalKey(Role),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    SftpConfig: Schema_optionalKey(SftpConnectorConfig),
    SecurityPolicyName: Schema_optionalKey(ConnectorSecurityPolicyName),
    EgressConfig: Schema_optionalKey(ConnectorEgressConfig),
    IpAddressType: Schema_optionalKey(ConnectorsIpAddressType),
  }),
);

export type CreateConnectorRequest = {
  readonly Url?: Url;
  readonly As2Config?: As2ConnectorConfig;
  readonly AccessRole: Role;
  readonly LoggingRole?: Role;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly SftpConfig?: SftpConnectorConfig;
  readonly SecurityPolicyName?: ConnectorSecurityPolicyName;
  readonly EgressConfig?: ConnectorEgressConfig;
  readonly IpAddressType?: ConnectorsIpAddressType;
};

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: ConnectorId,
    Url: Schema_optionalKey(Url),
    As2Config: Schema_optionalKey(As2ConnectorConfig),
    AccessRole: Schema_optionalKey(Role),
    LoggingRole: Schema_optionalKey(Role),
    SftpConfig: Schema_optionalKey(SftpConnectorConfig),
    SecurityPolicyName: Schema_optionalKey(ConnectorSecurityPolicyName),
    EgressConfig: Schema_optionalKey(UpdateConnectorEgressConfig),
    IpAddressType: Schema_optionalKey(ConnectorsIpAddressType),
  }),
);

export type UpdateConnectorRequest = {
  readonly ConnectorId: ConnectorId;
  readonly Url?: Url;
  readonly As2Config?: As2ConnectorConfig;
  readonly AccessRole?: Role;
  readonly LoggingRole?: Role;
  readonly SftpConfig?: SftpConnectorConfig;
  readonly SecurityPolicyName?: ConnectorSecurityPolicyName;
  readonly EgressConfig?: UpdateConnectorEgressConfig;
  readonly IpAddressType?: ConnectorsIpAddressType;
};

export const DescribedConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    ConnectorId: Schema_optionalKey(ConnectorId),
    Url: Schema_optionalKey(Url),
    As2Config: Schema_optionalKey(As2ConnectorConfig),
    AccessRole: Schema_optionalKey(Role),
    LoggingRole: Schema_optionalKey(Role),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    SftpConfig: Schema_optionalKey(SftpConnectorConfig),
    ServiceManagedEgressIpAddresses: Schema_optionalKey(
      Schema_Array(ServiceManagedEgressIpAddress),
    ),
    SecurityPolicyName: Schema_optionalKey(ConnectorSecurityPolicyName),
    EgressConfig: Schema_optionalKey(DescribedConnectorEgressConfig),
    EgressType: Schema_suspend(
      (): Schema_Codec<ConnectorEgressType> => ConnectorEgressType,
    ).annotate({ default: "SERVICE_MANAGED" }),
    ErrorMessage: Schema_optionalKey(Schema_String),
    Status: Schema_suspend(
      (): Schema_Codec<ConnectorStatus> => ConnectorStatus,
    ).annotate({ default: "ACTIVE" }),
    IpAddressType: Schema_optionalKey(ConnectorsIpAddressType),
  }).annotate({ identifier: "DescribedConnector" }),
);

export type DescribedConnector = {
  readonly Arn: Arn;
  readonly ConnectorId?: ConnectorId;
  readonly Url?: Url;
  readonly As2Config?: As2ConnectorConfig;
  readonly AccessRole?: Role;
  readonly LoggingRole?: Role;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly SftpConfig?: SftpConnectorConfig;
  readonly ServiceManagedEgressIpAddresses?: ReadonlyArray<ServiceManagedEgressIpAddress>;
  readonly SecurityPolicyName?: ConnectorSecurityPolicyName;
  readonly EgressConfig?: DescribedConnectorEgressConfig;
  readonly EgressType: ConnectorEgressType;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly Status: ConnectorStatus;
  readonly IpAddressType?: ConnectorsIpAddressType;
};

export const CreateServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Certificate: Schema_optionalKey(Certificate),
    Domain: Schema_optionalKey(Domain),
    EndpointDetails: Schema_optionalKey(EndpointDetails),
    EndpointType: Schema_optionalKey(EndpointType),
    HostKey: Schema_optionalKey(HostKey),
    IdentityProviderDetails: Schema_optionalKey(IdentityProviderDetails),
    IdentityProviderType: Schema_optionalKey(IdentityProviderType),
    LoggingRole: Schema_optionalKey(NullableRole),
    PostAuthenticationLoginBanner: Schema_optionalKey(
      PostAuthenticationLoginBanner,
    ),
    PreAuthenticationLoginBanner: Schema_optionalKey(
      PreAuthenticationLoginBanner,
    ),
    Protocols: Schema_optionalKey(
      Schema_Array(Protocol).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    ProtocolDetails: Schema_optionalKey(ProtocolDetails),
    SecurityPolicyName: Schema_optionalKey(SecurityPolicyName),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    WorkflowDetails: Schema_optionalKey(WorkflowDetails),
    StructuredLogDestinations: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
    S3StorageOptions: Schema_optionalKey(S3StorageOptions),
    IpAddressType: Schema_optionalKey(IpAddressType),
    HostKeyStorageType: Schema_optionalKey(HostKeyStorageType),
  }),
);

export type CreateServerRequest = {
  readonly Certificate?: Certificate;
  readonly Domain?: Domain;
  readonly EndpointDetails?: EndpointDetails;
  readonly EndpointType?: EndpointType;
  readonly HostKey?: HostKey;
  readonly IdentityProviderDetails?: IdentityProviderDetails;
  readonly IdentityProviderType?: IdentityProviderType;
  readonly LoggingRole?: NullableRole;
  readonly PostAuthenticationLoginBanner?: PostAuthenticationLoginBanner;
  readonly PreAuthenticationLoginBanner?: PreAuthenticationLoginBanner;
  readonly Protocols?: ReadonlyArray<Protocol>;
  readonly ProtocolDetails?: ProtocolDetails;
  readonly SecurityPolicyName?: SecurityPolicyName;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WorkflowDetails?: WorkflowDetails;
  readonly StructuredLogDestinations?: ReadonlyArray<Arn>;
  readonly S3StorageOptions?: S3StorageOptions;
  readonly IpAddressType?: IpAddressType;
  readonly HostKeyStorageType?: HostKeyStorageType;
};

export const UpdateServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Certificate: Schema_optionalKey(Certificate),
    ProtocolDetails: Schema_optionalKey(ProtocolDetails),
    EndpointDetails: Schema_optionalKey(EndpointDetails),
    EndpointType: Schema_optionalKey(EndpointType),
    HostKey: Schema_optionalKey(HostKey),
    IdentityProviderDetails: Schema_optionalKey(IdentityProviderDetails),
    LoggingRole: Schema_optionalKey(NullableRole),
    PostAuthenticationLoginBanner: Schema_optionalKey(
      PostAuthenticationLoginBanner,
    ),
    PreAuthenticationLoginBanner: Schema_optionalKey(
      PreAuthenticationLoginBanner,
    ),
    Protocols: Schema_optionalKey(
      Schema_Array(Protocol).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    SecurityPolicyName: Schema_optionalKey(SecurityPolicyName),
    ServerId: ServerId,
    WorkflowDetails: Schema_optionalKey(WorkflowDetails),
    StructuredLogDestinations: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
    S3StorageOptions: Schema_optionalKey(S3StorageOptions),
    IpAddressType: Schema_optionalKey(IpAddressType),
    IdentityProviderType: Schema_optionalKey(IdentityProviderType),
  }),
);

export type UpdateServerRequest = {
  readonly Certificate?: Certificate;
  readonly ProtocolDetails?: ProtocolDetails;
  readonly EndpointDetails?: EndpointDetails;
  readonly EndpointType?: EndpointType;
  readonly HostKey?: HostKey;
  readonly IdentityProviderDetails?: IdentityProviderDetails;
  readonly LoggingRole?: NullableRole;
  readonly PostAuthenticationLoginBanner?: PostAuthenticationLoginBanner;
  readonly PreAuthenticationLoginBanner?: PreAuthenticationLoginBanner;
  readonly Protocols?: ReadonlyArray<Protocol>;
  readonly SecurityPolicyName?: SecurityPolicyName;
  readonly ServerId: ServerId;
  readonly WorkflowDetails?: WorkflowDetails;
  readonly StructuredLogDestinations?: ReadonlyArray<Arn>;
  readonly S3StorageOptions?: S3StorageOptions;
  readonly IpAddressType?: IpAddressType;
  readonly IdentityProviderType?: IdentityProviderType;
};

export const DescribedServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    Certificate: Schema_optionalKey(Certificate),
    ProtocolDetails: Schema_optionalKey(ProtocolDetails),
    Domain: Schema_optionalKey(Domain),
    EndpointDetails: Schema_optionalKey(EndpointDetails),
    EndpointType: Schema_optionalKey(EndpointType),
    HostKeyFingerprint: Schema_optionalKey(Schema_String),
    IdentityProviderDetails: Schema_optionalKey(IdentityProviderDetails),
    IdentityProviderType: Schema_optionalKey(IdentityProviderType),
    LoggingRole: Schema_optionalKey(NullableRole),
    PostAuthenticationLoginBanner: Schema_optionalKey(
      PostAuthenticationLoginBanner,
    ),
    PreAuthenticationLoginBanner: Schema_optionalKey(
      PreAuthenticationLoginBanner,
    ),
    Protocols: Schema_optionalKey(
      Schema_Array(Protocol).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(4),
      ),
    ),
    SecurityPolicyName: Schema_optionalKey(SecurityPolicyName),
    ServerId: Schema_optionalKey(ServerId),
    State: Schema_optionalKey(State),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    UserCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    WorkflowDetails: Schema_optionalKey(WorkflowDetails),
    StructuredLogDestinations: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
    S3StorageOptions: Schema_optionalKey(S3StorageOptions),
    As2ServiceManagedEgressIpAddresses: Schema_optionalKey(
      Schema_Array(ServiceManagedEgressIpAddress),
    ),
    IpAddressType: Schema_optionalKey(IpAddressType),
  }).annotate({ identifier: "DescribedServer" }),
);

export type DescribedServer = {
  readonly Arn: Arn;
  readonly Certificate?: Certificate;
  readonly ProtocolDetails?: ProtocolDetails;
  readonly Domain?: Domain;
  readonly EndpointDetails?: EndpointDetails;
  readonly EndpointType?: EndpointType;
  readonly HostKeyFingerprint?: typeof Schema_String.Type;
  readonly IdentityProviderDetails?: IdentityProviderDetails;
  readonly IdentityProviderType?: IdentityProviderType;
  readonly LoggingRole?: NullableRole;
  readonly PostAuthenticationLoginBanner?: PostAuthenticationLoginBanner;
  readonly PreAuthenticationLoginBanner?: PreAuthenticationLoginBanner;
  readonly Protocols?: ReadonlyArray<Protocol>;
  readonly SecurityPolicyName?: SecurityPolicyName;
  readonly ServerId?: ServerId;
  readonly State?: State;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly UserCount?: typeof Schema_Number.Type;
  readonly WorkflowDetails?: WorkflowDetails;
  readonly StructuredLogDestinations?: ReadonlyArray<Arn>;
  readonly S3StorageOptions?: S3StorageOptions;
  readonly As2ServiceManagedEgressIpAddresses?: ReadonlyArray<ServiceManagedEgressIpAddress>;
  readonly IpAddressType?: IpAddressType;
};

export const CreateWebAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityProviderDetails: WebAppIdentityProviderDetails,
    AccessEndpoint: Schema_optionalKey(WebAppAccessEndpoint),
    WebAppUnits: Schema_optionalKey(WebAppUnits),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    WebAppEndpointPolicy: Schema_optionalKey(WebAppEndpointPolicy),
    EndpointDetails: Schema_optionalKey(WebAppEndpointDetails),
  }),
);

export type CreateWebAppRequest = {
  readonly IdentityProviderDetails: WebAppIdentityProviderDetails;
  readonly AccessEndpoint?: WebAppAccessEndpoint;
  readonly WebAppUnits?: WebAppUnits;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WebAppEndpointPolicy?: WebAppEndpointPolicy;
  readonly EndpointDetails?: WebAppEndpointDetails;
};

export const UpdateWebAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebAppId: WebAppId,
    IdentityProviderDetails: Schema_optionalKey(
      UpdateWebAppIdentityProviderDetails,
    ),
    AccessEndpoint: Schema_optionalKey(WebAppAccessEndpoint),
    WebAppUnits: Schema_optionalKey(WebAppUnits),
    EndpointDetails: Schema_optionalKey(UpdateWebAppEndpointDetails),
  }),
);

export type UpdateWebAppRequest = {
  readonly WebAppId: WebAppId;
  readonly IdentityProviderDetails?: UpdateWebAppIdentityProviderDetails;
  readonly AccessEndpoint?: WebAppAccessEndpoint;
  readonly WebAppUnits?: WebAppUnits;
  readonly EndpointDetails?: UpdateWebAppEndpointDetails;
};

export const CopyStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(WorkflowStepName),
    DestinationFileLocation: Schema_optionalKey(InputFileLocation),
    OverwriteExisting: Schema_optionalKey(OverwriteExisting),
    SourceFileLocation: Schema_optionalKey(SourceFileLocation),
  }).annotate({ identifier: "CopyStepDetails" }),
);

export type CopyStepDetails = {
  readonly Name?: WorkflowStepName;
  readonly DestinationFileLocation?: InputFileLocation;
  readonly OverwriteExisting?: OverwriteExisting;
  readonly SourceFileLocation?: SourceFileLocation;
};

export const DecryptStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(WorkflowStepName),
    Type: EncryptionType,
    SourceFileLocation: Schema_optionalKey(SourceFileLocation),
    OverwriteExisting: Schema_optionalKey(OverwriteExisting),
    DestinationFileLocation: InputFileLocation,
  }).annotate({ identifier: "DecryptStepDetails" }),
);

export type DecryptStepDetails = {
  readonly Name?: WorkflowStepName;
  readonly Type: EncryptionType;
  readonly SourceFileLocation?: SourceFileLocation;
  readonly OverwriteExisting?: OverwriteExisting;
  readonly DestinationFileLocation: InputFileLocation;
};

export const ListedExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionId: Schema_optionalKey(ExecutionId),
    InitialFileLocation: Schema_optionalKey(FileLocation),
    ServiceMetadata: Schema_optionalKey(ServiceMetadata),
    Status: Schema_optionalKey(ExecutionStatus),
  }).annotate({ identifier: "ListedExecution" }),
);

export type ListedExecution = {
  readonly ExecutionId?: ExecutionId;
  readonly InitialFileLocation?: FileLocation;
  readonly ServiceMetadata?: ServiceMetadata;
  readonly Status?: ExecutionStatus;
};

export const DescribedWebApp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    WebAppId: WebAppId,
    DescribedIdentityProviderDetails: Schema_optionalKey(
      DescribedWebAppIdentityProviderDetails,
    ),
    AccessEndpoint: Schema_optionalKey(WebAppAccessEndpoint),
    WebAppEndpoint: Schema_optionalKey(WebAppEndpoint),
    WebAppUnits: Schema_optionalKey(WebAppUnits),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    WebAppEndpointPolicy: Schema_optionalKey(WebAppEndpointPolicy),
    EndpointType: Schema_optionalKey(WebAppEndpointType),
    DescribedEndpointDetails: Schema_optionalKey(
      DescribedWebAppEndpointDetails,
    ),
  }).annotate({ identifier: "DescribedWebApp" }),
);

export type DescribedWebApp = {
  readonly Arn: Arn;
  readonly WebAppId: WebAppId;
  readonly DescribedIdentityProviderDetails?: DescribedWebAppIdentityProviderDetails;
  readonly AccessEndpoint?: WebAppAccessEndpoint;
  readonly WebAppEndpoint?: WebAppEndpoint;
  readonly WebAppUnits?: WebAppUnits;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly WebAppEndpointPolicy?: WebAppEndpointPolicy;
  readonly EndpointType?: WebAppEndpointType;
  readonly DescribedEndpointDetails?: DescribedWebAppEndpointDetails;
};

export const ExecutionResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Steps: Schema_optionalKey(
      Schema_Array(ExecutionStepResult).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
    OnExceptionSteps: Schema_optionalKey(
      Schema_Array(ExecutionStepResult).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "ExecutionResults" }),
);

export type ExecutionResults = {
  readonly Steps?: ReadonlyArray<ExecutionStepResult>;
  readonly OnExceptionSteps?: ReadonlyArray<ExecutionStepResult>;
};

export const DescribeConnectorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connector: DescribedConnector,
  }),
);

export type DescribeConnectorResponse = {
  readonly Connector: DescribedConnector;
};

export const DescribeServerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Server: DescribedServer,
  }),
);

export type DescribeServerResponse = {
  readonly Server: DescribedServer;
};

export const WorkflowStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(WorkflowStepType),
    CopyStepDetails: Schema_optionalKey(CopyStepDetails),
    CustomStepDetails: Schema_optionalKey(CustomStepDetails),
    DeleteStepDetails: Schema_optionalKey(DeleteStepDetails),
    TagStepDetails: Schema_optionalKey(TagStepDetails),
    DecryptStepDetails: Schema_optionalKey(DecryptStepDetails),
  }).annotate({ identifier: "WorkflowStep" }),
);

export type WorkflowStep = {
  readonly Type?: WorkflowStepType;
  readonly CopyStepDetails?: CopyStepDetails;
  readonly CustomStepDetails?: CustomStepDetails;
  readonly DeleteStepDetails?: DeleteStepDetails;
  readonly TagStepDetails?: TagStepDetails;
  readonly DecryptStepDetails?: DecryptStepDetails;
};

export const ListExecutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    WorkflowId: WorkflowId,
    Executions: Schema_Array(ListedExecution),
  }),
);

export type ListExecutionsResponse = {
  readonly NextToken?: NextToken;
  readonly WorkflowId: WorkflowId;
  readonly Executions: ReadonlyArray<ListedExecution>;
};

export const DescribeWebAppResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebApp: DescribedWebApp,
  }),
);

export type DescribeWebAppResponse = {
  readonly WebApp: DescribedWebApp;
};

export const DescribedExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionId: Schema_optionalKey(ExecutionId),
    InitialFileLocation: Schema_optionalKey(FileLocation),
    ServiceMetadata: Schema_optionalKey(ServiceMetadata),
    ExecutionRole: Schema_optionalKey(Role),
    LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
    PosixProfile: Schema_optionalKey(PosixProfile),
    Status: Schema_optionalKey(ExecutionStatus),
    Results: Schema_optionalKey(ExecutionResults),
  }).annotate({ identifier: "DescribedExecution" }),
);

export type DescribedExecution = {
  readonly ExecutionId?: ExecutionId;
  readonly InitialFileLocation?: FileLocation;
  readonly ServiceMetadata?: ServiceMetadata;
  readonly ExecutionRole?: Role;
  readonly LoggingConfiguration?: LoggingConfiguration;
  readonly PosixProfile?: PosixProfile;
  readonly Status?: ExecutionStatus;
  readonly Results?: ExecutionResults;
};

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(WorkflowDescription),
    Steps: Schema_Array(WorkflowStep).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(8),
    ),
    OnExceptionSteps: Schema_optionalKey(
      Schema_Array(WorkflowStep).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(8),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    StructuredLogDestinations: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
  }),
);

export type CreateWorkflowRequest = {
  readonly Description?: WorkflowDescription;
  readonly Steps: ReadonlyArray<WorkflowStep>;
  readonly OnExceptionSteps?: ReadonlyArray<WorkflowStep>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly StructuredLogDestinations?: ReadonlyArray<Arn>;
};

export const DescribedWorkflow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    Description: Schema_optionalKey(WorkflowDescription),
    Steps: Schema_optionalKey(
      Schema_Array(WorkflowStep).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(8),
      ),
    ),
    OnExceptionSteps: Schema_optionalKey(
      Schema_Array(WorkflowStep).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(8),
      ),
    ),
    WorkflowId: Schema_optionalKey(WorkflowId),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    StructuredLogDestinations: Schema_optionalKey(
      Schema_Array(Arn).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
  }).annotate({ identifier: "DescribedWorkflow" }),
);

export type DescribedWorkflow = {
  readonly Arn: Arn;
  readonly Description?: WorkflowDescription;
  readonly Steps?: ReadonlyArray<WorkflowStep>;
  readonly OnExceptionSteps?: ReadonlyArray<WorkflowStep>;
  readonly WorkflowId?: WorkflowId;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly StructuredLogDestinations?: ReadonlyArray<Arn>;
};

export const DescribeExecutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkflowId: WorkflowId,
    Execution: DescribedExecution,
  }),
);

export type DescribeExecutionResponse = {
  readonly WorkflowId: WorkflowId;
  readonly Execution: DescribedExecution;
};

export const DescribeWorkflowResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Workflow: DescribedWorkflow,
  }),
);

export type DescribeWorkflowResponse = {
  readonly Workflow: DescribedWorkflow;
};
