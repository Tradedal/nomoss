// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^d-[0-9a-f]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:acm-pca:[\\w-]+:[0-9]+:certificate-authority\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:directory-registration\\/d-[0-9a-f]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!^\\s+$)((?![\\x5c'\\x2b,;<=>#\\x22])([\\x20-\\x7E]))+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:pca-connector-ad:[\\w-]+:[0-9]+:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\\/template\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^S-[0-9]-([0-9]+-){1,14}[0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}==|[A-Za-z0-9_-]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?:sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-2])\\.([0-9]|([0-3][0-9]))(\\.([0-9]+)){0,126}$",
      "u",
    ),
  ),
);

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      ResourceId: Schema_String,
      ResourceType: Schema_String,
      ServiceCode: Schema_String,
      QuotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ServiceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    QuotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateDirectoryRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryRegistrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateDirectoryRegistrationResponseContent =
  typeof CreateDirectoryRegistrationResponseContent.Type;

export const CreateServicePrincipalNameRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryRegistrationArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_5,
      ),
      ConnectorArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_4,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateServicePrincipalNameRequest =
  typeof CreateServicePrincipalNameRequest.Type;

export const CreateTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type CreateTemplateResponseContent =
  typeof CreateTemplateResponseContent.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorArn: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_4,
    ),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const DeleteDirectoryRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryRegistrationArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_5,
      ),
    }),
  );

export type DeleteDirectoryRegistrationRequest =
  typeof DeleteDirectoryRegistrationRequest.Type;

export const DeleteServicePrincipalNameRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryRegistrationArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_5,
      ),
      ConnectorArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteServicePrincipalNameRequest =
  typeof DeleteServicePrincipalNameRequest.Type;

export const DeleteTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_7,
    ),
  }),
);

export type DeleteTemplateRequest = typeof DeleteTemplateRequest.Type;

export const DeleteTemplateGroupAccessControlEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_7,
      ),
      GroupSecurityIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
    }),
  );

export type DeleteTemplateGroupAccessControlEntryRequest =
  typeof DeleteTemplateGroupAccessControlEntryRequest.Type;

export const GetConnectorRequest = DeleteConnectorRequest;

export type GetConnectorRequest = typeof GetConnectorRequest.Type;

export const GetDirectoryRegistrationRequest =
  DeleteDirectoryRegistrationRequest;

export type GetDirectoryRegistrationRequest =
  typeof GetDirectoryRegistrationRequest.Type;

export const GetServicePrincipalNameRequest = DeleteServicePrincipalNameRequest;

export type GetServicePrincipalNameRequest =
  typeof GetServicePrincipalNameRequest.Type;

export const GetTemplateRequest = DeleteTemplateRequest;

export type GetTemplateRequest = typeof GetTemplateRequest.Type;

export const GetTemplateGroupAccessControlEntryRequest =
  DeleteTemplateGroupAccessControlEntryRequest;

export type GetTemplateGroupAccessControlEntryRequest =
  typeof GetTemplateGroupAccessControlEntryRequest.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListDirectoryRegistrationsRequest = ListConnectorsRequest;

export type ListDirectoryRegistrationsRequest =
  typeof ListDirectoryRegistrationsRequest.Type;

export const ListServicePrincipalNamesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      DirectoryRegistrationArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_5,
      ),
    }),
  );

export type ListServicePrincipalNamesRequest =
  typeof ListServicePrincipalNamesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTemplateGroupAccessControlEntriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      TemplateArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_7,
      ),
    }),
  );

export type ListTemplateGroupAccessControlEntriesRequest =
  typeof ListTemplateGroupAccessControlEntriesRequest.Type;

export const ListTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    ConnectorArn: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_4,
    ),
  }),
);

export type ListTemplatesRequest = typeof ListTemplatesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const AccessRight = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessRight" }),
);

export type AccessRight = typeof AccessRight.Type;

export const ConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorStatus" }),
);

export type ConnectorStatus = typeof ConnectorStatus.Type;

export const ConnectorStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorStatusReason" }),
);

export type ConnectorStatusReason = typeof ConnectorStatusReason.Type;

export const DirectoryRegistrationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DirectoryRegistrationStatus" }),
);

export type DirectoryRegistrationStatus =
  typeof DirectoryRegistrationStatus.Type;

export const DirectoryRegistrationStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DirectoryRegistrationStatusReason" }),
  );

export type DirectoryRegistrationStatusReason =
  typeof DirectoryRegistrationStatusReason.Type;

export const ServicePrincipalNameStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServicePrincipalNameStatus" }),
);

export type ServicePrincipalNameStatus = typeof ServicePrincipalNameStatus.Type;

export const ServicePrincipalNameStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ServicePrincipalNameStatusReason" }),
  );

export type ServicePrincipalNameStatusReason =
  typeof ServicePrincipalNameStatusReason.Type;

export const TemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateStatus" }),
);

export type TemplateStatus = typeof TemplateStatus.Type;

export const TemplateRevision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MajorRevision: Schema_Number.check(Schema_isFinite()),
    MinorRevision: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "TemplateRevision" }),
);

export type TemplateRevision = typeof TemplateRevision.Type;

export const EnrollmentFlagsV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeSymmetricAlgorithms: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    UserInteractionRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RemoveInvalidCertificateFromPersonalStore: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NoSecurityExtension: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EnableKeyReuseOnNtTokenKeysetStorageFull: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "EnrollmentFlagsV2" }),
);

export type EnrollmentFlagsV2 = typeof EnrollmentFlagsV2.Type;

export const SubjectNameFlagsV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SanRequireDomainDns: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireSpn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireDirectoryGuid: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SanRequireUpn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireEmail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireDns: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireDnsAsCn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireEmail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireCommonName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireDirectoryPath: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SubjectNameFlagsV2" }),
);

export type SubjectNameFlagsV2 = typeof SubjectNameFlagsV2.Type;

export const GeneralFlagsV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoEnrollment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MachineType: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GeneralFlagsV2" }),
);

export type GeneralFlagsV2 = typeof GeneralFlagsV2.Type;

export const EnrollmentFlagsV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeSymmetricAlgorithms: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    UserInteractionRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RemoveInvalidCertificateFromPersonalStore: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NoSecurityExtension: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EnableKeyReuseOnNtTokenKeysetStorageFull: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "EnrollmentFlagsV3" }),
);

export type EnrollmentFlagsV3 = typeof EnrollmentFlagsV3.Type;

export const SubjectNameFlagsV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SanRequireDomainDns: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireSpn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireDirectoryGuid: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SanRequireUpn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireEmail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireDns: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireDnsAsCn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireEmail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireCommonName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireDirectoryPath: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SubjectNameFlagsV3" }),
);

export type SubjectNameFlagsV3 = typeof SubjectNameFlagsV3.Type;

export const GeneralFlagsV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoEnrollment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MachineType: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GeneralFlagsV3" }),
);

export type GeneralFlagsV3 = typeof GeneralFlagsV3.Type;

export const HashAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HashAlgorithm" }),
);

export type HashAlgorithm = typeof HashAlgorithm.Type;

export const EnrollmentFlagsV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeSymmetricAlgorithms: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    UserInteractionRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RemoveInvalidCertificateFromPersonalStore: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NoSecurityExtension: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EnableKeyReuseOnNtTokenKeysetStorageFull: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "EnrollmentFlagsV4" }),
);

export type EnrollmentFlagsV4 = typeof EnrollmentFlagsV4.Type;

export const SubjectNameFlagsV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SanRequireDomainDns: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireSpn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireDirectoryGuid: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SanRequireUpn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireEmail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    SanRequireDns: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireDnsAsCn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireEmail: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireCommonName: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RequireDirectoryPath: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SubjectNameFlagsV4" }),
);

export type SubjectNameFlagsV4 = typeof SubjectNameFlagsV4.Type;

export const GeneralFlagsV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutoEnrollment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MachineType: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GeneralFlagsV4" }),
);

export type GeneralFlagsV4 = typeof GeneralFlagsV4.Type;

export const KeySpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeySpec" }),
);

export type KeySpec = typeof KeySpec.Type;

export const ClientCompatibilityV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientCompatibilityV2" }),
);

export type ClientCompatibilityV2 = typeof ClientCompatibilityV2.Type;

export const PrivateKeyAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateKeyAlgorithm" }),
);

export type PrivateKeyAlgorithm = typeof PrivateKeyAlgorithm.Type;

export const ClientCompatibilityV3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientCompatibilityV3" }),
);

export type ClientCompatibilityV3 = typeof ClientCompatibilityV3.Type;

export const ClientCompatibilityV4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientCompatibilityV4" }),
);

export type ClientCompatibilityV4 = typeof ClientCompatibilityV4.Type;

export const ValidityPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidityPeriodType" }),
);

export type ValidityPeriodType = typeof ValidityPeriodType.Type;

export const KeyUsageFlags = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DigitalSignature: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    NonRepudiation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KeyEncipherment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    DataEncipherment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KeyAgreement: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "KeyUsageFlags" }),
);

export type KeyUsageFlags = typeof KeyUsageFlags.Type;

export const KeyUsagePropertyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeyUsagePropertyType" }),
);

export type KeyUsagePropertyType = typeof KeyUsagePropertyType.Type;

export const KeyUsagePropertyFlags = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Decrypt: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KeyAgreement: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Sign: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "KeyUsagePropertyFlags" }),
);

export type KeyUsagePropertyFlags = typeof KeyUsagePropertyFlags.Type;

export const ApplicationPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationPolicyType" }),
);

export type ApplicationPolicyType = typeof ApplicationPolicyType.Type;

export const CreateDirectoryRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryId: Schema_String.check(schemaPattern),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateDirectoryRegistrationRequest =
  typeof CreateDirectoryRegistrationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const VpcInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
    SecurityGroupIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(11),
        isMaxCodePoints(20),
        schemaPattern_11,
      ),
    ).check(
      isMinLength(1),
      isMaxLength(4),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "VpcInformation" }),
);

export type VpcInformation = typeof VpcInformation.Type;

export const AccessRights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enroll: optionalKey(optionalRestJsonMember(AccessRight)),
    AutoEnroll: optionalKey(optionalRestJsonMember(AccessRight)),
  }).annotate({ identifier: "AccessRights" }),
);

export type AccessRights = typeof AccessRights.Type;

export const DirectoryRegistration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_5,
        ),
      ),
    ),
    DirectoryId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: optionalKey(optionalRestJsonMember(DirectoryRegistrationStatus)),
    StatusReason: optionalKey(
      optionalRestJsonMember(DirectoryRegistrationStatusReason),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DirectoryRegistration" }),
);

export type DirectoryRegistration = typeof DirectoryRegistration.Type;

export const DirectoryRegistrationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_5,
          ),
        ),
      ),
      DirectoryId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Status: optionalKey(optionalRestJsonMember(DirectoryRegistrationStatus)),
      StatusReason: optionalKey(
        optionalRestJsonMember(DirectoryRegistrationStatusReason),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DirectoryRegistrationSummary" }),
);

export type DirectoryRegistrationSummary =
  typeof DirectoryRegistrationSummary.Type;

export const ServicePrincipalName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryRegistrationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ServicePrincipalNameStatus)),
    StatusReason: optionalKey(
      optionalRestJsonMember(ServicePrincipalNameStatusReason),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServicePrincipalName" }),
);

export type ServicePrincipalName = typeof ServicePrincipalName.Type;

export const ServicePrincipalNameSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DirectoryRegistrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_5,
          ),
        ),
      ),
      ConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_4,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ServicePrincipalNameStatus)),
      StatusReason: optionalKey(
        optionalRestJsonMember(ServicePrincipalNameStatusReason),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ServicePrincipalNameSummary" }),
);

export type ServicePrincipalNameSummary =
  typeof ServicePrincipalNameSummary.Type;

export const PrivateKeyAttributesV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimalKeyLength: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    KeySpec: KeySpec,
    CryptoProviders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "PrivateKeyAttributesV2" }),
);

export type PrivateKeyAttributesV2 = typeof PrivateKeyAttributesV2.Type;

export const PrivateKeyFlagsV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportableKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    StrongKeyProtectionRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ClientVersion: ClientCompatibilityV2,
  }).annotate({ identifier: "PrivateKeyFlagsV2" }),
);

export type PrivateKeyFlagsV2 = typeof PrivateKeyFlagsV2.Type;

export const PrivateKeyFlagsV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportableKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    StrongKeyProtectionRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RequireAlternateSignatureAlgorithm: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ClientVersion: ClientCompatibilityV3,
  }).annotate({ identifier: "PrivateKeyFlagsV3" }),
);

export type PrivateKeyFlagsV3 = typeof PrivateKeyFlagsV3.Type;

export const PrivateKeyFlagsV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportableKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    StrongKeyProtectionRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RequireAlternateSignatureAlgorithm: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RequireSameKeyRenewal: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UseLegacyProvider: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ClientVersion: ClientCompatibilityV4,
  }).annotate({ identifier: "PrivateKeyFlagsV4" }),
);

export type PrivateKeyFlagsV4 = typeof PrivateKeyFlagsV4.Type;

export const ValidityPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PeriodType: ValidityPeriodType,
    Period: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(8766000).annotate({
        expected: "a value less than or equal to 8766000",
      }),
    ),
  }).annotate({ identifier: "ValidityPeriod" }),
);

export type ValidityPeriod = typeof ValidityPeriod.Type;

export const KeyUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Critical: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UsageFlags: KeyUsageFlags,
  }).annotate({ identifier: "KeyUsage" }),
);

export type KeyUsage = typeof KeyUsage.Type;

export const KeyUsageProperty = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PropertyType: KeyUsagePropertyType,
      }).annotate({ title: "PropertyType" }),
      Struct({
        PropertyFlags: KeyUsagePropertyFlags,
      }).annotate({ title: "PropertyFlags" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "KeyUsageProperty" }),
);

export type KeyUsageProperty = typeof KeyUsageProperty.Type;

export const ApplicationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PolicyType: ApplicationPolicyType,
      }).annotate({ title: "PolicyType" }),
      Struct({
        PolicyObjectIdentifier: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_12,
        ),
      }).annotate({ title: "PolicyObjectIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApplicationPolicy" }),
);

export type ApplicationPolicy = typeof ApplicationPolicy.Type;

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DirectoryId: Schema_String.check(schemaPattern),
    CertificateAuthorityArn: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_2,
    ),
    VpcInformation: VpcInformation,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
    CertificateAuthorityArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
    CertificateEnrollmentPolicyServerEndpoint: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DirectoryId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VpcInformation: optionalKey(optionalRestJsonMember(VpcInformation)),
    Status: optionalKey(optionalRestJsonMember(ConnectorStatus)),
    StatusReason: optionalKey(optionalRestJsonMember(ConnectorStatusReason)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const ConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
    CertificateAuthorityArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
    CertificateEnrollmentPolicyServerEndpoint: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    DirectoryId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VpcInformation: optionalKey(optionalRestJsonMember(VpcInformation)),
    Status: optionalKey(optionalRestJsonMember(ConnectorStatus)),
    StatusReason: optionalKey(optionalRestJsonMember(ConnectorStatusReason)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConnectorSummary" }),
);

export type ConnectorSummary = typeof ConnectorSummary.Type;

export const CreateTemplateGroupAccessControlEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_7,
      ),
      GroupSecurityIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
      GroupDisplayName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
      AccessRights: AccessRights,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateTemplateGroupAccessControlEntryRequest =
  typeof CreateTemplateGroupAccessControlEntryRequest.Type;

export const UpdateTemplateGroupAccessControlEntryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateArn: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(200),
        schemaPattern_7,
      ),
      GroupSecurityIdentifier: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
      GroupDisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      AccessRights: optionalKey(optionalRestJsonMember(AccessRights)),
    }),
  );

export type UpdateTemplateGroupAccessControlEntryRequest =
  typeof UpdateTemplateGroupAccessControlEntryRequest.Type;

export const AccessControlEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupDisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    GroupSecurityIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    AccessRights: optionalKey(optionalRestJsonMember(AccessRights)),
    TemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_7,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccessControlEntry" }),
);

export type AccessControlEntry = typeof AccessControlEntry.Type;

export const AccessControlEntrySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupDisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    GroupSecurityIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    AccessRights: optionalKey(optionalRestJsonMember(AccessRights)),
    TemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_7,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccessControlEntrySummary" }),
);

export type AccessControlEntrySummary = typeof AccessControlEntrySummary.Type;

export const GetDirectoryRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryRegistration: optionalKey(
        optionalRestJsonMember(DirectoryRegistration),
      ),
    }),
  );

export type GetDirectoryRegistrationResponseContent =
  typeof GetDirectoryRegistrationResponseContent.Type;

export const ListDirectoryRegistrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DirectoryRegistrations: optionalKey(
        optionalRestJsonMember(Schema_Array(DirectoryRegistrationSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListDirectoryRegistrationsResponseContent =
  typeof ListDirectoryRegistrationsResponseContent.Type;

export const GetServicePrincipalNameResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServicePrincipalName: optionalKey(
        optionalRestJsonMember(ServicePrincipalName),
      ),
    }),
  );

export type GetServicePrincipalNameResponseContent =
  typeof GetServicePrincipalNameResponseContent.Type;

export const ListServicePrincipalNamesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServicePrincipalNames: optionalKey(
        optionalRestJsonMember(Schema_Array(ServicePrincipalNameSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListServicePrincipalNamesResponseContent =
  typeof ListServicePrincipalNamesResponseContent.Type;

export const CertificateValidity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValidityPeriod: ValidityPeriod,
    RenewalPeriod: ValidityPeriod,
  }).annotate({ identifier: "CertificateValidity" }),
);

export type CertificateValidity = typeof CertificateValidity.Type;

export const PrivateKeyAttributesV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimalKeyLength: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    KeySpec: KeySpec,
    CryptoProviders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    KeyUsageProperty: KeyUsageProperty,
    Algorithm: PrivateKeyAlgorithm,
  }).annotate({ identifier: "PrivateKeyAttributesV3" }),
);

export type PrivateKeyAttributesV3 = typeof PrivateKeyAttributesV3.Type;

export const PrivateKeyAttributesV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimalKeyLength: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    KeySpec: KeySpec,
    CryptoProviders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    KeyUsageProperty: optionalKey(optionalRestJsonMember(KeyUsageProperty)),
    Algorithm: optionalKey(optionalRestJsonMember(PrivateKeyAlgorithm)),
  }).annotate({ identifier: "PrivateKeyAttributesV4" }),
);

export type PrivateKeyAttributesV4 = typeof PrivateKeyAttributesV4.Type;

export const ApplicationPolicies = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Critical: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Policies: Schema_Array(ApplicationPolicy).check(
      isMinLength(1),
      isMaxLength(100),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "ApplicationPolicies" }),
);

export type ApplicationPolicies = typeof ApplicationPolicies.Type;

export const GetConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Connector: optionalKey(optionalRestJsonMember(Connector)),
    }),
);

export type GetConnectorResponseContent =
  typeof GetConnectorResponseContent.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Connectors: optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const GetTemplateGroupAccessControlEntryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessControlEntry: optionalKey(
        optionalRestJsonMember(AccessControlEntry),
      ),
    }),
  );

export type GetTemplateGroupAccessControlEntryResponseContent =
  typeof GetTemplateGroupAccessControlEntryResponseContent.Type;

export const ListTemplateGroupAccessControlEntriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessControlEntries: optionalKey(
        optionalRestJsonMember(Schema_Array(AccessControlEntrySummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListTemplateGroupAccessControlEntriesResponseContent =
  typeof ListTemplateGroupAccessControlEntriesResponseContent.Type;

export const ExtensionsV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyUsage: KeyUsage,
    ApplicationPolicies: optionalKey(
      optionalRestJsonMember(ApplicationPolicies),
    ),
  }).annotate({ identifier: "ExtensionsV2" }),
);

export type ExtensionsV2 = typeof ExtensionsV2.Type;

export const ExtensionsV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyUsage: KeyUsage,
    ApplicationPolicies: optionalKey(
      optionalRestJsonMember(ApplicationPolicies),
    ),
  }).annotate({ identifier: "ExtensionsV3" }),
);

export type ExtensionsV3 = typeof ExtensionsV3.Type;

export const ExtensionsV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyUsage: KeyUsage,
    ApplicationPolicies: optionalKey(
      optionalRestJsonMember(ApplicationPolicies),
    ),
  }).annotate({ identifier: "ExtensionsV4" }),
);

export type ExtensionsV4 = typeof ExtensionsV4.Type;

export const TemplateV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateValidity: CertificateValidity,
    SupersededTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    PrivateKeyAttributes: PrivateKeyAttributesV2,
    PrivateKeyFlags: PrivateKeyFlagsV2,
    EnrollmentFlags: EnrollmentFlagsV2,
    SubjectNameFlags: SubjectNameFlagsV2,
    GeneralFlags: GeneralFlagsV2,
    Extensions: ExtensionsV2,
  }).annotate({ identifier: "TemplateV2" }),
);

export type TemplateV2 = typeof TemplateV2.Type;

export const TemplateV3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateValidity: CertificateValidity,
    SupersededTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    PrivateKeyAttributes: PrivateKeyAttributesV3,
    PrivateKeyFlags: PrivateKeyFlagsV3,
    EnrollmentFlags: EnrollmentFlagsV3,
    SubjectNameFlags: SubjectNameFlagsV3,
    GeneralFlags: GeneralFlagsV3,
    HashAlgorithm: HashAlgorithm,
    Extensions: ExtensionsV3,
  }).annotate({ identifier: "TemplateV3" }),
);

export type TemplateV3 = typeof TemplateV3.Type;

export const TemplateV4 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateValidity: CertificateValidity,
    SupersededTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ).check(
          isMinLength(1),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    PrivateKeyAttributes: PrivateKeyAttributesV4,
    PrivateKeyFlags: PrivateKeyFlagsV4,
    EnrollmentFlags: EnrollmentFlagsV4,
    SubjectNameFlags: SubjectNameFlagsV4,
    GeneralFlags: GeneralFlagsV4,
    HashAlgorithm: optionalKey(optionalRestJsonMember(HashAlgorithm)),
    Extensions: ExtensionsV4,
  }).annotate({ identifier: "TemplateV4" }),
);

export type TemplateV4 = typeof TemplateV4.Type;

export const TemplateDefinition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        TemplateV2: TemplateV2,
      }).annotate({ title: "TemplateV2" }),
      Struct({
        TemplateV3: TemplateV3,
      }).annotate({ title: "TemplateV3" }),
      Struct({
        TemplateV4: TemplateV4,
      }).annotate({ title: "TemplateV4" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TemplateDefinition" }),
);

export type TemplateDefinition = typeof TemplateDefinition.Type;

export const CreateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorArn: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_4,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    Definition: TemplateDefinition,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateTemplateRequest = typeof CreateTemplateRequest.Type;

export const UpdateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(200),
      schemaPattern_7,
    ),
    Definition: optionalKey(optionalRestJsonMember(TemplateDefinition)),
    ReenrollAllCertificateHolders: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateTemplateRequest = typeof UpdateTemplateRequest.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_7,
        ),
      ),
    ),
    ConnectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
    Definition: optionalKey(optionalRestJsonMember(TemplateDefinition)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    ObjectIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_12,
        ),
      ),
    ),
    PolicySchema: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Status: optionalKey(optionalRestJsonMember(TemplateStatus)),
    Revision: optionalKey(optionalRestJsonMember(TemplateRevision)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_7,
        ),
      ),
    ),
    ConnectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
    Definition: optionalKey(optionalRestJsonMember(TemplateDefinition)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    ObjectIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_12,
        ),
      ),
    ),
    PolicySchema: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Status: optionalKey(optionalRestJsonMember(TemplateStatus)),
    Revision: optionalKey(optionalRestJsonMember(TemplateRevision)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = typeof TemplateSummary.Type;

export const GetTemplateResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Template: optionalKey(optionalRestJsonMember(Template)),
  }),
);

export type GetTemplateResponseContent = typeof GetTemplateResponseContent.Type;

export const ListTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Templates: optionalKey(
        optionalRestJsonMember(Schema_Array(TemplateSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListTemplatesResponseContent =
  typeof ListTemplatesResponseContent.Type;
