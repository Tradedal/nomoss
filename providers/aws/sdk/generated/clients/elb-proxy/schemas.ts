// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Date as Schema_Date,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:elasticloadbalancing:[a-z0-9-]+:[0-9]{12}:proxy\\/[a-zA-Z0-9-]+:[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:acm:[a-z0-9\\-]+:[0-9]{12}:certificate\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(^[a-zA-Z0-9]+$|^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]$)",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+\\.\\d+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[a-z-]+:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:kms:[a-z0-9-]+:[0-9]{12}:key\\/(mrk-)?[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-.+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-.+$", "u")),
);

export const AssociateCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      proxyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      certificateIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }),
);

export type AssociateCertificateRequest =
  typeof AssociateCertificateRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      quotaCode: optionalKey(Schema_String),
      resourceId: optionalKey(Schema_String),
      resourceType: optionalKey(Schema_String),
      serviceCode: optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const OperationNotPermittedException = AccessDeniedException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const DeleteProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    proxyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type DeleteProxyRequest = typeof DeleteProxyRequest.Type;

export const DisassociateCertificateRequest = AssociateCertificateRequest;

export type DisassociateCertificateRequest =
  typeof DisassociateCertificateRequest.Type;

export const GetProxyRequest = DeleteProxyRequest;

export type GetProxyRequest = typeof GetProxyRequest.Type;

export const GetProxyAttributesRequest = DeleteProxyRequest;

export type GetProxyAttributesRequest = typeof GetProxyAttributesRequest.Type;

export const GetProxyConfigurationContentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      proxyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      includeConfigFile: optionalKey(Schema_Boolean),
      includeConfigArchive: optionalKey(Schema_Boolean),
    }),
  );

export type GetProxyConfigurationContentsRequest =
  typeof GetProxyConfigurationContentsRequest.Type;

export const GetProxyUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    proxyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    updateIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_8,
    ),
  }),
);

export type GetProxyUpdateRequest = typeof GetProxyUpdateRequest.Type;

export const ListCertificateAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      proxyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListCertificateAssociationsRequest =
  typeof ListCertificateAssociationsRequest.Type;

export const ListProxiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }),
);

export type ListProxiesRequest = typeof ListProxiesRequest.Type;

export const ListProxyUpdatesRequest = ListCertificateAssociationsRequest;

export type ListProxyUpdatesRequest = typeof ListProxyUpdatesRequest.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const TagResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type TagResourceOutput = typeof TagResourceOutput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UntagResourceOutput = TagResourceOutput;

export type UntagResourceOutput = typeof UntagResourceOutput.Type;

export const PriorRequestNotCompletedException = AccessDeniedException;

export type PriorRequestNotCompletedException =
  typeof PriorRequestNotCompletedException.Type;

export const ProxyType = /* @__PURE__ */ initializeSchema(() =>
  Literal("envoy").annotate({ identifier: "ProxyType" }),
);

export type ProxyType = typeof ProxyType.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    value: Schema_String.check(isMaxCodePoints(2048)),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ConfigurationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configFileHash: optionalKey(Schema_String),
    configArchiveHash: optionalKey(Schema_String),
    configFileLastUpdatedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    configArchiveLastUpdatedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "ConfigurationMetadata" }),
);

export type ConfigurationMetadata = typeof ConfigurationMetadata.Type;

export const AttributeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    value: Schema_String.check(isMaxCodePoints(2048)),
    defaultValue: optionalKey(Schema_String.check(isMaxCodePoints(2048))),
  }).annotate({ identifier: "AttributeDetails" }),
);

export type AttributeDetails = typeof AttributeDetails.Type;

export const ConfigurationFile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationBytes: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }).annotate({ identifier: "ConfigurationFile" }),
);

export type ConfigurationFile = typeof ConfigurationFile.Type;

export const ConfigurationArchive = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationBytes: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }).annotate({ identifier: "ConfigurationArchive" }),
);

export type ConfigurationArchive = typeof ConfigurationArchive.Type;

export const ProxyStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("action-required"),
    Literal("active"),
    Literal("create-failed"),
    Literal("create-in-progress"),
    Literal("deleted"),
    Literal("delete-in-progress"),
    Literal("update-in-progress"),
    Literal("cancel-update-in-progress"),
  ]).annotate({ identifier: "ProxyStatusCode" }),
);

export type ProxyStatusCode = typeof ProxyStatusCode.Type;

export const ProxyStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_String,
    target: optionalKey(Schema_String),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ProxyStatusReason" }),
);

export type ProxyStatusReason = typeof ProxyStatusReason.Type;

export const ProxyUpdateValidationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("not-validated"),
      Literal("valid"),
      Literal("invalid"),
    ]).annotate({ identifier: "ProxyUpdateValidationStatus" }),
);

export type ProxyUpdateValidationStatus =
  typeof ProxyUpdateValidationStatus.Type;

export const ProxyUpdatePropagationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("in-progress"),
      Literal("complete"),
      Literal("skipped"),
      Literal("failed"),
      Literal("cancelled"),
    ]).annotate({ identifier: "ProxyUpdatePropagationStatus" }),
);

export type ProxyUpdatePropagationStatus =
  typeof ProxyUpdatePropagationStatus.Type;

export const ProxyUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Literal("update-proxy-configuration").annotate({
    identifier: "ProxyUpdateType",
  }),
);

export type ProxyUpdateType = typeof ProxyUpdateType.Type;

export const SubnetDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "SubnetDetails" }),
);

export type SubnetDetails = typeof SubnetDetails.Type;

export const SecurityGroupDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    securityGroupId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "SecurityGroupDetails" }),
);

export type SecurityGroupDetails = typeof SecurityGroupDetails.Type;

export const CertificateAssociationStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("associate-in-progress"),
      Literal("active"),
      Literal("associate-failed"),
      Literal("disassociate-in-progress"),
      Literal("disassociated"),
    ]).annotate({ identifier: "CertificateAssociationStatusCode" }),
  );

export type CertificateAssociationStatusCode =
  typeof CertificateAssociationStatusCode.Type;

export const CertificateAssociationStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      code: Schema_String,
      message: optionalKey(Schema_String),
    }).annotate({ identifier: "CertificateAssociationStatusReason" }),
  );

export type CertificateAssociationStatusReason =
  typeof CertificateAssociationStatusReason.Type;

export const SubnetAndZone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    zoneId: Schema_String,
    zoneName: optionalKey(Schema_String),
  }).annotate({ identifier: "SubnetAndZone" }),
);

export type SubnetAndZone = typeof SubnetAndZone.Type;

export const ProxyIpv4Addressability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("off"),
    Literal("internet-facing"),
    Literal("internal"),
  ]).annotate({ identifier: "ProxyIpv4Addressability" }),
);

export type ProxyIpv4Addressability = typeof ProxyIpv4Addressability.Type;

export const ProxyIpv6Addressability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("off"),
    Literal("internet-facing"),
    Literal("internal"),
  ]).annotate({ identifier: "ProxyIpv6Addressability" }),
);

export type ProxyIpv6Addressability = typeof ProxyIpv6Addressability.Type;

export const ListProxyVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ProxyType,
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }),
);

export type ListProxyVersionsRequest = typeof ListProxyVersionsRequest.Type;

export const ProxyVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ProxyType,
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "ProxyVersionSummary" }),
);

export type ProxyVersionSummary = typeof ProxyVersionSummary.Type;

export const UpdateProxyAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      proxyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      attributes: Schema_Array(Attribute),
    }),
);

export type UpdateProxyAttributesRequest =
  typeof UpdateProxyAttributesRequest.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(TagMap),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetProxyConfigurationContentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configurationFileContents: optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      configurationArchiveContents: optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      configurationMetadata: optionalKey(ConfigurationMetadata),
      customerKmsKeyArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type GetProxyConfigurationContentsResponse =
  typeof GetProxyConfigurationContentsResponse.Type;

export const UpdateProxyConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configurationMetadata: ConfigurationMetadata,
      updateId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
      customerKmsKeyArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type UpdateProxyConfigurationResponse =
  typeof UpdateProxyConfigurationResponse.Type;

export const ProxyConfigurationUpdateDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      newConfigurationMetadata: optionalKey(ConfigurationMetadata),
    }).annotate({ identifier: "ProxyConfigurationUpdateDetails" }),
);

export type ProxyConfigurationUpdateDetails =
  typeof ProxyConfigurationUpdateDetails.Type;

export const GetProxyAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(Schema_Array(AttributeDetails)),
  }),
);

export type GetProxyAttributesResponse = typeof GetProxyAttributesResponse.Type;

export const UpdateProxyAttributesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attributes: Schema_Array(AttributeDetails),
    }),
);

export type UpdateProxyAttributesResponse =
  typeof UpdateProxyAttributesResponse.Type;

export const UpdateProxyConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      proxyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      configurationFile: optionalKey(ConfigurationFile),
      configurationArchive: optionalKey(ConfigurationArchive),
      resetConfigurationArchive: optionalKey(Schema_Boolean),
      customerKmsKeyArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
      resetCustomerKmsKeyArn: optionalKey(Schema_Boolean),
    }),
);

export type UpdateProxyConfigurationRequest =
  typeof UpdateProxyConfigurationRequest.Type;

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationFile: optionalKey(ConfigurationFile),
    configurationArchive: optionalKey(ConfigurationArchive),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = typeof ProxyConfiguration.Type;

export const ProxyStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: ProxyStatusCode,
    reasons: Schema_Array(ProxyStatusReason),
  }).annotate({ identifier: "ProxyStatus" }),
);

export type ProxyStatus = typeof ProxyStatus.Type;

export const ProxyUpdateState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    validationStatus: ProxyUpdateValidationStatus,
    propagationStatus: ProxyUpdatePropagationStatus,
    reasons: optionalKey(
      Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(2048))),
    ),
  }).annotate({ identifier: "ProxyUpdateState" }),
);

export type ProxyUpdateState = typeof ProxyUpdateState.Type;

export const ProxyUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_8,
    ),
    type: ProxyUpdateType,
    validationStatus: ProxyUpdateValidationStatus,
    propagationStatus: ProxyUpdatePropagationStatus,
    submittedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    validatedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    completedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "ProxyUpdateSummary" }),
);

export type ProxyUpdateSummary = typeof ProxyUpdateSummary.Type;

export const UpdateProxyVpcConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subnets: optionalKey(Schema_Array(SubnetDetails).check(isMinLength(1))),
      securityGroups: optionalKey(
        Schema_Array(SecurityGroupDetails).check(isMinLength(1)),
      ),
    }).annotate({ identifier: "UpdateProxyVpcConfiguration" }),
);

export type UpdateProxyVpcConfiguration =
  typeof UpdateProxyVpcConfiguration.Type;

export const ProxyVpcUserConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnets: Schema_Array(SubnetDetails).check(isMinLength(1)),
    securityGroups: Schema_Array(SecurityGroupDetails).check(isMinLength(1)),
  }).annotate({ identifier: "ProxyVpcUserConfiguration" }),
);

export type ProxyVpcUserConfiguration = typeof ProxyVpcUserConfiguration.Type;

export const CertificateAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      code: CertificateAssociationStatusCode,
      reasons: Schema_Array(CertificateAssociationStatusReason),
    }).annotate({ identifier: "CertificateAssociationStatus" }),
);

export type CertificateAssociationStatus =
  typeof CertificateAssociationStatus.Type;

export const ProxyVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcId: optionalKey(Schema_String),
    availabilityZones: Schema_Array(SubnetAndZone),
    securityGroups: Schema_Array(SecurityGroupDetails).check(isMinLength(1)),
  }).annotate({ identifier: "ProxyVpcConfiguration" }),
);

export type ProxyVpcConfiguration = typeof ProxyVpcConfiguration.Type;

export const ProxyIpAddressingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ipv4Addressability: ProxyIpv4Addressability,
      ipv6Addressability: ProxyIpv6Addressability,
    }).annotate({ identifier: "ProxyIpAddressingConfiguration" }),
);

export type ProxyIpAddressingConfiguration =
  typeof ProxyIpAddressingConfiguration.Type;

export const ListProxyVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ProxyVersionSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }),
);

export type ListProxyVersionsResponse = typeof ListProxyVersionsResponse.Type;

export const ProxyUpdateDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        configuration: ProxyConfigurationUpdateDetails,
      }).annotate({ title: "configuration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProxyUpdateDetails" }),
);

export type ProxyUpdateDetails = typeof ProxyUpdateDetails.Type;

export const DeleteProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    status: optionalKey(ProxyStatus),
  }),
);

export type DeleteProxyResponse = typeof DeleteProxyResponse.Type;

export const ProxySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32), schemaPattern_3),
    ),
    type: optionalKey(ProxyType),
    dnsName: optionalKey(Schema_String),
    vpcId: optionalKey(Schema_String),
    status: optionalKey(ProxyStatus),
    createdAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "ProxySummary" }),
);

export type ProxySummary = typeof ProxySummary.Type;

export const ListProxyUpdatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ProxyUpdateSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }),
);

export type ListProxyUpdatesResponse = typeof ListProxyUpdatesResponse.Type;

export const UpdateProxyNetworkConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      proxyIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      vpcConfiguration: UpdateProxyVpcConfiguration,
    }),
  );

export type UpdateProxyNetworkConfigurationRequest =
  typeof UpdateProxyNetworkConfigurationRequest.Type;

export const CertificateAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_2,
    ),
    status: CertificateAssociationStatus,
    createdAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "CertificateAssociation" }),
);

export type CertificateAssociation = typeof CertificateAssociation.Type;

export const ProxyIpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipAddressingConfiguration: ProxyIpAddressingConfiguration,
  }).annotate({ identifier: "ProxyIpConfiguration" }),
);

export type ProxyIpConfiguration = typeof ProxyIpConfiguration.Type;

export const GetProxyUpdateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    proxyArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    updateId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_8,
    ),
    state: ProxyUpdateState,
    details: ProxyUpdateDetails,
    submittedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    validatedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    completedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type GetProxyUpdateResponse = typeof GetProxyUpdateResponse.Type;

export const ListProxiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ProxySummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }),
);

export type ListProxiesResponse = typeof ListProxiesResponse.Type;

export const AssociateCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      certificateAssociation: CertificateAssociation,
    }),
);

export type AssociateCertificateResponse =
  typeof AssociateCertificateResponse.Type;

export const DisassociateCertificateResponse = AssociateCertificateResponse;

export type DisassociateCertificateResponse =
  typeof DisassociateCertificateResponse.Type;

export const ListCertificateAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(CertificateAssociation),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListCertificateAssociationsResponse =
  typeof ListCertificateAssociationsResponse.Type;

export const ProxyNetworkUserConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ipConfiguration: ProxyIpConfiguration,
      vpcConfiguration: ProxyVpcUserConfiguration,
    }).annotate({ identifier: "ProxyNetworkUserConfiguration" }),
);

export type ProxyNetworkUserConfiguration =
  typeof ProxyNetworkUserConfiguration.Type;

export const ProxyNetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipConfiguration: ProxyIpConfiguration,
    vpcConfiguration: ProxyVpcConfiguration,
  }).annotate({ identifier: "ProxyNetworkConfiguration" }),
);

export type ProxyNetworkConfiguration = typeof ProxyNetworkConfiguration.Type;

export const CreateProxyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_3,
    ),
    type: ProxyType,
    proxyVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    configuration: ProxyConfiguration,
    networkConfiguration: ProxyNetworkUserConfiguration,
    attributes: optionalKey(Schema_Array(Attribute)),
    customerKmsKeyArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
    ),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateProxyRequest = typeof CreateProxyRequest.Type;

export const CreateProxyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32), schemaPattern_3),
    ),
    type: optionalKey(ProxyType),
    proxyVersion: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_4),
    ),
    dnsName: optionalKey(Schema_String),
    roleArn: optionalKey(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    ),
    networkConfiguration: optionalKey(ProxyNetworkConfiguration),
    status: optionalKey(ProxyStatus),
    configurationMetadata: optionalKey(ConfigurationMetadata),
    createdAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    customerKmsKeyArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
    ),
  }),
);

export type CreateProxyResponse = typeof CreateProxyResponse.Type;

export const GetProxyResponse = CreateProxyResponse;

export type GetProxyResponse = typeof GetProxyResponse.Type;

export const UpdateProxyNetworkConfigurationResponse = CreateProxyResponse;

export type UpdateProxyNetworkConfigurationResponse =
  typeof UpdateProxyNetworkConfigurationResponse.Type;
