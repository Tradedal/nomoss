// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/)?[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12,16}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:[a-zA-Z0-9-]+:[a-z0-9-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-:]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.:/-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:.*$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

export const CreateRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
);

export type CreateRegistryResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type DeleteRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const DeleteRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }),
);

export type DeleteRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const GetRegistryRequest = DeleteRegistryRequest;

export type GetRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const GetRegistryRecordRequest = DeleteRegistryRecordRequest;

export type GetRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const SubmitRegistryRecordForApprovalRequest =
  DeleteRegistryRecordRequest;

export type SubmitRegistryRecordForApprovalRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly kmsKeyArn: typeof Schema_String.Type;
};

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_13,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ValidationExceptionReason: Schema_Codec<ValidationExceptionReason> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
  );

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof Schema_String.Type;

export const RegistryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordStatus" }),
);

export type RegistryRecordStatus = typeof Schema_String.Type;

export const RegistryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryStatus" }),
);

export type RegistryStatus = typeof Schema_String.Type;

export const CustomMetadataSchemaComplianceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CustomMetadataSchemaComplianceStatus",
    }),
  );

export type CustomMetadataSchemaComplianceStatus = typeof Schema_String.Type;

export const ResourceTagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_13,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "ResourceTagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const UpdatedDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedDescription" }),
);

export type UpdatedDescription = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const UpdatedDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "UpdatedDisplayName" }),
);

export type UpdatedDisplayName = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const UpdatedCustomMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }).annotate({ identifier: "UpdatedCustomMetadataMap" }),
);

export type UpdatedCustomMetadataMap = {
  readonly optionalValue?: typeof Schema_Json.Type;
};

export const RegistryAuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryAuthorizerType" }),
);

export type RegistryAuthorizerType = typeof Schema_String.Type;

export const AutoApprovalRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoApprovalRule" }),
);

export type AutoApprovalRule = typeof Schema_String.Type;

export const AutoDetectionScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoDetectionScope" }),
);

export type AutoDetectionScope = typeof Schema_String.Type;

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly data?: typeof Schema_String.Type;
};

export const ProvenanceRelation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvenanceRelation" }),
);

export type ProvenanceRelation = typeof Schema_String.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof Schema_String.Type;

export const AutoDetectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoDetectionStatus" }),
);

export type AutoDetectionStatus = typeof Schema_String.Type;

export const RegistryFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryFilterName" }),
);

export type RegistryFilterName = typeof Schema_String.Type;

export const RegistryRecordFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordFilterName" }),
);

export type RegistryRecordFilterName = typeof Schema_String.Type;

export const McpToolsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "McpToolsDescriptor" }),
);

export type McpToolsDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
};

export const WorkloadIdentityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workloadIdentityArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WorkloadIdentityDetails" }),
);

export type WorkloadIdentityDetails = {
  readonly workloadIdentityArn: typeof Schema_String.Type;
};

export const AgentCoreGatewayProtocolType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AgentCoreGatewayProtocolType" }),
);

export type AgentCoreGatewayProtocolType = typeof Schema_String.Type;

export const InboundTokenClaimValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InboundTokenClaimValueType" }),
);

export type InboundTokenClaimValueType = typeof Schema_String.Type;

export const SelfManagedLatticeResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        resourceConfigurationIdentifier: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      }).annotate({ title: "resourceConfigurationIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SelfManagedLatticeResource" }),
);

export type SelfManagedLatticeResource = {
  readonly resourceConfigurationIdentifier: typeof Schema_String.Type;
};

export const AgentCoreRuntimeServerProtocol = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AgentCoreRuntimeServerProtocol" }),
);

export type AgentCoreRuntimeServerProtocol = typeof Schema_String.Type;

export const UpdatedDescriptorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedDescriptorData" }),
);

export type UpdatedDescriptorData = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const UpdatedDataSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "UpdatedDataSchemaVersion" }),
);

export type UpdatedDataSchemaVersion = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const ClaimMatchValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        matchValueString: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_24,
        ),
      }).annotate({ title: "matchValueString" }),
      Schema_Struct({
        matchValueStringList: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_24,
          ),
        ).check(Schema_isMinLength(1)),
      }).annotate({ title: "matchValueStringList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClaimMatchValueType" }),
);

export type ClaimMatchValueType =
  | {
      readonly matchValueString: typeof Schema_String.Type;
    }
  | {
      readonly matchValueStringList: ReadonlyArray<typeof Schema_String.Type>;
    };

export const ClaimMatchOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClaimMatchOperatorType" }),
);

export type ClaimMatchOperatorType = typeof Schema_String.Type;

export const EndpointIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointIpAddressType" }),
);

export type EndpointIpAddressType = typeof Schema_String.Type;

export const RegistryRecordCredentialProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RegistryRecordCredentialProviderType",
    }),
  );

export type RegistryRecordCredentialProviderType = typeof Schema_String.Type;

export const RegistryRecordIamCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      service: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_27,
          ),
        ),
      ),
      region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_28,
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordIamCredentialProvider" }),
  );

export type RegistryRecordIamCredentialProvider = {
  readonly roleArn?: typeof Schema_String.Type;
  readonly service?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
};

export const RegistryRecordOAuthGrantType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RegistryRecordOAuthGrantType" }),
);

export type RegistryRecordOAuthGrantType = typeof Schema_String.Type;

export const CustomParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CustomParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_suspend(
      (): Schema_Codec<ValidationExceptionReason> => ValidationExceptionReason,
    ).annotate({ default: "FieldValidationFailed" }),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const RecordTypeSchemaOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recordType: RecordType,
    schema: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16384),
    ),
  }).annotate({ identifier: "RecordTypeSchemaOverride" }),
);

export type RecordTypeSchemaOverride = {
  readonly recordType: RecordType;
  readonly schema: typeof Schema_String.Type;
};

export const CreateRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      status: RegistryRecordStatus,
    }),
  );

export type CreateRegistryRecordResponseContent = {
  readonly recordArn: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
};

export const SubmitRegistryRecordForApprovalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_10,
      ),
      status: RegistryRecordStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type SubmitRegistryRecordForApprovalResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateRegistryRecordStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    }),
  );

export type UpdateRegistryRecordStatusRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly statusReason: typeof Schema_String.Type;
};

export const UpdateRegistryRecordStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_10,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateRegistryRecordStatusResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly statusReason: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: RegistryStatus,
    }),
);

export type DeleteRegistryResponseContent = {
  readonly status: RegistryStatus;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(ResourceTagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: ResourceTagsMap;
};

export const ApprovalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoApprovalRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AutoApprovalRule).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ApprovalConfiguration" }),
);

export type ApprovalConfiguration = {
  readonly autoApprovalRules?: ReadonlyArray<AutoApprovalRule>;
};

export const AutoDetectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scope: AutoDetectionScope,
    enabled: Schema_Boolean,
  }).annotate({ identifier: "AutoDetectionConfiguration" }),
);

export type AutoDetectionConfiguration = {
  readonly scope: AutoDetectionScope;
  readonly enabled: typeof Schema_Boolean.Type;
};

export const ProvenanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    relation: ProvenanceRelation,
    sourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    sourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
  }).annotate({ identifier: "ProvenanceSummary" }),
);

export type ProvenanceSummary = {
  readonly relation: ProvenanceRelation;
  readonly sourceId: typeof Schema_String.Type;
  readonly sourceType?: SourceType;
};

export const RegistryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: RegistryFilterName,
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "RegistryFilter" }),
);

export type RegistryFilter = {
  readonly name: RegistryFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const RegistryRecordFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: RegistryRecordFilterName,
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "RegistryRecordFilter" }),
);

export type RegistryRecordFilter = {
  readonly name: RegistryRecordFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const McpServerAdditionalData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tools: Schema_optionalKey(optionalRestJsonMember(McpToolsDescriptor)),
  }).annotate({ identifier: "McpServerAdditionalData" }),
);

export type McpServerAdditionalData = {
  readonly tools?: McpToolsDescriptor;
};

export const AgentCoreRuntimeProtocolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serverProtocol: Schema_optionalKey(
        optionalRestJsonMember(AgentCoreRuntimeServerProtocol),
      ),
    }).annotate({ identifier: "AgentCoreRuntimeProtocolConfiguration" }),
  );

export type AgentCoreRuntimeProtocolConfiguration = {
  readonly serverProtocol?: AgentCoreRuntimeServerProtocol;
};

export const UpdatedCustomDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      data: Schema_optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
    }).annotate({ identifier: "UpdatedCustomDescriptorFields" }),
);

export type UpdatedCustomDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
};

export const UpdatedMcpToolsDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      data: Schema_optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
    }).annotate({ identifier: "UpdatedMcpToolsDescriptorFields" }),
);

export type UpdatedMcpToolsDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
};

export const AuthorizingClaimMatchValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      claimMatchValue: ClaimMatchValueType,
      claimMatchOperator: ClaimMatchOperatorType,
    }).annotate({ identifier: "AuthorizingClaimMatchValueType" }),
);

export type AuthorizingClaimMatchValueType = {
  readonly claimMatchValue: ClaimMatchValueType;
  readonly claimMatchOperator: ClaimMatchOperatorType;
};

export const ManagedVpcResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcIdentifier: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(48),
      schemaPattern_21,
    ),
    subnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(15),
        Schema_isMaxCodePoints(24),
        schemaPattern_22,
      ),
    ),
    endpointIpAddressType: EndpointIpAddressType,
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(48),
            schemaPattern_23,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    routingDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
  }).annotate({ identifier: "ManagedVpcResource" }),
);

export type ManagedVpcResource = {
  readonly vpcIdentifier: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly endpointIpAddressType: EndpointIpAddressType;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagsMap;
  readonly routingDomain?: typeof Schema_String.Type;
};

export const RegistryRecordOAuthCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      providerArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_25,
      ),
      grantType: Schema_optionalKey(
        optionalRestJsonMember(RegistryRecordOAuthGrantType),
      ),
      scopes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      customParameters: Schema_optionalKey(
        optionalRestJsonMember(CustomParameterMap),
      ),
    }).annotate({ identifier: "RegistryRecordOAuthCredentialProvider" }),
  );

export type RegistryRecordOAuthCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly grantType?: RegistryRecordOAuthGrantType;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customParameters?: CustomParameterMap;
};

export const CustomMetadataSchemaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      defaultSchema: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      recordTypeSchemaOverrides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecordTypeSchemaOverride).check(Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "CustomMetadataSchemaConfiguration",
      format: "password",
    }),
  );

export type CustomMetadataSchemaConfiguration = {
  readonly defaultSchema?: typeof Schema_String.Type;
  readonly recordTypeSchemaOverrides?: ReadonlyArray<RecordTypeSchemaOverride>;
};

export const UpdatedApprovalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(ApprovalConfiguration),
      ),
    }).annotate({ identifier: "UpdatedApprovalConfiguration" }),
);

export type UpdatedApprovalConfiguration = {
  readonly optionalValue?: ApprovalConfiguration;
};

export const AutoDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: AutoDetectionConfiguration,
    status: AutoDetectionStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AutoDetection" }),
);

export type AutoDetection = {
  readonly configuration: AutoDetectionConfiguration;
  readonly status: AutoDetectionStatus;
  readonly statusReason?: typeof Schema_String.Type;
};

export const UpdatedAutoDetectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(AutoDetectionConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAutoDetectionConfiguration" }),
  );

export type UpdatedAutoDetectionConfiguration = {
  readonly optionalValue?: AutoDetectionConfiguration;
};

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryArn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    recordArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    recordId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_10,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    recordType: RecordType,
    recordVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_6,
    ),
    status: RegistryRecordStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    createdByAutoDetection: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    provenanceSummaryList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProvenanceSummary).check(Schema_isMaxLength(1)),
      ),
    ),
    customMetadataSchemaComplianceStatus: Schema_optionalKey(
      optionalRestJsonMember(CustomMetadataSchemaComplianceStatus),
    ),
  }).annotate({ identifier: "RegistryRecordSummary" }),
);

export type RegistryRecordSummary = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly recordVersion: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly createdByAutoDetection?: typeof Schema_Boolean.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly provenanceSummaryList?: ReadonlyArray<ProvenanceSummary>;
  readonly customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus;
};

export const ListRegistriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegistryFilter).check(Schema_isMaxLength(10)),
      ),
    ),
  }),
);

export type ListRegistriesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RegistryFilter>;
};

export const ListRegistryRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegistryRecordFilter).check(Schema_isMaxLength(10)),
      ),
    ),
  }),
);

export type ListRegistryRecordsRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RegistryRecordFilter>;
};

export const UpdatedCustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedCustomDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedCustomDescriptor" }),
);

export type UpdatedCustomDescriptor = {
  readonly optionalValue?: UpdatedCustomDescriptorFields;
};

export const UpdatedMcpToolsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedMcpToolsDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedMcpToolsDescriptor" }),
);

export type UpdatedMcpToolsDescriptor = {
  readonly optionalValue?: UpdatedMcpToolsDescriptorFields;
};

export const CustomClaimValidationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inboundTokenClaimName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_18,
    ),
    inboundTokenClaimValueType: InboundTokenClaimValueType,
    authorizingClaimMatchValue: AuthorizingClaimMatchValueType,
  }).annotate({ identifier: "CustomClaimValidationType" }),
);

export type CustomClaimValidationType = {
  readonly inboundTokenClaimName: typeof Schema_String.Type;
  readonly inboundTokenClaimValueType: InboundTokenClaimValueType;
  readonly authorizingClaimMatchValue: AuthorizingClaimMatchValueType;
};

export const PrivateEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        selfManagedLatticeResource: SelfManagedLatticeResource,
      }).annotate({ title: "selfManagedLatticeResource" }),
      Schema_Struct({
        managedVpcResource: ManagedVpcResource,
      }).annotate({ title: "managedVpcResource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivateEndpoint" }),
);

export type PrivateEndpoint =
  | {
      readonly selfManagedLatticeResource: SelfManagedLatticeResource;
    }
  | {
      readonly managedVpcResource: ManagedVpcResource;
    };

export const RegistryRecordCredentialProviderUnion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          oauthCredentialProvider: RegistryRecordOAuthCredentialProvider,
        }).annotate({ title: "oauthCredentialProvider" }),
        Schema_Struct({
          iamCredentialProvider: RegistryRecordIamCredentialProvider,
        }).annotate({ title: "iamCredentialProvider" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RegistryRecordCredentialProviderUnion" }),
  );

export type RegistryRecordCredentialProviderUnion =
  | {
      readonly oauthCredentialProvider: RegistryRecordOAuthCredentialProvider;
    }
  | {
      readonly iamCredentialProvider: RegistryRecordIamCredentialProvider;
    };

export const UpdatedCustomMetadataSchemaConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(CustomMetadataSchemaConfiguration),
      ),
    }).annotate({ identifier: "UpdatedCustomMetadataSchemaConfiguration" }),
  );

export type UpdatedCustomMetadataSchemaConfiguration = {
  readonly optionalValue?: CustomMetadataSchemaConfiguration;
};

export const ListRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type ListRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdatedMcpServerAdditionalDataFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tools: Schema_optionalKey(
        optionalRestJsonMember(UpdatedMcpToolsDescriptor),
      ),
    }).annotate({ identifier: "UpdatedMcpServerAdditionalDataFields" }),
  );

export type UpdatedMcpServerAdditionalDataFields = {
  readonly tools?: UpdatedMcpToolsDescriptor;
};

export const PrivateEndpointOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(253),
    ),
    privateEndpoint: PrivateEndpoint,
  }).annotate({ identifier: "PrivateEndpointOverride" }),
);

export type PrivateEndpointOverride = {
  readonly domain: typeof Schema_String.Type;
  readonly privateEndpoint: PrivateEndpoint;
};

export const RegistryRecordCredentialProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentialProviderType: RegistryRecordCredentialProviderType,
      credentialProvider: RegistryRecordCredentialProviderUnion,
    }).annotate({
      identifier: "RegistryRecordCredentialProviderConfiguration",
    }),
  );

export type RegistryRecordCredentialProviderConfiguration = {
  readonly credentialProviderType: RegistryRecordCredentialProviderType;
  readonly credentialProvider: RegistryRecordCredentialProviderUnion;
};

export const UpdatedMcpServerAdditionalData = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(UpdatedMcpServerAdditionalDataFields),
      ),
    }).annotate({ identifier: "UpdatedMcpServerAdditionalData" }),
);

export type UpdatedMcpServerAdditionalData = {
  readonly optionalValue?: UpdatedMcpServerAdditionalDataFields;
};

export const CustomJWTAuthorizerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      discoveryUrl: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
      allowedAudience: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ).check(Schema_isMinLength(1)),
        ),
      ),
      allowedClients: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ).check(Schema_isMinLength(1)),
        ),
      ),
      allowedScopes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(Schema_isMinLength(1)),
        ),
      ),
      customClaims: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CustomClaimValidationType).check(Schema_isMinLength(1)),
        ),
      ),
      privateEndpoint: Schema_optionalKey(
        optionalRestJsonMember(PrivateEndpoint),
      ),
      privateEndpointOverrides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(Schema_isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "CustomJWTAuthorizerConfiguration" }),
  );

export type CustomJWTAuthorizerConfiguration = {
  readonly discoveryUrl: typeof Schema_String.Type;
  readonly allowedAudience?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedClients?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedScopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customClaims?: ReadonlyArray<CustomClaimValidationType>;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
};

export const DescriptorSourceFromUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_19,
    ),
    credentialProviderConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegistryRecordCredentialProviderConfiguration).check(
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "DescriptorSourceFromUrl" }),
);

export type DescriptorSourceFromUrl = {
  readonly url: typeof Schema_String.Type;
  readonly credentialProviderConfigurations?: ReadonlyArray<RegistryRecordCredentialProviderConfiguration>;
};

export const AuthorizerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customJWTAuthorizer: CustomJWTAuthorizerConfiguration,
      }).annotate({ title: "customJWTAuthorizer" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthorizerConfiguration" }),
);

export type AuthorizerConfiguration = {
  readonly customJWTAuthorizer: CustomJWTAuthorizerConfiguration;
};

export const DescriptorSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromUrl: Schema_optionalKey(
      optionalRestJsonMember(DescriptorSourceFromUrl),
    ),
  }).annotate({ identifier: "DescriptorSource" }),
);

export type DescriptorSource = {
  readonly fromUrl?: DescriptorSourceFromUrl;
};

export const DiscoveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    authorizerType: Schema_optionalKey(
      optionalRestJsonMember(RegistryAuthorizerType),
    ),
  }).annotate({ identifier: "DiscoveryConfiguration" }),
);

export type DiscoveryConfiguration = {
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly authorizerType?: RegistryAuthorizerType;
};

export const UpdatedAuthorizerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAuthorizerConfiguration" }),
);

export type UpdatedAuthorizerConfiguration = {
  readonly optionalValue?: AuthorizerConfiguration;
};

export const AgentCoreRuntimeSourceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      protocolConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AgentCoreRuntimeProtocolConfiguration),
      ),
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
    }).annotate({ identifier: "AgentCoreRuntimeSourceDetails" }),
);

export type AgentCoreRuntimeSourceDetails = {
  readonly protocolConfiguration?: AgentCoreRuntimeProtocolConfiguration;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
};

export const AgentCoreGatewaySourceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      protocolType: Schema_optionalKey(
        optionalRestJsonMember(AgentCoreGatewayProtocolType),
      ),
      authorizerType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
    }).annotate({ identifier: "AgentCoreGatewaySourceDetails" }),
);

export type AgentCoreGatewaySourceDetails = {
  readonly protocolType?: AgentCoreGatewayProtocolType;
  readonly authorizerType?: typeof Schema_String.Type;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
};

export const McpServerDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    additionalData: Schema_optionalKey(
      optionalRestJsonMember(McpServerAdditionalData),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "McpServerDescriptor" }),
);

export type McpServerDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly additionalData?: McpServerAdditionalData;
  readonly source?: DescriptorSource;
};

export const A2aAgentCardDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "A2aAgentCardDescriptor" }),
);

export type A2aAgentCardDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
};

export const HttpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "HttpDescriptor" }),
);

export type HttpDescriptor = {
  readonly source?: DescriptorSource;
};

export const AgUiDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "AgUiDescriptor" }),
);

export type AgUiDescriptor = {
  readonly source?: DescriptorSource;
};

export const AgentSkillsMdDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "AgentSkillsMdDescriptor" }),
);

export type AgentSkillsMdDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
};

export const UpdatedDescriptorSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "UpdatedDescriptorSource" }),
);

export type UpdatedDescriptorSource = {
  readonly optionalValue?: DescriptorSource;
};

export const CreateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    discoveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiscoveryConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    approvalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
    customMetadataSchemaConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomMetadataSchemaConfiguration),
    ),
    autoDetectionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoDetectionConfiguration),
    ),
  }),
);

export type CreateRegistryRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration;
  readonly autoDetectionConfiguration?: AutoDetectionConfiguration;
};

export const GetRegistryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
    registryArn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    discoveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiscoveryConfiguration),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    approvalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
    customMetadataSchemaConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomMetadataSchemaConfiguration),
    ),
    status: RegistryStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    autoDetection: Schema_optionalKey(optionalRestJsonMember(AutoDetection)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type GetRegistryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly autoDetection?: AutoDetection;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateRegistryResponseContent = GetRegistryResponseContent;

export type UpdateRegistryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: CustomMetadataSchemaConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly autoDetection?: AutoDetection;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const RegistrySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(16),
      schemaPattern_9,
    ),
    registryArn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    discoveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DiscoveryConfiguration),
    ),
    status: RegistryStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    autoDetection: Schema_optionalKey(optionalRestJsonMember(AutoDetection)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "RegistrySummary" }),
);

export type RegistrySummary = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly discoveryConfiguration?: DiscoveryConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly autoDetection?: AutoDetection;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdatedDiscoveryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAuthorizerConfiguration),
      ),
    }).annotate({ identifier: "UpdatedDiscoveryConfiguration" }),
);

export type UpdatedDiscoveryConfiguration = {
  readonly authorizerConfiguration?: UpdatedAuthorizerConfiguration;
};

export const SourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentcoreRuntime: AgentCoreRuntimeSourceDetails,
      }).annotate({ title: "agentcoreRuntime" }),
      Schema_Struct({
        agentcoreGateway: AgentCoreGatewaySourceDetails,
      }).annotate({ title: "agentcoreGateway" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceDetails" }),
);

export type SourceDetails =
  | {
      readonly agentcoreRuntime: AgentCoreRuntimeSourceDetails;
    }
  | {
      readonly agentcoreGateway: AgentCoreGatewaySourceDetails;
    };

export const AgentSkillsAdditionalData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    skillMd: Schema_optionalKey(
      optionalRestJsonMember(AgentSkillsMdDescriptor),
    ),
  }).annotate({ identifier: "AgentSkillsAdditionalData" }),
);

export type AgentSkillsAdditionalData = {
  readonly skillMd?: AgentSkillsMdDescriptor;
};

export const UpdatedMcpServerDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      data: Schema_optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptorSource),
      ),
      additionalData: Schema_optionalKey(
        optionalRestJsonMember(UpdatedMcpServerAdditionalData),
      ),
    }).annotate({ identifier: "UpdatedMcpServerDescriptorFields" }),
  );

export type UpdatedMcpServerDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
  readonly additionalData?: UpdatedMcpServerAdditionalData;
};

export const UpdatedA2aAgentCardDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      data: Schema_optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptorSource),
      ),
    }).annotate({ identifier: "UpdatedA2aAgentCardDescriptorFields" }),
  );

export type UpdatedA2aAgentCardDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
};

export const UpdatedHttpDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptorSource),
      ),
    }).annotate({ identifier: "UpdatedHttpDescriptorFields" }),
);

export type UpdatedHttpDescriptorFields = {
  readonly source?: UpdatedDescriptorSource;
};

export const UpdatedAgUiDescriptorFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptorSource),
      ),
    }).annotate({ identifier: "UpdatedAgUiDescriptorFields" }),
);

export type UpdatedAgUiDescriptorFields = {
  readonly source?: UpdatedDescriptorSource;
};

export const UpdatedAgentSkillsMdDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      data: Schema_optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      source: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptorSource),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsMdDescriptorFields" }),
  );

export type UpdatedAgentSkillsMdDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly source?: UpdatedDescriptorSource;
};

export const ListRegistriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registries: Schema_Array(RegistrySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }),
);

export type ListRegistriesResponseContent = {
  readonly registries: ReadonlyArray<RegistrySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(UpdatedDescription)),
    discoveryConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedDiscoveryConfiguration),
    ),
    approvalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedApprovalConfiguration),
    ),
    customMetadataSchemaConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedCustomMetadataSchemaConfiguration),
    ),
    autoDetectionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedAutoDetectionConfiguration),
    ),
  }),
);

export type UpdateRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly discoveryConfiguration?: UpdatedDiscoveryConfiguration;
  readonly approvalConfiguration?: UpdatedApprovalConfiguration;
  readonly customMetadataSchemaConfiguration?: UpdatedCustomMetadataSchemaConfiguration;
  readonly autoDetectionConfiguration?: UpdatedAutoDetectionConfiguration;
};

export const Provenance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    relation: ProvenanceRelation,
    sourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
    sourceType: Schema_optionalKey(optionalRestJsonMember(SourceType)),
    sourceDetails: Schema_optionalKey(optionalRestJsonMember(SourceDetails)),
  }).annotate({ identifier: "Provenance" }),
);

export type Provenance = {
  readonly relation: ProvenanceRelation;
  readonly sourceId: typeof Schema_String.Type;
  readonly sourceType?: SourceType;
  readonly sourceDetails?: SourceDetails;
};

export const AgentSkillsDefinitionDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      data: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(102400),
          ),
        ),
      ),
      dataSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      additionalData: Schema_optionalKey(
        optionalRestJsonMember(AgentSkillsAdditionalData),
      ),
    }).annotate({ identifier: "AgentSkillsDefinitionDescriptor" }),
);

export type AgentSkillsDefinitionDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly additionalData?: AgentSkillsAdditionalData;
};

export const UpdatedMcpServerDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedMcpServerDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedMcpServerDescriptor" }),
);

export type UpdatedMcpServerDescriptor = {
  readonly optionalValue?: UpdatedMcpServerDescriptorFields;
};

export const UpdatedA2aAgentCardDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(UpdatedA2aAgentCardDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedA2aAgentCardDescriptor" }),
);

export type UpdatedA2aAgentCardDescriptor = {
  readonly optionalValue?: UpdatedA2aAgentCardDescriptorFields;
};

export const UpdatedHttpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedHttpDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedHttpDescriptor" }),
);

export type UpdatedHttpDescriptor = {
  readonly optionalValue?: UpdatedHttpDescriptorFields;
};

export const UpdatedAgUiDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedAgUiDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedAgUiDescriptor" }),
);

export type UpdatedAgUiDescriptor = {
  readonly optionalValue?: UpdatedAgUiDescriptorFields;
};

export const UpdatedAgentSkillsMdDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsMdDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsMdDescriptor" }),
);

export type UpdatedAgentSkillsMdDescriptor = {
  readonly optionalValue?: UpdatedAgentSkillsMdDescriptorFields;
};

export const Descriptors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mcpServer: Schema_optionalKey(optionalRestJsonMember(McpServerDescriptor)),
    a2aAgentCard: Schema_optionalKey(
      optionalRestJsonMember(A2aAgentCardDescriptor),
    ),
    agentSkillsDefinition: Schema_optionalKey(
      optionalRestJsonMember(AgentSkillsDefinitionDescriptor),
    ),
    custom: Schema_optionalKey(optionalRestJsonMember(CustomDescriptor)),
    http: Schema_optionalKey(optionalRestJsonMember(HttpDescriptor)),
    agui: Schema_optionalKey(optionalRestJsonMember(AgUiDescriptor)),
  }).annotate({ identifier: "Descriptors" }),
);

export type Descriptors = {
  readonly mcpServer?: McpServerDescriptor;
  readonly a2aAgentCard?: A2aAgentCardDescriptor;
  readonly agentSkillsDefinition?: AgentSkillsDefinitionDescriptor;
  readonly custom?: CustomDescriptor;
  readonly http?: HttpDescriptor;
  readonly agui?: AgUiDescriptor;
};

export const UpdatedAgentSkillsAdditionalDataFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      skillMd: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsMdDescriptor),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsAdditionalDataFields" }),
  );

export type UpdatedAgentSkillsAdditionalDataFields = {
  readonly skillMd?: UpdatedAgentSkillsMdDescriptor;
};

export const CreateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      recordType: RecordType,
      descriptors: Descriptors,
      recordVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_6,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      provenance: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Provenance).check(Schema_isMaxLength(1)),
        ),
      ),
      customMetadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
  readonly customMetadata?: typeof Schema_Json.Type;
  readonly tags?: TagsMap;
};

export const GetRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_10,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      recordType: RecordType,
      descriptors: Schema_optionalKey(optionalRestJsonMember(Descriptors)),
      recordVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_6,
          ),
        ),
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      provenance: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Provenance).check(Schema_isMaxLength(1)),
        ),
      ),
      createdByAutoDetection: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      createdBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
      customMetadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      customMetadataSchemaComplianceStatus: Schema_optionalKey(
        optionalRestJsonMember(CustomMetadataSchemaComplianceStatus),
      ),
    }),
  );

export type GetRegistryRecordResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors?: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
  readonly createdByAutoDetection?: typeof Schema_Boolean.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly customMetadata?: typeof Schema_Json.Type;
  readonly customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus;
};

export const UpdateRegistryRecordResponseContent =
  GetRegistryRecordResponseContent;

export type UpdateRegistryRecordResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors?: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
  readonly createdByAutoDetection?: typeof Schema_Boolean.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly customMetadata?: typeof Schema_Json.Type;
  readonly customMetadataSchemaComplianceStatus?: CustomMetadataSchemaComplianceStatus;
};

export const UpdatedAgentSkillsAdditionalData =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsAdditionalDataFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsAdditionalData" }),
  );

export type UpdatedAgentSkillsAdditionalData = {
  readonly optionalValue?: UpdatedAgentSkillsAdditionalDataFields;
};

export const UpdatedAgentSkillsDefinitionDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      data: Schema_optionalKey(optionalRestJsonMember(UpdatedDescriptorData)),
      dataSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDataSchemaVersion),
      ),
      additionalData: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsAdditionalData),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDefinitionDescriptorFields" }),
  );

export type UpdatedAgentSkillsDefinitionDescriptorFields = {
  readonly data?: UpdatedDescriptorData;
  readonly dataSchemaVersion?: UpdatedDataSchemaVersion;
  readonly additionalData?: UpdatedAgentSkillsAdditionalData;
};

export const UpdatedAgentSkillsDefinitionDescriptor =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsDefinitionDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDefinitionDescriptor" }),
  );

export type UpdatedAgentSkillsDefinitionDescriptor = {
  readonly optionalValue?: UpdatedAgentSkillsDefinitionDescriptorFields;
};

export const UpdatedDescriptorsFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mcpServer: Schema_optionalKey(
      optionalRestJsonMember(UpdatedMcpServerDescriptor),
    ),
    a2aAgentCard: Schema_optionalKey(
      optionalRestJsonMember(UpdatedA2aAgentCardDescriptor),
    ),
    agentSkillsDefinition: Schema_optionalKey(
      optionalRestJsonMember(UpdatedAgentSkillsDefinitionDescriptor),
    ),
    custom: Schema_optionalKey(optionalRestJsonMember(UpdatedCustomDescriptor)),
    http: Schema_optionalKey(optionalRestJsonMember(UpdatedHttpDescriptor)),
    agui: Schema_optionalKey(optionalRestJsonMember(UpdatedAgUiDescriptor)),
  }).annotate({ identifier: "UpdatedDescriptorsFields" }),
);

export type UpdatedDescriptorsFields = {
  readonly mcpServer?: UpdatedMcpServerDescriptor;
  readonly a2aAgentCard?: UpdatedA2aAgentCardDescriptor;
  readonly agentSkillsDefinition?: UpdatedAgentSkillsDefinitionDescriptor;
  readonly custom?: UpdatedCustomDescriptor;
  readonly http?: UpdatedHttpDescriptor;
  readonly agui?: UpdatedAgUiDescriptor;
};

export const UpdatedDescriptors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedDescriptorsFields),
    ),
  }).annotate({ identifier: "UpdatedDescriptors" }),
);

export type UpdatedDescriptors = {
  readonly optionalValue?: UpdatedDescriptorsFields;
};

export const UpdateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDisplayName),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescription),
      ),
      recordType: Schema_optionalKey(optionalRestJsonMember(RecordType)),
      descriptors: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptors),
      ),
      recordVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_6,
          ),
        ),
      ),
      customMetadata: Schema_optionalKey(
        optionalRestJsonMember(UpdatedCustomMetadataMap),
      ),
      triggerSynchronization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      provenance: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Provenance).check(Schema_isMaxLength(1)),
        ),
      ),
    }),
);

export type UpdateRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly displayName?: UpdatedDisplayName;
  readonly description?: UpdatedDescription;
  readonly recordType?: RecordType;
  readonly descriptors?: UpdatedDescriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly customMetadata?: UpdatedCustomMetadataMap;
  readonly triggerSynchronization?: typeof Schema_Boolean.Type;
  readonly provenance?: ReadonlyArray<Provenance>;
};
