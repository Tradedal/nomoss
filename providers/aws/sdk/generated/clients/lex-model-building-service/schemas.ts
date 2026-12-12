// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z]_?)+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\$LATEST|[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^((AMAZON\\.)_?|[A-Za-z]_?)+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(-|^([A-Za-z]_?)+$)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[\\w\\-]+:iam::[\\d]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?)+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z](-|_|.)?)+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+(-[a-z]+)*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kendra:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:index\\/[a-zA-Z0-9][a-zA-Z0-9_-]*$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w\\-]+:(?:logs:[\\w\\-]+:[\\d]{12}:log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(?::\\*)?|s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9])$",
      "u",
    ),
  ),
);

export const CreateBotVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateBotVersionRequest = typeof CreateBotVersionRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const InternalFailureException = BadRequestException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const PreconditionFailedException = BadRequestException;

export type PreconditionFailedException =
  typeof PreconditionFailedException.Type;

export const CreateIntentVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateIntentVersionRequest = typeof CreateIntentVersionRequest.Type;

export const CreateSlotTypeVersionRequest = CreateIntentVersionRequest;

export type CreateSlotTypeVersionRequest =
  typeof CreateSlotTypeVersionRequest.Type;

export const DeleteBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
  }),
);

export type DeleteBotRequest = typeof DeleteBotRequest.Type;

export const DeleteBotAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    botName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
  }),
);

export type DeleteBotAliasRequest = typeof DeleteBotAliasRequest.Type;

export const DeleteBotChannelAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      botName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      botAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
    }),
  );

export type DeleteBotChannelAssociationRequest =
  typeof DeleteBotChannelAssociationRequest.Type;

export const DeleteBotVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
  }),
);

export type DeleteBotVersionRequest = typeof DeleteBotVersionRequest.Type;

export const DeleteIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type DeleteIntentRequest = typeof DeleteIntentRequest.Type;

export const DeleteIntentVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
  }),
);

export type DeleteIntentVersionRequest = typeof DeleteIntentVersionRequest.Type;

export const DeleteSlotTypeRequest = DeleteIntentRequest;

export type DeleteSlotTypeRequest = typeof DeleteSlotTypeRequest.Type;

export const DeleteSlotTypeVersionRequest = DeleteIntentVersionRequest;

export type DeleteSlotTypeVersionRequest =
  typeof DeleteSlotTypeVersionRequest.Type;

export const DeleteUtterancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
    ),
  }),
);

export type DeleteUtterancesRequest = typeof DeleteUtterancesRequest.Type;

export const GetBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    versionOrAlias: Schema_String,
  }),
);

export type GetBotRequest = typeof GetBotRequest.Type;

export const GetBotAliasRequest = DeleteBotAliasRequest;

export type GetBotAliasRequest = typeof GetBotAliasRequest.Type;

export const GetBotAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nameContains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetBotAliasesRequest = typeof GetBotAliasesRequest.Type;

export const GetBotChannelAssociationRequest =
  DeleteBotChannelAssociationRequest;

export type GetBotChannelAssociationRequest =
  typeof GetBotChannelAssociationRequest.Type;

export const GetBotChannelAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botName: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      botAlias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      nameContains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetBotChannelAssociationsRequest =
  typeof GetBotChannelAssociationsRequest.Type;

export const GetBotVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type GetBotVersionsRequest = typeof GetBotVersionsRequest.Type;

export const GetBotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nameContains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetBotsRequest = typeof GetBotsRequest.Type;

export const GetBuiltinIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signature: Schema_String,
  }),
);

export type GetBuiltinIntentRequest = typeof GetBuiltinIntentRequest.Type;

export const GetImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importId: Schema_String,
  }),
);

export type GetImportRequest = typeof GetImportRequest.Type;

export const GetIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type GetIntentRequest = typeof GetIntentRequest.Type;

export const GetIntentVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type GetIntentVersionsRequest = typeof GetIntentVersionsRequest.Type;

export const GetIntentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nameContains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetIntentsRequest = typeof GetIntentsRequest.Type;

export const GetMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    migrationId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern_7,
    ),
  }),
);

export type GetMigrationRequest = typeof GetMigrationRequest.Type;

export const GetSlotTypeRequest = GetIntentRequest;

export type GetSlotTypeRequest = typeof GetSlotTypeRequest.Type;

export const GetSlotTypeVersionsRequest = GetIntentVersionsRequest;

export type GetSlotTypeVersionsRequest = typeof GetSlotTypeVersionsRequest.Type;

export const GetSlotTypesRequest = GetIntentsRequest;

export type GetSlotTypesRequest = typeof GetSlotTypesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const AccessDeniedException = BadRequestException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Intent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    intentVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "Intent" }),
);

export type Intent = typeof Intent.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Locale" }),
);

export type Locale = typeof Locale.Type;

export const CodeHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    messageVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
    ),
  }).annotate({ identifier: "CodeHook" }),
);

export type CodeHook = typeof CodeHook.Type;

export const KendraConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kendraIndex: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    queryFilterString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinCodePoints(0))),
    ),
    role: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "KendraConfiguration" }),
);

export type KendraConfiguration = typeof KendraConfiguration.Type;

export const InputContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }).annotate({ identifier: "InputContext" }),
);

export type InputContext = typeof InputContext.Type;

export const OutputContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    timeToLiveInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    turnsToLive: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
  }).annotate({ identifier: "OutputContext" }),
);

export type OutputContext = typeof OutputContext.Type;

export const EnumerationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
    ),
    synonyms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(140),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "EnumerationValue" }),
);

export type EnumerationValue = typeof EnumerationValue.Type;

export const SlotValueSelectionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotValueSelectionStrategy" }),
);

export type SlotValueSelectionStrategy = typeof SlotValueSelectionStrategy.Type;

export const ReferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceType" }),
);

export type ReferenceType = typeof ReferenceType.Type;

export const ResourceReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ResourceReference" }),
);

export type ResourceReference = typeof ResourceReference.Type;

export const ChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelType" }),
);

export type ChannelType = typeof ChannelType.Type;

export const ChannelConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ChannelConfigurationMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ChannelConfigurationMap = typeof ChannelConfigurationMap.Type;

export const ChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelStatus" }),
);

export type ChannelStatus = typeof ChannelStatus.Type;

export const BuiltinIntentSlot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BuiltinIntentSlot" }),
);

export type BuiltinIntentSlot = typeof BuiltinIntentSlot.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ExportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportType" }),
);

export type ExportType = typeof ExportType.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const MergeStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MergeStrategy" }),
);

export type MergeStrategy = typeof MergeStrategy.Type;

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = typeof ImportStatus.Type;

export const IntentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "IntentMetadata" }),
);

export type IntentMetadata = typeof IntentMetadata.Type;

export const MigrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationStatus" }),
);

export type MigrationStatus = typeof MigrationStatus.Type;

export const MigrationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationStrategy" }),
);

export type MigrationStrategy = typeof MigrationStrategy.Type;

export const MigrationSortAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationSortAttribute" }),
);

export type MigrationSortAttribute = typeof MigrationSortAttribute.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const SlotTypeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SlotTypeMetadata" }),
);

export type SlotTypeMetadata = typeof SlotTypeMetadata.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ProcessBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProcessBehavior" }),
);

export type ProcessBehavior = typeof ProcessBehavior.Type;

export const SlotConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlotConstraint" }),
);

export type SlotConstraint = typeof SlotConstraint.Type;

export const ObfuscationSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ObfuscationSetting" }),
);

export type ObfuscationSetting = typeof ObfuscationSetting.Type;

export const FulfillmentActivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FulfillmentActivityType" }),
);

export type FulfillmentActivityType = typeof FulfillmentActivityType.Type;

export const SlotTypeRegexConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pattern: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "SlotTypeRegexConfiguration" }),
);

export type SlotTypeRegexConfiguration = typeof SlotTypeRegexConfiguration.Type;

export const MigrationAlertType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationAlertType" }),
);

export type MigrationAlertType = typeof MigrationAlertType.Type;

export const UtteranceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    utteranceString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    distinctUsers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    firstUtteredDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUtteredDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "UtteranceData" }),
);

export type UtteranceData = typeof UtteranceData.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const SlotDefaultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(202),
    ),
  }).annotate({ identifier: "SlotDefaultValue" }),
);

export type SlotDefaultValue = typeof SlotDefaultValue.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const BotMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "BotMetadata" }),
);

export type BotMetadata = typeof BotMetadata.Type;

export const GetBuiltinIntentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(optionalRestJsonMember(Locale)),
    signatureContains: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type GetBuiltinIntentsRequest = typeof GetBuiltinIntentsRequest.Type;

export const GetBuiltinSlotTypesRequest = GetBuiltinIntentsRequest;

export type GetBuiltinSlotTypesRequest = typeof GetBuiltinSlotTypesRequest.Type;

export const BuiltinIntentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    supportedLocales: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Locale)),
    ),
  }).annotate({ identifier: "BuiltinIntentMetadata" }),
);

export type BuiltinIntentMetadata = typeof BuiltinIntentMetadata.Type;

export const BuiltinSlotTypeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    supportedLocales: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Locale)),
    ),
  }).annotate({ identifier: "BuiltinSlotTypeMetadata" }),
);

export type BuiltinSlotTypeMetadata = typeof BuiltinSlotTypeMetadata.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    referenceType: Schema_optionalKey(optionalRestJsonMember(ReferenceType)),
    exampleReference: Schema_optionalKey(
      optionalRestJsonMember(ResourceReference),
    ),
  }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const GetBotChannelAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      botAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      botName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      createdDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
      botConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ChannelConfigurationMap),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ChannelStatus)),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBotChannelAssociationResponseContent =
  typeof GetBotChannelAssociationResponseContent.Type;

export const BotChannelAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    botAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    botConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ChannelConfigurationMap),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ChannelStatus)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BotChannelAssociation" }),
);

export type BotChannelAssociation = typeof BotChannelAssociation.Type;

export const GetBuiltinIntentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      signature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      supportedLocales: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Locale)),
      ),
      slots: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BuiltinIntentSlot)),
      ),
    }),
);

export type GetBuiltinIntentResponseContent =
  typeof GetBuiltinIntentResponseContent.Type;

export const GetExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_6,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    resourceType: ResourceType,
    exportType: ExportType,
  }),
);

export type GetExportRequest = typeof GetExportRequest.Type;

export const GetExportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    exportType: Schema_optionalKey(optionalRestJsonMember(ExportType)),
    exportStatus: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetExportResponseContent = typeof GetExportResponseContent.Type;

export const GetImportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    mergeStrategy: Schema_optionalKey(optionalRestJsonMember(MergeStrategy)),
    importId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    importStatus: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetImportResponseContent = typeof GetImportResponseContent.Type;

export const GetIntentVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IntentMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetIntentVersionsResponseContent =
  typeof GetIntentVersionsResponseContent.Type;

export const GetIntentsResponseContent = GetIntentVersionsResponseContent;

export type GetIntentsResponseContent = typeof GetIntentsResponseContent.Type;

export const StartMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    v1BotName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    v1BotVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    v2BotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_9,
    ),
    v2BotRole: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    migrationStrategy: MigrationStrategy,
  }),
);

export type StartMigrationRequest = typeof StartMigrationRequest.Type;

export const StartMigrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      v1BotName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      v1BotVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      v1BotLocale: Schema_optionalKey(optionalRestJsonMember(Locale)),
      v2BotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      v2BotRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      migrationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      migrationStrategy: Schema_optionalKey(
        optionalRestJsonMember(MigrationStrategy),
      ),
      migrationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type StartMigrationResponseContent =
  typeof StartMigrationResponseContent.Type;

export const MigrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    migrationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
    v1BotName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    v1BotVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    v1BotLocale: Schema_optionalKey(optionalRestJsonMember(Locale)),
    v2BotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(10),
          schemaPattern_7,
        ),
      ),
    ),
    v2BotRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    migrationStatus: Schema_optionalKey(
      optionalRestJsonMember(MigrationStatus),
    ),
    migrationStrategy: Schema_optionalKey(
      optionalRestJsonMember(MigrationStrategy),
    ),
    migrationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MigrationSummary" }),
);

export type MigrationSummary = typeof MigrationSummary.Type;

export const GetMigrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortByAttribute: Schema_optionalKey(
      optionalRestJsonMember(MigrationSortAttribute),
    ),
    sortByOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    v1BotNameContains: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    migrationStatusEquals: Schema_optionalKey(
      optionalRestJsonMember(MigrationStatus),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetMigrationsRequest = typeof GetMigrationsRequest.Type;

export const GetSlotTypeVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      slotTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlotTypeMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSlotTypeVersionsResponseContent =
  typeof GetSlotTypeVersionsResponseContent.Type;

export const GetSlotTypesResponseContent = GetSlotTypeVersionsResponseContent;

export type GetSlotTypesResponseContent =
  typeof GetSlotTypesResponseContent.Type;

export const GetUtterancesViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    botVersions: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    statusType: StatusType,
  }),
);

export type GetUtterancesViewRequest = typeof GetUtterancesViewRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payload: Schema_String,
    resourceType: ResourceType,
    mergeStrategy: MergeStrategy,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type StartImportRequest = typeof StartImportRequest.Type;

export const StartImportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    mergeStrategy: Schema_optionalKey(optionalRestJsonMember(MergeStrategy)),
    importId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    importStatus: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type StartImportResponseContent = typeof StartImportResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const FulfillmentActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: FulfillmentActivityType,
    codeHook: Schema_optionalKey(optionalRestJsonMember(CodeHook)),
  }).annotate({ identifier: "FulfillmentActivity" }),
);

export type FulfillmentActivity = typeof FulfillmentActivity.Type;

export const SlotTypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regexConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SlotTypeRegexConfiguration),
    ),
  }).annotate({ identifier: "SlotTypeConfiguration" }),
);

export type SlotTypeConfiguration = typeof SlotTypeConfiguration.Type;

export const MigrationAlert = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(MigrationAlertType)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    details: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    referenceURLs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "MigrationAlert" }),
);

export type MigrationAlert = typeof MigrationAlert.Type;

export const UtteranceList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    utterances: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UtteranceData)),
    ),
  }).annotate({ identifier: "UtteranceList" }),
);

export type UtteranceList = typeof UtteranceList.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: ContentType,
    content: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    groupNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const SlotDefaultValueSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultValueList: Schema_Array(SlotDefaultValue).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "SlotDefaultValueSpec" }),
);

export type SlotDefaultValueSpec = typeof SlotDefaultValueSpec.Type;

export const LogSettingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logType: Schema_optionalKey(optionalRestJsonMember(LogType)),
    destination: Schema_optionalKey(optionalRestJsonMember(Destination)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
    ),
    resourcePrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "LogSettingsResponse" }),
);

export type LogSettingsResponse = typeof LogSettingsResponse.Type;

export const LogSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logType: LogType,
    destination: Destination,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
  }).annotate({ identifier: "LogSettingsRequest" }),
);

export type LogSettingsRequest = typeof LogSettingsRequest.Type;

export const GetBotVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bots: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetBotVersionsResponseContent =
  typeof GetBotVersionsResponseContent.Type;

export const GetBotsResponseContent = GetBotVersionsResponseContent;

export type GetBotsResponseContent = typeof GetBotsResponseContent.Type;

export const GetBuiltinIntentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      intents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BuiltinIntentMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBuiltinIntentsResponseContent =
  typeof GetBuiltinIntentsResponseContent.Type;

export const GetBuiltinSlotTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      slotTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BuiltinSlotTypeMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBuiltinSlotTypesResponseContent =
  typeof GetBuiltinSlotTypesResponseContent.Type;

export const GetBotChannelAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botChannelAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotChannelAssociation)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBotChannelAssociationsResponseContent =
  typeof GetBotChannelAssociationsResponseContent.Type;

export const GetMigrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      migrationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MigrationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetMigrationsResponseContent =
  typeof GetMigrationsResponseContent.Type;

export const CreateSlotTypeVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      enumerationValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EnumerationValue).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10000),
          ),
        ),
      ),
      lastUpdatedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      valueSelectionStrategy: Schema_optionalKey(
        optionalRestJsonMember(SlotValueSelectionStrategy),
      ),
      parentSlotTypeSignature: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_3,
          ),
        ),
      ),
      slotTypeConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SlotTypeConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type CreateSlotTypeVersionResponseContent =
  typeof CreateSlotTypeVersionResponseContent.Type;

export const GetSlotTypeResponseContent = CreateSlotTypeVersionResponseContent;

export type GetSlotTypeResponseContent = typeof GetSlotTypeResponseContent.Type;

export const PutSlotTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    enumerationValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnumerationValue).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10000),
        ),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    valueSelectionStrategy: Schema_optionalKey(
      optionalRestJsonMember(SlotValueSelectionStrategy),
    ),
    createVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parentSlotTypeSignature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    slotTypeConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SlotTypeConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type PutSlotTypeRequest = typeof PutSlotTypeRequest.Type;

export const PutSlotTypeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    enumerationValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnumerationValue).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10000),
        ),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    valueSelectionStrategy: Schema_optionalKey(
      optionalRestJsonMember(SlotValueSelectionStrategy),
    ),
    createVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parentSlotTypeSignature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    slotTypeConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SlotTypeConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type PutSlotTypeResponseContent = typeof PutSlotTypeResponseContent.Type;

export const GetMigrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      migrationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      v1BotName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      v1BotVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      v1BotLocale: Schema_optionalKey(optionalRestJsonMember(Locale)),
      v2BotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_7,
          ),
        ),
      ),
      v2BotRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      migrationStatus: Schema_optionalKey(
        optionalRestJsonMember(MigrationStatus),
      ),
      migrationStrategy: Schema_optionalKey(
        optionalRestJsonMember(MigrationStrategy),
      ),
      migrationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      alerts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MigrationAlert)),
      ),
    }),
);

export type GetMigrationResponseContent =
  typeof GetMigrationResponseContent.Type;

export const GetUtterancesViewResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      botName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      utterances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UtteranceList)),
      ),
    }),
  );

export type GetUtterancesViewResponseContent =
  typeof GetUtterancesViewResponseContent.Type;

export const Prompt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messages: Schema_Array(Message).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(15),
    ),
    maxAttempts: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    responseCard: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50000),
        ),
      ),
    ),
  }).annotate({ identifier: "Prompt" }),
);

export type Prompt = typeof Prompt.Type;

export const Statement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messages: Schema_Array(Message).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(15),
    ),
    responseCard: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50000),
        ),
      ),
    ),
  }).annotate({ identifier: "Statement" }),
);

export type Statement = typeof Statement.Type;

export const ConversationLogsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logSettings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LogSettingsResponse)),
    ),
    iamRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "ConversationLogsResponse" }),
);

export type ConversationLogsResponse = typeof ConversationLogsResponse.Type;

export const ConversationLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logSettings: Schema_Array(LogSettingsRequest),
    iamRoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "ConversationLogsRequest" }),
);

export type ConversationLogsRequest = typeof ConversationLogsRequest.Type;

export const Slot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_10,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    slotConstraint: SlotConstraint,
    slotType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    slotTypeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    valueElicitationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    sampleUtterances: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    responseCard: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50000),
        ),
      ),
    ),
    obfuscationSetting: Schema_optionalKey(
      optionalRestJsonMember(ObfuscationSetting),
    ),
    defaultValueSpec: Schema_optionalKey(
      optionalRestJsonMember(SlotDefaultValueSpec),
    ),
  }).annotate({ identifier: "Slot" }),
);

export type Slot = typeof Slot.Type;

export const CreateBotVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      intents: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Intent))),
      clarificationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
      abortStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      idleSessionTTLInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      voiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      locale: Schema_optionalKey(optionalRestJsonMember(Locale)),
      childDirected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      enableModelImprovements: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      detectSentiment: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type CreateBotVersionResponseContent =
  typeof CreateBotVersionResponseContent.Type;

export const GetBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    intents: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Intent))),
    enableModelImprovements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    nluIntentConfidenceThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    clarificationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    abortStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    voiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    locale: Schema_optionalKey(optionalRestJsonMember(Locale)),
    childDirected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    detectSentiment: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetBotResponseContent = typeof GetBotResponseContent.Type;

export const PutBotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    intents: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Intent))),
    enableModelImprovements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    nluIntentConfidenceThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    clarificationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    abortStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    voiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    processBehavior: Schema_optionalKey(
      optionalRestJsonMember(ProcessBehavior),
    ),
    locale: Locale,
    childDirected: Schema_Boolean,
    detectSentiment: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type PutBotRequest = typeof PutBotRequest.Type;

export const PutBotResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    intents: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Intent))),
    enableModelImprovements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    nluIntentConfidenceThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    clarificationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    abortStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    idleSessionTTLInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    voiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    locale: Schema_optionalKey(optionalRestJsonMember(Locale)),
    childDirected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    detectSentiment: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type PutBotResponseContent = typeof PutBotResponseContent.Type;

export const FollowUpPrompt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prompt: Prompt,
    rejectionStatement: Statement,
  }).annotate({ identifier: "FollowUpPrompt" }),
);

export type FollowUpPrompt = typeof FollowUpPrompt.Type;

export const GetBotAliasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    conversationLogs: Schema_optionalKey(
      optionalRestJsonMember(ConversationLogsResponse),
    ),
  }),
);

export type GetBotAliasResponseContent = typeof GetBotAliasResponseContent.Type;

export const PutBotAliasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    conversationLogs: Schema_optionalKey(
      optionalRestJsonMember(ConversationLogsResponse),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type PutBotAliasResponseContent = typeof PutBotAliasResponseContent.Type;

export const BotAliasMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    conversationLogs: Schema_optionalKey(
      optionalRestJsonMember(ConversationLogsResponse),
    ),
  }).annotate({ identifier: "BotAliasMetadata" }),
);

export type BotAliasMetadata = typeof BotAliasMetadata.Type;

export const PutBotAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    botVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    botName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    conversationLogs: Schema_optionalKey(
      optionalRestJsonMember(ConversationLogsRequest),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type PutBotAliasRequest = typeof PutBotAliasRequest.Type;

export const CreateIntentVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      slots: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Slot).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      sampleUtterances: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(1500)),
        ),
      ),
      confirmationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
      rejectionStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
      followUpPrompt: Schema_optionalKey(
        optionalRestJsonMember(FollowUpPrompt),
      ),
      conclusionStatement: Schema_optionalKey(
        optionalRestJsonMember(Statement),
      ),
      dialogCodeHook: Schema_optionalKey(optionalRestJsonMember(CodeHook)),
      fulfillmentActivity: Schema_optionalKey(
        optionalRestJsonMember(FulfillmentActivity),
      ),
      parentIntentSignature: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      lastUpdatedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kendraConfiguration: Schema_optionalKey(
        optionalRestJsonMember(KendraConfiguration),
      ),
      inputContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InputContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      outputContexts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OutputContext).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type CreateIntentVersionResponseContent =
  typeof CreateIntentVersionResponseContent.Type;

export const GetIntentResponseContent = CreateIntentVersionResponseContent;

export type GetIntentResponseContent = typeof GetIntentResponseContent.Type;

export const PutIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    slots: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Slot).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    sampleUtterances: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1500)),
      ),
    ),
    confirmationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    rejectionStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    followUpPrompt: Schema_optionalKey(optionalRestJsonMember(FollowUpPrompt)),
    conclusionStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    dialogCodeHook: Schema_optionalKey(optionalRestJsonMember(CodeHook)),
    fulfillmentActivity: Schema_optionalKey(
      optionalRestJsonMember(FulfillmentActivity),
    ),
    parentIntentSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kendraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KendraConfiguration),
    ),
    inputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    outputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type PutIntentRequest = typeof PutIntentRequest.Type;

export const PutIntentResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    slots: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Slot).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    sampleUtterances: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1500)),
      ),
    ),
    confirmationPrompt: Schema_optionalKey(optionalRestJsonMember(Prompt)),
    rejectionStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    followUpPrompt: Schema_optionalKey(optionalRestJsonMember(FollowUpPrompt)),
    conclusionStatement: Schema_optionalKey(optionalRestJsonMember(Statement)),
    dialogCodeHook: Schema_optionalKey(optionalRestJsonMember(CodeHook)),
    fulfillmentActivity: Schema_optionalKey(
      optionalRestJsonMember(FulfillmentActivity),
    ),
    parentIntentSignature: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    lastUpdatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createVersion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kendraConfiguration: Schema_optionalKey(
      optionalRestJsonMember(KendraConfiguration),
    ),
    inputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    outputContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OutputContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type PutIntentResponseContent = typeof PutIntentResponseContent.Type;

export const GetBotAliasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BotAliases: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BotAliasMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetBotAliasesResponseContent =
  typeof GetBotAliasesResponseContent.Type;
