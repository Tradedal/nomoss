// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/)?[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:agent-registry:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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

export const SearchDiscoverableRegistryRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      searchQuery: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      registryIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
    }),
  );

export type SearchDiscoverableRegistryRecordsRequest = {
  readonly searchQuery: typeof Schema_String.Type;
  readonly registryIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filters?: typeof Schema_Json.Type;
};

export const RegistryRecordsEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    recordIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
  }).annotate({ identifier: "RegistryRecordsEntry" }),
);

export type RegistryRecordsEntry = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordIds: ReadonlyArray<typeof Schema_String.Type>;
};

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

export const DescriptorSourceFromUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "DescriptorSourceFromUrl" }),
);

export type DescriptorSourceFromUrl = {
  readonly url: typeof Schema_String.Type;
};

export const BatchGetDiscoverableRegistryRecordRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_Array(RegistryRecordsEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
  );

export type BatchGetDiscoverableRegistryRecordRequest = {
  readonly entries: ReadonlyArray<RegistryRecordsEntry>;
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

export const DiscoverableRegistryRecordSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(
        Schema_isMinCodePoints(46),
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      recordType: RecordType,
      recordVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_8,
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      descriptorTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(Schema_isMaxLength(10)),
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
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      errorCode: BatchGetDiscoverableRegistryRecordErrorCode,
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchGetDiscoverableRegistryRecordError" }),
  );

export type BatchGetDiscoverableRegistryRecordError = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly errorCode: BatchGetDiscoverableRegistryRecordErrorCode;
  readonly message?: typeof Schema_String.Type;
};

export const RegistryRecordFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: RegistryRecordFilterName,
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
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

export const ListDiscoverableRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryRecords: Schema_Array(DiscoverableRegistryRecordSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDiscoverableRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<DiscoverableRegistryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDiscoverableRegistryRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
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
            Schema_isMaxCodePoints(4096),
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

export type ListDiscoverableRegistryRecordsRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<RegistryRecordFilter>;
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

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryArn: Schema_String.check(
      Schema_isMinCodePoints(46),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    recordArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    recordId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_7,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    recordType: RecordType,
    descriptors: Descriptors,
    recordVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_8,
    ),
    status: RegistryRecordStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    customMetadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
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
  readonly customMetadata?: typeof Schema_Json.Type;
};

export const BatchGetDiscoverableRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
    }),
  );

export type SearchDiscoverableRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
};
