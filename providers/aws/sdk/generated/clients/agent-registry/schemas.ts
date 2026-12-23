// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Json,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/)?[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/.*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
};

export const RegistryRecordsEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    recordIds: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    ).check(isMinLength(1), isMaxLength(100)),
  }).annotate({ identifier: "RegistryRecordsEntry" }),
);

export type RegistryRecordsEntry = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ValidationExceptionReason: Codec<ValidationExceptionReason> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
  );

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const SearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchType" }),
);

export type SearchType = typeof Schema_String.Type;

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof Schema_String.Type;

export const RegistryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordStatus" }),
);

export type RegistryRecordStatus = typeof Schema_String.Type;

export const RegistryRecordArtifactDownload = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sha256: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(64),
            isMaxCodePoints(64),
            schemaPattern_9,
          ),
        ),
      ),
      downloadUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordArtifactDownload" }),
);

export type RegistryRecordArtifactDownload = {
  readonly sha256?: typeof Schema_String.Type;
  readonly downloadUrl?: typeof Schema_String.Type;
};

export const BatchGetDiscoverableRegistryRecordErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BatchGetDiscoverableRegistryRecordErrorCode",
    }),
  );

export type BatchGetDiscoverableRegistryRecordErrorCode =
  typeof Schema_String.Type;

export const RegistryRecordFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordFilterName" }),
);

export type RegistryRecordFilterName = typeof Schema_String.Type;

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly data?: typeof Schema_String.Type;
};

export const McpToolsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "McpToolsDescriptor" }),
);

export type McpToolsDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
};

export const DescriptorSourceFromUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "DescriptorSourceFromUrl" }),
);

export type DescriptorSourceFromUrl = {
  readonly url: typeof Schema_String.Type;
};

export const BotCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BotCategory" }),
);

export type BotCategory = typeof Schema_String.Type;

export const BatchGetDiscoverableRegistryRecordRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entries: Schema_Array(RegistryRecordsEntry).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }),
  );

export type BatchGetDiscoverableRegistryRecordRequest = {
  readonly entries: ReadonlyArray<RegistryRecordsEntry>;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: suspend(
      (): Codec<ValidationExceptionReason> => ValidationExceptionReason,
    ).annotate({ default: "FieldValidationFailed" }),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const SearchDiscoverableRegistryRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      searchQuery: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
      registryIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(1)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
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
      filters: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
      searchType: optionalKey(optionalRestJsonMember(SearchType)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type SearchDiscoverableRegistryRecordsRequest = {
  readonly searchQuery: typeof Schema_String.Type;
  readonly registryIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filters?: typeof Json.Type;
  readonly searchType?: SearchType;
  readonly nextToken?: typeof Schema_String.Type;
};

export const DiscoverableRegistryRecordSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryArn: Schema_String.check(
        isMinCodePoints(46),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      recordType: RecordType,
      recordVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_8,
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      descriptorTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "DiscoverableRegistryRecordSummary" }),
  );

export type DiscoverableRegistryRecordSummary = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly recordVersion: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly descriptorTypes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchGetDiscoverableRegistryRecordError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      errorCode: BatchGetDiscoverableRegistryRecordErrorCode,
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchGetDiscoverableRegistryRecordError" }),
  );

export type BatchGetDiscoverableRegistryRecordError = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly errorCode: BatchGetDiscoverableRegistryRecordErrorCode;
  readonly message?: typeof Schema_String.Type;
};

export const RegistryRecordFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: RegistryRecordFilterName,
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "RegistryRecordFilter" }),
);

export type RegistryRecordFilter = {
  readonly name: RegistryRecordFilterName;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const McpServerAdditionalData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tools: optionalKey(optionalRestJsonMember(McpToolsDescriptor)),
  }).annotate({ identifier: "McpServerAdditionalData" }),
);

export type McpServerAdditionalData = {
  readonly tools?: McpToolsDescriptor;
};

export const DescriptorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fromUrl: optionalKey(optionalRestJsonMember(DescriptorSourceFromUrl)),
  }).annotate({ identifier: "DescriptorSource" }),
);

export type DescriptorSource = {
  readonly fromUrl?: DescriptorSourceFromUrl;
};

export const SignatureAgentCardAdditionalData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      category: optionalKey(optionalRestJsonMember(BotCategory)),
    }).annotate({ identifier: "SignatureAgentCardAdditionalData" }),
  );

export type SignatureAgentCardAdditionalData = {
  readonly category?: BotCategory;
};

export const ListDiscoverableRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryRecords: Schema_Array(DiscoverableRegistryRecordSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDiscoverableRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<DiscoverableRegistryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDiscoverableRegistryRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RegistryRecordFilter).check(isMaxLength(10)),
        ),
      ),
    }),
  );

export type ListDiscoverableRegistryRecordsRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RegistryRecordFilter>;
};

export const McpServerDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    additionalData: optionalKey(
      optionalRestJsonMember(McpServerAdditionalData),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "McpServerDescriptor" }),
);

export type McpServerDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly additionalData?: McpServerAdditionalData;
  readonly source?: DescriptorSource;
};

export const A2aAgentCardDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "A2aAgentCardDescriptor" }),
);

export type A2aAgentCardDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
};

export const HttpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "HttpDescriptor" }),
);

export type HttpDescriptor = {
  readonly source?: DescriptorSource;
};

export const AgUiDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "AgUiDescriptor" }),
);

export type AgUiDescriptor = {
  readonly source?: DescriptorSource;
};

export const AgentSkillsMdDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(102400),
        ),
      ),
    ),
    dataSchemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(DescriptorSource)),
  }).annotate({ identifier: "AgentSkillsMdDescriptor" }),
);

export type AgentSkillsMdDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
};

export const SignatureAgentCardDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(102400),
          ),
        ),
      ),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      source: optionalKey(optionalRestJsonMember(DescriptorSource)),
      additionalData: optionalKey(
        optionalRestJsonMember(SignatureAgentCardAdditionalData),
      ),
    }).annotate({ identifier: "SignatureAgentCardDescriptor" }),
);

export type SignatureAgentCardDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly source?: DescriptorSource;
  readonly additionalData?: SignatureAgentCardAdditionalData;
};

export const AgentSkillsAdditionalData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    skillMd: optionalKey(optionalRestJsonMember(AgentSkillsMdDescriptor)),
  }).annotate({ identifier: "AgentSkillsAdditionalData" }),
);

export type AgentSkillsAdditionalData = {
  readonly skillMd?: AgentSkillsMdDescriptor;
};

export const AgentSkillsDefinitionDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      data: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(102400),
          ),
        ),
      ),
      dataSchemaVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      additionalData: optionalKey(
        optionalRestJsonMember(AgentSkillsAdditionalData),
      ),
    }).annotate({ identifier: "AgentSkillsDefinitionDescriptor" }),
);

export type AgentSkillsDefinitionDescriptor = {
  readonly data?: typeof Schema_String.Type;
  readonly dataSchemaVersion?: typeof Schema_String.Type;
  readonly additionalData?: AgentSkillsAdditionalData;
};

export const Descriptors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mcpServer: optionalKey(optionalRestJsonMember(McpServerDescriptor)),
    a2aAgentCard: optionalKey(optionalRestJsonMember(A2aAgentCardDescriptor)),
    agentSkillsDefinition: optionalKey(
      optionalRestJsonMember(AgentSkillsDefinitionDescriptor),
    ),
    custom: optionalKey(optionalRestJsonMember(CustomDescriptor)),
    http: optionalKey(optionalRestJsonMember(HttpDescriptor)),
    agui: optionalKey(optionalRestJsonMember(AgUiDescriptor)),
    signatureAgentCard: optionalKey(
      optionalRestJsonMember(SignatureAgentCardDescriptor),
    ),
  }).annotate({ identifier: "Descriptors" }),
);

export type Descriptors = {
  readonly mcpServer?: McpServerDescriptor;
  readonly a2aAgentCard?: A2aAgentCardDescriptor;
  readonly agentSkillsDefinition?: AgentSkillsDefinitionDescriptor;
  readonly custom?: CustomDescriptor;
  readonly http?: HttpDescriptor;
  readonly agui?: AgUiDescriptor;
  readonly signatureAgentCard?: SignatureAgentCardDescriptor;
};

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryArn: Schema_String.check(
      isMinCodePoints(46),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    recordArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    recordId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_7,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    recordType: RecordType,
    descriptors: Descriptors,
    recordVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_8,
    ),
    status: RegistryRecordStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    customMetadata: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    artifact: optionalKey(
      optionalRestJsonMember(RegistryRecordArtifactDownload),
    ),
  }).annotate({ identifier: "RegistryRecordSummary" }),
);

export type RegistryRecordSummary = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly recordType: RecordType;
  readonly descriptors: Descriptors;
  readonly recordVersion: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly customMetadata?: typeof Json.Type;
  readonly artifact?: RegistryRecordArtifactDownload;
};

export const BatchGetDiscoverableRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
      errors: Schema_Array(BatchGetDiscoverableRegistryRecordError),
    }),
  );

export type BatchGetDiscoverableRegistryRecordResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
  readonly errors: ReadonlyArray<BatchGetDiscoverableRegistryRecordError>;
};

export const SearchDiscoverableRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
      searchType: optionalKey(optionalRestJsonMember(SearchType)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchDiscoverableRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
  readonly searchType?: SearchType;
  readonly nextToken?: typeof Schema_String.Type;
};
