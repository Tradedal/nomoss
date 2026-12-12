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
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[sS]3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?![ _\u02BC'%-])[a-zA-Z0-9 _\u02BC'%-]{0,62}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9., _\u02BC'%-]){0,500}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][-.a-z0-9]{0,62}:kms:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:key\\/.{0,1019}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?![-])[a-zA-Z0-9-]{1,62}[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:scn(?::([a-z0-9-]+):([0-9]+):instance)?\\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})[-_./A-Za-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:scn:([a-z0-9-]+):([0-9]+):instance\\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\\/namespaces\\/[^/]+\\/datasets\\/[^/]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[/A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_/A-Za-z0-9:]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\\/.{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[/A-Za-z0-9._:*()'!=?&+;@-]+$", "u"),
  ),
);

export const CreateBillOfMaterialsImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      s3uri: Schema_String.check(Schema_isMinCodePoints(10), schemaPattern_2),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(126),
          ),
        ),
      ),
    }),
  );

export type CreateBillOfMaterialsImportJobRequest =
  typeof CreateBillOfMaterialsImportJobRequest.Type;

export const CreateBillOfMaterialsImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type CreateBillOfMaterialsImportJobResponseContent =
  typeof CreateBillOfMaterialsImportJobResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateDataIntegrationFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
  );

export type CreateDataIntegrationFlowResponseContent =
  typeof CreateDataIntegrationFlowResponseContent.Type;

export const DeleteDataIntegrationFlowRequest =
  CreateDataIntegrationFlowResponseContent;

export type DeleteDataIntegrationFlowRequest =
  typeof DeleteDataIntegrationFlowRequest.Type;

export const DeleteDataIntegrationFlowResponseContent =
  CreateDataIntegrationFlowResponseContent;

export type DeleteDataIntegrationFlowResponseContent =
  typeof DeleteDataIntegrationFlowResponseContent.Type;

export const DeleteDataLakeDatasetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      namespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(75),
        schemaPattern_4,
      ),
    }),
);

export type DeleteDataLakeDatasetRequest =
  typeof DeleteDataLakeDatasetRequest.Type;

export const DeleteDataLakeDatasetResponseContent =
  DeleteDataLakeDatasetRequest;

export type DeleteDataLakeDatasetResponseContent =
  typeof DeleteDataLakeDatasetResponseContent.Type;

export const DeleteDataLakeNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
    }),
);

export type DeleteDataLakeNamespaceRequest =
  typeof DeleteDataLakeNamespaceRequest.Type;

export const DeleteDataLakeNamespaceResponseContent =
  DeleteDataLakeNamespaceRequest;

export type DeleteDataLakeNamespaceResponseContent =
  typeof DeleteDataLakeNamespaceResponseContent.Type;

export const DeleteInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteInstanceRequest = typeof DeleteInstanceRequest.Type;

export const GetBillOfMaterialsImportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      jobId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetBillOfMaterialsImportJobRequest =
  typeof GetBillOfMaterialsImportJobRequest.Type;

export const GetDataIntegrationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      eventId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetDataIntegrationEventRequest =
  typeof GetDataIntegrationEventRequest.Type;

export const GetDataIntegrationFlowRequest =
  CreateDataIntegrationFlowResponseContent;

export type GetDataIntegrationFlowRequest =
  typeof GetDataIntegrationFlowRequest.Type;

export const GetDataIntegrationFlowExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      flowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      executionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type GetDataIntegrationFlowExecutionRequest =
  typeof GetDataIntegrationFlowExecutionRequest.Type;

export const GetDataLakeDatasetRequest = DeleteDataLakeDatasetRequest;

export type GetDataLakeDatasetRequest = typeof GetDataLakeDatasetRequest.Type;

export const GetDataLakeNamespaceRequest = DeleteDataLakeNamespaceRequest;

export type GetDataLakeNamespaceRequest =
  typeof GetDataLakeNamespaceRequest.Type;

export const GetInstanceRequest = DeleteInstanceRequest;

export type GetInstanceRequest = typeof GetInstanceRequest.Type;

export const ListDataIntegrationFlowExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      flowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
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
    }),
  );

export type ListDataIntegrationFlowExecutionsRequest =
  typeof ListDataIntegrationFlowExecutionsRequest.Type;

export const ListDataIntegrationFlowsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
    }),
);

export type ListDataIntegrationFlowsRequest =
  typeof ListDataIntegrationFlowsRequest.Type;

export const ListDataLakeDatasetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      namespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
    }),
);

export type ListDataLakeDatasetsRequest =
  typeof ListDataLakeDatasetsRequest.Type;

export const ListDataLakeNamespacesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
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
    }),
);

export type ListDataLakeNamespacesRequest =
  typeof ListDataLakeNamespacesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const SendDataIntegrationEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type SendDataIntegrationEventResponseContent =
  typeof SendDataIntegrationEventResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_9,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDataLakeDatasetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      namespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(75),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type UpdateDataLakeDatasetRequest =
  typeof UpdateDataLakeDatasetRequest.Type;

export const UpdateDataLakeNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
);

export type UpdateDataLakeNamespaceRequest =
  typeof UpdateDataLakeNamespaceRequest.Type;

export const UpdateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    instanceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
    instanceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(501),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateInstanceRequest = typeof UpdateInstanceRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const DataLakeNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_9,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    createdTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DataLakeNamespace" }),
);

export type DataLakeNamespace = typeof DataLakeNamespace.Type;

export const DataIntegrationEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataIntegrationEventType" }),
);

export type DataIntegrationEventType = typeof DataIntegrationEventType.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceState" }),
);

export type InstanceState = typeof InstanceState.Type;

export const DataIntegrationFlowSourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataIntegrationFlowSourceType" }),
);

export type DataIntegrationFlowSourceType =
  typeof DataIntegrationFlowSourceType.Type;

export const DataIntegrationFlowTransformationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataIntegrationFlowTransformationType",
    }),
  );

export type DataIntegrationFlowTransformationType =
  typeof DataIntegrationFlowTransformationType.Type;

export const DataIntegrationFlowSQLTransformationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      query: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65535),
      ),
    }).annotate({
      identifier: "DataIntegrationFlowSQLTransformationConfiguration",
    }),
  );

export type DataIntegrationFlowSQLTransformationConfiguration =
  typeof DataIntegrationFlowSQLTransformationConfiguration.Type;

export const DataIntegrationFlowTargetType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataIntegrationFlowTargetType" }),
);

export type DataIntegrationFlowTargetType =
  typeof DataIntegrationFlowTargetType.Type;

export const DataLakeDatasetPrimaryKeyField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "DataLakeDatasetPrimaryKeyField" }),
);

export type DataLakeDatasetPrimaryKeyField =
  typeof DataLakeDatasetPrimaryKeyField.Type;

export const ConfigurationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationJobStatus" }),
);

export type ConfigurationJobStatus = typeof ConfigurationJobStatus.Type;

export const DataIntegrationFlowExecutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataIntegrationFlowExecutionStatus",
    }),
  );

export type DataIntegrationFlowExecutionStatus =
  typeof DataIntegrationFlowExecutionStatus.Type;

export const DataIntegrationFlowExecutionOutputMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      diagnosticReportsRootS3URI: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
    }).annotate({ identifier: "DataIntegrationFlowExecutionOutputMetadata" }),
  );

export type DataIntegrationFlowExecutionOutputMetadata =
  typeof DataIntegrationFlowExecutionOutputMetadata.Type;

export const DataIntegrationEventDatasetOperationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataIntegrationEventDatasetOperationType",
    }),
  );

export type DataIntegrationEventDatasetOperationType =
  typeof DataIntegrationEventDatasetOperationType.Type;

export const DataLakeDatasetSchemaFieldType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DataLakeDatasetSchemaFieldType" }),
);

export type DataLakeDatasetSchemaFieldType =
  typeof DataLakeDatasetSchemaFieldType.Type;

export const DataIntegrationFlowS3Source = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_14,
      ),
      key: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_18,
      ),
    }).annotate({ identifier: "DataIntegrationFlowS3Source" }),
);

export type DataIntegrationFlowS3Source =
  typeof DataIntegrationFlowS3Source.Type;

export const DataIntegrationFlowDatasetSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1011),
        schemaPattern_13,
      ),
    }).annotate({ identifier: "DataIntegrationFlowDatasetSource" }),
  );

export type DataIntegrationFlowDatasetSource =
  typeof DataIntegrationFlowDatasetSource.Type;

export const DataIntegrationFlowFileType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataIntegrationFlowFileType" }),
);

export type DataIntegrationFlowFileType =
  typeof DataIntegrationFlowFileType.Type;

export const DataIntegrationFlowLoadType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataIntegrationFlowLoadType" }),
);

export type DataIntegrationFlowLoadType =
  typeof DataIntegrationFlowLoadType.Type;

export const DataLakeDatasetPartitionTransformType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataLakeDatasetPartitionTransformType",
    }),
  );

export type DataLakeDatasetPartitionTransformType =
  typeof DataLakeDatasetPartitionTransformType.Type;

export const DataIntegrationEventDatasetLoadStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataIntegrationEventDatasetLoadStatus",
    }),
  );

export type DataIntegrationEventDatasetLoadStatus =
  typeof DataIntegrationEventDatasetLoadStatus.Type;

export const DataIntegrationFlowDedupeStrategyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataIntegrationFlowDedupeStrategyType",
    }),
  );

export type DataIntegrationFlowDedupeStrategyType =
  typeof DataIntegrationFlowDedupeStrategyType.Type;

export const DataIntegrationFlowFieldPriorityDedupeSortOrder =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataIntegrationFlowFieldPriorityDedupeSortOrder",
    }),
  );

export type DataIntegrationFlowFieldPriorityDedupeSortOrder =
  typeof DataIntegrationFlowFieldPriorityDedupeSortOrder.Type;

export const CreateDataLakeNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDataLakeNamespaceRequest =
  typeof CreateDataLakeNamespaceRequest.Type;

export const CreateInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
    instanceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(501),
          schemaPattern_6,
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_7),
      ),
    ),
    webAppDnsDomain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(126),
        ),
      ),
    ),
  }),
);

export type CreateInstanceRequest = typeof CreateInstanceRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_9,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDataLakeNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespace: DataLakeNamespace,
    }),
  );

export type CreateDataLakeNamespaceResponseContent =
  typeof CreateDataLakeNamespaceResponseContent.Type;

export const GetDataLakeNamespaceResponseContent =
  CreateDataLakeNamespaceResponseContent;

export type GetDataLakeNamespaceResponseContent =
  typeof GetDataLakeNamespaceResponseContent.Type;

export const ListDataLakeNamespacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaces: Schema_Array(DataLakeNamespace).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDataLakeNamespacesResponseContent =
  typeof ListDataLakeNamespacesResponseContent.Type;

export const UpdateDataLakeNamespaceResponseContent =
  CreateDataLakeNamespaceResponseContent;

export type UpdateDataLakeNamespaceResponseContent =
  typeof UpdateDataLakeNamespaceResponseContent.Type;

export const ListDataIntegrationEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      eventType: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationEventType),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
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
    }),
  );

export type ListDataIntegrationEventsRequest =
  typeof ListDataIntegrationEventsRequest.Type;

export const ListInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    instanceNameFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    instanceStateFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InstanceState).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(6),
        ),
      ),
    ),
  }),
);

export type ListInstancesRequest = typeof ListInstancesRequest.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    awsAccountId: Schema_String.check(schemaPattern_12),
    state: InstanceState,
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    webAppDnsDomain: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    instanceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
    instanceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(501),
          schemaPattern_6,
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_7),
      ),
    ),
    versionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Instance" }),
);

export type Instance = typeof Instance.Type;

export const DataIntegrationFlowTransformation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      transformationType: DataIntegrationFlowTransformationType,
      sqlTransformation: Schema_optionalKey(
        optionalRestJsonMember(
          DataIntegrationFlowSQLTransformationConfiguration,
        ),
      ),
    }).annotate({ identifier: "DataIntegrationFlowTransformation" }),
  );

export type DataIntegrationFlowTransformation =
  typeof DataIntegrationFlowTransformation.Type;

export const BillOfMaterialsImportJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    jobId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    status: ConfigurationJobStatus,
    s3uri: Schema_String.check(Schema_isMinCodePoints(10), schemaPattern_2),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BillOfMaterialsImportJob" }),
);

export type BillOfMaterialsImportJob = typeof BillOfMaterialsImportJob.Type;

export const DataIntegrationEventDatasetTargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1011),
        schemaPattern_13,
      ),
      operationType: DataIntegrationEventDatasetOperationType,
    }).annotate({
      identifier: "DataIntegrationEventDatasetTargetConfiguration",
    }),
  );

export type DataIntegrationEventDatasetTargetConfiguration =
  typeof DataIntegrationEventDatasetTargetConfiguration.Type;

export const DataLakeDatasetSchemaField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    type: DataLakeDatasetSchemaFieldType,
    isRequired: Schema_Boolean,
  }).annotate({ identifier: "DataLakeDatasetSchemaField" }),
);

export type DataLakeDatasetSchemaField = typeof DataLakeDatasetSchemaField.Type;

export const DataIntegrationFlowExecutionSourceInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceType: DataIntegrationFlowSourceType,
      s3Source: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowS3Source),
      ),
      datasetSource: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowDatasetSource),
      ),
    }).annotate({ identifier: "DataIntegrationFlowExecutionSourceInfo" }),
  );

export type DataIntegrationFlowExecutionSourceInfo =
  typeof DataIntegrationFlowExecutionSourceInfo.Type;

export const DataIntegrationFlowS3Options = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileType: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowFileType),
      ),
    }).annotate({ identifier: "DataIntegrationFlowS3Options" }),
);

export type DataIntegrationFlowS3Options =
  typeof DataIntegrationFlowS3Options.Type;

export const DataLakeDatasetPartitionFieldTransform =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: DataLakeDatasetPartitionTransformType,
    }).annotate({ identifier: "DataLakeDatasetPartitionFieldTransform" }),
  );

export type DataLakeDatasetPartitionFieldTransform =
  typeof DataLakeDatasetPartitionFieldTransform.Type;

export const DataIntegrationEventDatasetLoadExecutionDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: DataIntegrationEventDatasetLoadStatus,
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "DataIntegrationEventDatasetLoadExecutionDetails",
    }),
  );

export type DataIntegrationEventDatasetLoadExecutionDetails =
  typeof DataIntegrationEventDatasetLoadExecutionDetails.Type;

export const DataIntegrationFlowFieldPriorityDedupeField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      sortOrder: DataIntegrationFlowFieldPriorityDedupeSortOrder,
    }).annotate({ identifier: "DataIntegrationFlowFieldPriorityDedupeField" }),
  );

export type DataIntegrationFlowFieldPriorityDedupeField =
  typeof DataIntegrationFlowFieldPriorityDedupeField.Type;

export const CreateInstanceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instance: Instance,
    }),
);

export type CreateInstanceResponseContent =
  typeof CreateInstanceResponseContent.Type;

export const DeleteInstanceResponseContent = CreateInstanceResponseContent;

export type DeleteInstanceResponseContent =
  typeof DeleteInstanceResponseContent.Type;

export const GetInstanceResponseContent = CreateInstanceResponseContent;

export type GetInstanceResponseContent = typeof GetInstanceResponseContent.Type;

export const ListInstancesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instances: Schema_Array(Instance),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type ListInstancesResponseContent =
  typeof ListInstancesResponseContent.Type;

export const UpdateInstanceResponseContent = CreateInstanceResponseContent;

export type UpdateInstanceResponseContent =
  typeof UpdateInstanceResponseContent.Type;

export const GetBillOfMaterialsImportJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      job: BillOfMaterialsImportJob,
    }),
  );

export type GetBillOfMaterialsImportJobResponseContent =
  typeof GetBillOfMaterialsImportJobResponseContent.Type;

export const SendDataIntegrationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      eventType: DataIntegrationEventType,
      data: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1048576),
      ),
      eventGroupId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      eventTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(126),
          ),
        ),
      ),
      datasetTarget: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationEventDatasetTargetConfiguration),
      ),
    }),
);

export type SendDataIntegrationEventRequest =
  typeof SendDataIntegrationEventRequest.Type;

export const DataLakeDatasetSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_11,
    ),
    fields: Schema_Array(DataLakeDatasetSchemaField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(500),
    ),
    primaryKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakeDatasetPrimaryKeyField).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "DataLakeDatasetSchema" }),
);

export type DataLakeDatasetSchema = typeof DataLakeDatasetSchema.Type;

export const DataIntegrationFlowExecution = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      flowName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      executionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowExecutionStatus),
      ),
      sourceInfo: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowExecutionSourceInfo),
      ),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      outputMetadata: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowExecutionOutputMetadata),
      ),
    }).annotate({ identifier: "DataIntegrationFlowExecution" }),
);

export type DataIntegrationFlowExecution =
  typeof DataIntegrationFlowExecution.Type;

export const DataIntegrationFlowS3SourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_14,
      ),
      prefix: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(700),
        schemaPattern_15,
      ),
      options: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowS3Options),
      ),
    }).annotate({ identifier: "DataIntegrationFlowS3SourceConfiguration" }),
  );

export type DataIntegrationFlowS3SourceConfiguration =
  typeof DataIntegrationFlowS3SourceConfiguration.Type;

export const DataIntegrationFlowS3TargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_14,
      ),
      prefix: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(700),
        schemaPattern_15,
      ),
      options: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowS3Options),
      ),
    }).annotate({ identifier: "DataIntegrationFlowS3TargetConfiguration" }),
  );

export type DataIntegrationFlowS3TargetConfiguration =
  typeof DataIntegrationFlowS3TargetConfiguration.Type;

export const DataLakeDatasetPartitionField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_4,
      ),
      transform: DataLakeDatasetPartitionFieldTransform,
    }).annotate({ identifier: "DataLakeDatasetPartitionField" }),
);

export type DataLakeDatasetPartitionField =
  typeof DataLakeDatasetPartitionField.Type;

export const DataIntegrationEventDatasetTargetDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1011),
        schemaPattern_13,
      ),
      operationType: DataIntegrationEventDatasetOperationType,
      datasetLoadExecution: DataIntegrationEventDatasetLoadExecutionDetails,
    }).annotate({ identifier: "DataIntegrationEventDatasetTargetDetails" }),
  );

export type DataIntegrationEventDatasetTargetDetails =
  typeof DataIntegrationEventDatasetTargetDetails.Type;

export const DataIntegrationFlowFieldPriorityDedupeStrategyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fields: Schema_Array(DataIntegrationFlowFieldPriorityDedupeField).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }).annotate({
      identifier: "DataIntegrationFlowFieldPriorityDedupeStrategyConfiguration",
    }),
  );

export type DataIntegrationFlowFieldPriorityDedupeStrategyConfiguration =
  typeof DataIntegrationFlowFieldPriorityDedupeStrategyConfiguration.Type;

export const GetDataIntegrationFlowExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowExecution: DataIntegrationFlowExecution,
    }),
  );

export type GetDataIntegrationFlowExecutionResponseContent =
  typeof GetDataIntegrationFlowExecutionResponseContent.Type;

export const ListDataIntegrationFlowExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowExecutions: Schema_Array(DataIntegrationFlowExecution),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationFlowExecutionsResponseContent =
  typeof ListDataIntegrationFlowExecutionsResponseContent.Type;

export const DataLakeDatasetPartitionSpec = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fields: Schema_Array(DataLakeDatasetPartitionField).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }).annotate({ identifier: "DataLakeDatasetPartitionSpec" }),
);

export type DataLakeDatasetPartitionSpec =
  typeof DataLakeDatasetPartitionSpec.Type;

export const DataIntegrationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    eventId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    eventType: DataIntegrationEventType,
    eventGroupId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    eventTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    datasetTargetDetails: Schema_optionalKey(
      optionalRestJsonMember(DataIntegrationEventDatasetTargetDetails),
    ),
  }).annotate({ identifier: "DataIntegrationEvent" }),
);

export type DataIntegrationEvent = typeof DataIntegrationEvent.Type;

export const DataIntegrationFlowDedupeStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: DataIntegrationFlowDedupeStrategyType,
      fieldPriority: Schema_optionalKey(
        optionalRestJsonMember(
          DataIntegrationFlowFieldPriorityDedupeStrategyConfiguration,
        ),
      ),
    }).annotate({ identifier: "DataIntegrationFlowDedupeStrategy" }),
  );

export type DataIntegrationFlowDedupeStrategy =
  typeof DataIntegrationFlowDedupeStrategy.Type;

export const CreateDataLakeDatasetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      namespace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(75),
        schemaPattern_4,
      ),
      schema: Schema_optionalKey(optionalRestJsonMember(DataLakeDatasetSchema)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      partitionSpec: Schema_optionalKey(
        optionalRestJsonMember(DataLakeDatasetPartitionSpec),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDataLakeDatasetRequest =
  typeof CreateDataLakeDatasetRequest.Type;

export const DataLakeDataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    namespace: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_4,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(75),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_9,
    ),
    schema: DataLakeDatasetSchema,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    partitionSpec: Schema_optionalKey(
      optionalRestJsonMember(DataLakeDatasetPartitionSpec),
    ),
    createdTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DataLakeDataset" }),
);

export type DataLakeDataset = typeof DataLakeDataset.Type;

export const GetDataIntegrationEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      event: DataIntegrationEvent,
    }),
  );

export type GetDataIntegrationEventResponseContent =
  typeof GetDataIntegrationEventResponseContent.Type;

export const ListDataIntegrationEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      events: Schema_Array(DataIntegrationEvent),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationEventsResponseContent =
  typeof ListDataIntegrationEventsResponseContent.Type;

export const DataIntegrationFlowDatasetOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loadType: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowLoadType),
      ),
      dedupeRecords: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dedupeStrategy: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowDedupeStrategy),
      ),
    }).annotate({ identifier: "DataIntegrationFlowDatasetOptions" }),
  );

export type DataIntegrationFlowDatasetOptions =
  typeof DataIntegrationFlowDatasetOptions.Type;

export const CreateDataLakeDatasetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataset: DataLakeDataset,
    }),
  );

export type CreateDataLakeDatasetResponseContent =
  typeof CreateDataLakeDatasetResponseContent.Type;

export const GetDataLakeDatasetResponseContent =
  CreateDataLakeDatasetResponseContent;

export type GetDataLakeDatasetResponseContent =
  typeof GetDataLakeDatasetResponseContent.Type;

export const ListDataLakeDatasetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasets: Schema_Array(DataLakeDataset).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(20),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDataLakeDatasetsResponseContent =
  typeof ListDataLakeDatasetsResponseContent.Type;

export const UpdateDataLakeDatasetResponseContent =
  CreateDataLakeDatasetResponseContent;

export type UpdateDataLakeDatasetResponseContent =
  typeof UpdateDataLakeDatasetResponseContent.Type;

export const DataIntegrationFlowDatasetSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_16,
      ),
      options: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowDatasetOptions),
      ),
    }).annotate({
      identifier: "DataIntegrationFlowDatasetSourceConfiguration",
    }),
  );

export type DataIntegrationFlowDatasetSourceConfiguration =
  typeof DataIntegrationFlowDatasetSourceConfiguration.Type;

export const DataIntegrationFlowDatasetTargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_16,
      ),
      options: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowDatasetOptions),
      ),
    }).annotate({
      identifier: "DataIntegrationFlowDatasetTargetConfiguration",
    }),
  );

export type DataIntegrationFlowDatasetTargetConfiguration =
  typeof DataIntegrationFlowDatasetTargetConfiguration.Type;

export const DataIntegrationFlowSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceType: DataIntegrationFlowSourceType,
    sourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_10,
    ),
    s3Source: Schema_optionalKey(
      optionalRestJsonMember(DataIntegrationFlowS3SourceConfiguration),
    ),
    datasetSource: Schema_optionalKey(
      optionalRestJsonMember(DataIntegrationFlowDatasetSourceConfiguration),
    ),
  }).annotate({ identifier: "DataIntegrationFlowSource" }),
);

export type DataIntegrationFlowSource = typeof DataIntegrationFlowSource.Type;

export const DataIntegrationFlowTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetType: DataIntegrationFlowTargetType,
    s3Target: Schema_optionalKey(
      optionalRestJsonMember(DataIntegrationFlowS3TargetConfiguration),
    ),
    datasetTarget: Schema_optionalKey(
      optionalRestJsonMember(DataIntegrationFlowDatasetTargetConfiguration),
    ),
  }).annotate({ identifier: "DataIntegrationFlowTarget" }),
);

export type DataIntegrationFlowTarget = typeof DataIntegrationFlowTarget.Type;

export const CreateDataIntegrationFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      sources: Schema_Array(DataIntegrationFlowSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(40),
      ),
      transformation: DataIntegrationFlowTransformation,
      target: DataIntegrationFlowTarget,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateDataIntegrationFlowRequest =
  typeof CreateDataIntegrationFlowRequest.Type;

export const UpdateDataIntegrationFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      sources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataIntegrationFlowSource).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(40),
          ),
        ),
      ),
      transformation: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowTransformation),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(DataIntegrationFlowTarget),
      ),
    }),
  );

export type UpdateDataIntegrationFlowRequest =
  typeof UpdateDataIntegrationFlowRequest.Type;

export const DataIntegrationFlow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    sources: Schema_Array(DataIntegrationFlowSource).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(40),
    ),
    transformation: DataIntegrationFlowTransformation,
    target: DataIntegrationFlowTarget,
    createdTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DataIntegrationFlow" }),
);

export type DataIntegrationFlow = typeof DataIntegrationFlow.Type;

export const GetDataIntegrationFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flow: DataIntegrationFlow,
    }),
  );

export type GetDataIntegrationFlowResponseContent =
  typeof GetDataIntegrationFlowResponseContent.Type;

export const ListDataIntegrationFlowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flows: Schema_Array(DataIntegrationFlow),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDataIntegrationFlowsResponseContent =
  typeof ListDataIntegrationFlowsResponseContent.Type;

export const UpdateDataIntegrationFlowResponseContent =
  GetDataIntegrationFlowResponseContent;

export type UpdateDataIntegrationFlowResponseContent =
  typeof UpdateDataIntegrationFlowResponseContent.Type;
