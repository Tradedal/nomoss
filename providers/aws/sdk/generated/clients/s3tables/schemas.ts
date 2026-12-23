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
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9].*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[-a-z0-9]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:(bucket|storage-lens)\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:storage-lens\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3[a-z]*:[-a-z0-9]*:([0-9]{12})?:.+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:organizations::[0-9]{12}:organization\\/[a-z]-[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]{11}=$", "u")),
);

export const CompleteTableMigrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableARN: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type CompleteTableMigrationRequest = {
  readonly tableARN: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const BadRequestException = AccessDeniedException;

export type BadRequestException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ForbiddenException = AccessDeniedException;

export type ForbiddenException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerErrorException = AccessDeniedException;

export type InternalServerErrorException = {
  readonly message?: typeof Schema_String.Type;
};

export const NotFoundException = AccessDeniedException;

export type NotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const TooManyRequestsException = AccessDeniedException;

export type TooManyRequestsException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
  }),
);

export type CreateNamespaceRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateNamespaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      namespace: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    }),
);

export type CreateNamespaceResponseContent = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateTableResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }),
);

export type CreateTableResponseContent = {
  readonly tableARN: typeof Schema_String.Type;
  readonly versionToken: typeof Schema_String.Type;
};

export const CreateTableBucketResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_2),
    }),
  );

export type CreateTableBucketResponseContent = {
  readonly arn: typeof Schema_String.Type;
};

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type DeleteNamespaceRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
};

export const DeleteStorageLensConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageLensId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }),
  );

export type DeleteStorageLensConfigurationRequest = {
  readonly storageLensId: typeof Schema_String.Type;
};

export const DeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    versionToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type DeleteTableRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly versionToken?: typeof Schema_String.Type;
};

export const DeleteTableBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteTableBucketRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const DeleteTableBucketEncryptionRequest = DeleteTableBucketRequest;

export type DeleteTableBucketEncryptionRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const DeleteTableBucketMetricsConfigurationRequest =
  DeleteTableBucketRequest;

export type DeleteTableBucketMetricsConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const DeleteTableBucketPolicyRequest = DeleteTableBucketRequest;

export type DeleteTableBucketPolicyRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const DeleteTableBucketReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      versionToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DeleteTableBucketReplicationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly versionToken?: typeof Schema_String.Type;
};

export const DeleteTablePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type DeleteTablePolicyRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const DeleteTableReplicationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      versionToken: Schema_String,
    }),
);

export type DeleteTableReplicationRequest = {
  readonly tableArn: typeof Schema_String.Type;
  readonly versionToken: typeof Schema_String.Type;
};

export const DisassociateTableReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type DisassociateTableReplicationRequest = {
  readonly tableArn: typeof Schema_String.Type;
};

export const GetChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    channelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "default" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type GetChannelRequest = {
  readonly tableARN: typeof Schema_String.Type;
  readonly channelId?: typeof Schema_String.Type;
};

export const GetNamespaceRequest = DeleteNamespaceRequest;

export type GetNamespaceRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
};

export const GetNamespaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespace: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      createdBy: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_7,
      ),
      ownerAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_7,
      ),
      namespaceId: optionalKey(optionalRestJsonMember(Schema_String)),
      tableBucketId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetNamespaceResponseContent = {
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly namespaceId?: typeof Schema_String.Type;
  readonly tableBucketId?: typeof Schema_String.Type;
};

export const GetStorageLensConfigurationRequest =
  DeleteStorageLensConfigurationRequest;

export type GetStorageLensConfigurationRequest = {
  readonly storageLensId: typeof Schema_String.Type;
};

export const GetTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    tableArn: optionalKey(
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

export type GetTableRequest = {
  readonly tableBucketARN?: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly tableArn?: typeof Schema_String.Type;
};

export const GetTableBucketRequest = DeleteTableBucketRequest;

export type GetTableBucketRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketEncryptionRequest = DeleteTableBucketRequest;

export type GetTableBucketEncryptionRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketLoggingRequest = DeleteTableBucketRequest;

export type GetTableBucketLoggingRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketMaintenanceConfigurationRequest =
  DeleteTableBucketRequest;

export type GetTableBucketMaintenanceConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketMetricsConfigurationRequest =
  DeleteTableBucketRequest;

export type GetTableBucketMetricsConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketMetricsConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetTableBucketMetricsConfigurationResponseContent = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
};

export const GetTableBucketPolicyRequest = DeleteTableBucketRequest;

export type GetTableBucketPolicyRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourcePolicy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(20480),
      ),
    }),
  );

export type GetTableBucketPolicyResponseContent = {
  readonly resourcePolicy: typeof Schema_String.Type;
};

export const GetTableBucketReplicationRequest = DeleteTableBucketRequest;

export type GetTableBucketReplicationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableBucketStorageClassRequest = DeleteTableBucketRequest;

export type GetTableBucketStorageClassRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const GetTableEncryptionRequest = DeleteTablePolicyRequest;

export type GetTableEncryptionRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetTableMaintenanceConfigurationRequest = DeleteTablePolicyRequest;

export type GetTableMaintenanceConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetTableMaintenanceJobStatusRequest = DeleteTablePolicyRequest;

export type GetTableMaintenanceJobStatusRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetTableMetadataLocationRequest = DeleteTablePolicyRequest;

export type GetTableMetadataLocationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetTableMetadataLocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      metadataLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      warehouseLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }),
  );

export type GetTableMetadataLocationResponseContent = {
  readonly versionToken: typeof Schema_String.Type;
  readonly metadataLocation?: typeof Schema_String.Type;
  readonly warehouseLocation: typeof Schema_String.Type;
};

export const GetTableMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    migrationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    tableARN: optionalKey(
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

export type GetTableMigrationRequest = {
  readonly migrationId?: typeof Schema_String.Type;
  readonly tableARN?: typeof Schema_String.Type;
};

export const GetTablePolicyRequest = DeleteTablePolicyRequest;

export type GetTablePolicyRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const GetTablePolicyResponseContent =
  GetTableBucketPolicyResponseContent;

export type GetTablePolicyResponseContent = {
  readonly resourcePolicy: typeof Schema_String.Type;
};

export const GetTableRecordExpirationConfigurationRequest =
  DisassociateTableReplicationRequest;

export type GetTableRecordExpirationConfigurationRequest = {
  readonly tableArn: typeof Schema_String.Type;
};

export const MethodNotAllowedException = AccessDeniedException;

export type MethodNotAllowedException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetTableRecordExpirationJobStatusRequest =
  DisassociateTableReplicationRequest;

export type GetTableRecordExpirationJobStatusRequest = {
  readonly tableArn: typeof Schema_String.Type;
};

export const GetTableReplicationRequest = DisassociateTableReplicationRequest;

export type GetTableReplicationRequest = {
  readonly tableArn: typeof Schema_String.Type;
};

export const GetTableReplicationStatusRequest =
  DisassociateTableReplicationRequest;

export type GetTableReplicationStatusRequest = {
  readonly tableArn: typeof Schema_String.Type;
};

export const GetTableStorageClassRequest = DeleteTablePolicyRequest;

export type GetTableStorageClassRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const ListNamespacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    continuationToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxNamespaces: optionalKey(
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
  }),
);

export type ListNamespacesRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
  readonly continuationToken?: typeof Schema_String.Type;
  readonly maxNamespaces?: typeof Schema_Number.Type;
};

export const ListStorageLensConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListStorageLensConfigurationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    continuationToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxTables: optionalKey(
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
  }),
);

export type ListTablesRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
  readonly continuationToken?: typeof Schema_String.Type;
  readonly maxTables?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const PutRowsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acceptedRows: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }),
);

export type PutRowsResponseContent = {
  readonly acceptedRows: typeof Schema_Number.Type;
};

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException = {
  readonly message?: typeof Schema_String.Type;
};

export const PutStorageLensConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(1024),
        schemaPattern_10,
      ),
    }),
  );

export type PutStorageLensConfigurationResponseContent = {
  readonly arn: typeof Schema_String.Type;
};

export const PutTableBucketMetricsConfigurationRequest =
  DeleteTableBucketRequest;

export type PutTableBucketMetricsConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
};

export const PutTableBucketPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      resourcePolicy: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(20480),
      ),
    }),
);

export type PutTableBucketPolicyRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly resourcePolicy: typeof Schema_String.Type;
};

export const PutTableBucketReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      status: Schema_String,
    }),
  );

export type PutTableBucketReplicationResponseContent = {
  readonly versionToken: typeof Schema_String.Type;
  readonly status: typeof Schema_String.Type;
};

export const PutTablePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    resourcePolicy: Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
  }),
);

export type PutTablePolicyRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly resourcePolicy: typeof Schema_String.Type;
};

export const PutTableReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versionToken: Schema_String,
      status: Schema_String,
    }),
  );

export type PutTableReplicationResponseContent = {
  readonly versionToken: typeof Schema_String.Type;
  readonly status: typeof Schema_String.Type;
};

export const RenameTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    newNamespaceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    newName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    versionToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type RenameTableRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly newNamespaceName?: typeof Schema_String.Type;
  readonly newName?: typeof Schema_String.Type;
  readonly versionToken?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateTableMetadataLocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      namespace: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      metadataLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }),
  );

export type UpdateTableMetadataLocationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly versionToken: typeof Schema_String.Type;
  readonly metadataLocation: typeof Schema_String.Type;
};

export const UpdateTableMetadataLocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      tableARN: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      namespace: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
      versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      metadataLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }),
  );

export type UpdateTableMetadataLocationResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly tableARN: typeof Schema_String.Type;
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
  readonly versionToken: typeof Schema_String.Type;
  readonly metadataLocation: typeof Schema_String.Type;
};

export const OpenTableFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OpenTableFormat" }),
);

export type OpenTableFormat = typeof Schema_String.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ChannelState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelState" }),
);

export type ChannelState = typeof Schema_String.Type;

export const ChannelErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelErrorCode" }),
);

export type ChannelErrorCode = typeof Schema_String.Type;

export const TableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableType" }),
);

export type TableType = typeof Schema_String.Type;

export const TableBucketType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableBucketType" }),
);

export type TableBucketType = typeof Schema_String.Type;

export const MigrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationType" }),
);

export type MigrationType = typeof Schema_String.Type;

export const MigrationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationState" }),
);

export type MigrationState = typeof Schema_String.Type;

export const PlanningStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    objectsScanned: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    objectsPlanned: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    partitionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PlanningStats" }),
);

export type PlanningStats = {
  readonly objectsScanned?: typeof Schema_Number.Type;
  readonly objectsPlanned?: typeof Schema_Number.Type;
  readonly partitionCount?: typeof Schema_Number.Type;
};

export const MigrationStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    objectsMigrated: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    objectsFailedMigration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    objectsPendingMigration: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MigrationStats" }),
);

export type MigrationStats = {
  readonly objectsMigrated?: typeof Schema_Number.Type;
  readonly objectsFailedMigration?: typeof Schema_Number.Type;
  readonly objectsPendingMigration?: typeof Schema_Number.Type;
};

export const MigrationSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationSourceType" }),
);

export type MigrationSourceType = typeof Schema_String.Type;

export const TableRecordExpirationJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TableRecordExpirationJobStatus" }),
);

export type TableRecordExpirationJobStatus = typeof Schema_String.Type;

export const TableRecordExpirationJobMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deletedDataFiles: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      deletedRecords: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      removedFilesSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "TableRecordExpirationJobMetrics" }),
);

export type TableRecordExpirationJobMetrics = {
  readonly deletedDataFiles?: typeof Schema_Number.Type;
  readonly deletedRecords?: typeof Schema_Number.Type;
  readonly removedFilesSize?: typeof Schema_Number.Type;
};

export const NamespaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    ownerAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    namespaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    tableBucketId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NamespaceSummary" }),
);

export type NamespaceSummary = {
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly namespaceId?: typeof Schema_String.Type;
  readonly tableBucketId?: typeof Schema_String.Type;
};

export const StorageLensConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      homeRegion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(30),
        schemaPattern_6,
      ),
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      storageLensArn: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(1024),
        schemaPattern_10,
      ),
      isEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "StorageLensConfigurationSummary" }),
);

export type StorageLensConfigurationSummary = {
  readonly homeRegion: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly storageLensArn: typeof Schema_String.Type;
  readonly isEnabled?: typeof Schema_Boolean.Type;
};

export const PayloadFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayloadFormat" }),
);

export type PayloadFormat = typeof Schema_String.Type;

export const ChecksumAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChecksumAlgorithm" }),
);

export type ChecksumAlgorithm = typeof Schema_String.Type;

export const TableBucketMaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableBucketMaintenanceType" }),
);

export type TableBucketMaintenanceType = typeof Schema_String.Type;

export const TableMaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableMaintenanceType" }),
);

export type TableMaintenanceType = typeof Schema_String.Type;

export const MigrationRequestedState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationRequestedState" }),
);

export type MigrationRequestedState = typeof Schema_String.Type;

export const SSEAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SSEAlgorithm" }),
);

export type SSEAlgorithm = typeof Schema_String.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof Schema_String.Type;

export const StorageLensMetricsCategoryType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "StorageLensMetricsCategoryType" }),
);

export type StorageLensMetricsCategoryType = typeof Schema_String.Type;

export const StorageLensScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBuckets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)),
      ),
    ),
    regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(30),
            schemaPattern_6,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "StorageLensScope" }),
);

export type StorageLensScope = {
  readonly tableBuckets?: ReadonlyArray<typeof Schema_String.Type>;
  readonly regions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const StorageLensAwsOrg = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "StorageLensAwsOrg" }),
);

export type StorageLensAwsOrg = {
  readonly arn?: typeof Schema_String.Type;
};

export const ReplicationInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceTableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
  }).annotate({ identifier: "ReplicationInformation" }),
);

export type ReplicationInformation = {
  readonly sourceTableARN: typeof Schema_String.Type;
};

export const MigrationFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MigrationFailureCode" }),
);

export type MigrationFailureCode = typeof Schema_String.Type;

export const GlueTableSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalogId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    databaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    tableName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }).annotate({ identifier: "GlueTableSource" }),
);

export type GlueTableSource = {
  readonly catalogId: typeof Schema_String.Type;
  readonly databaseName: typeof Schema_String.Type;
  readonly tableName: typeof Schema_String.Type;
};

export const MigrationPolicies = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    unmatchedSourceFieldsPolicy: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<UnmatchedSourceFieldsPolicy> => UnmatchedSourceFieldsPolicy,
        ).annotate({ default: "fail" }),
      ),
    ),
    incompatibleValuesPolicy: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<IncompatibleValuesPolicy> => IncompatibleValuesPolicy,
        ).annotate({ default: "fail" }),
      ),
    ),
  }).annotate({ identifier: "MigrationPolicies" }),
);

export type MigrationPolicies = {
  readonly unmatchedSourceFieldsPolicy?: UnmatchedSourceFieldsPolicy;
  readonly incompatibleValuesPolicy?: IncompatibleValuesPolicy;
};

export const TableRecordExpirationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TableRecordExpirationStatus" }),
);

export type TableRecordExpirationStatus = typeof Schema_String.Type;

export const TableRecordExpirationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      days: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "TableRecordExpirationSettings" }),
);

export type TableRecordExpirationSettings = {
  readonly days?: typeof Schema_Number.Type;
};

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof Schema_String.Type;

export const LastSuccessfulReplicatedUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metadataLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      timestamp: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "LastSuccessfulReplicatedUpdate" }),
);

export type LastSuccessfulReplicatedUpdate = {
  readonly metadataLocation: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_String.Type;
};

export const MaintenanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceStatus" }),
);

export type MaintenanceStatus = typeof Schema_String.Type;

export const MigrationTableProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    writeFormat: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<DataFileFormat> => DataFileFormat).annotate({
          default: "parquet",
        }),
      ),
    ),
    icebergFormatVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 2 }).check(Schema_isFinite()),
      ),
    ),
    compressionCodec: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<CompressionCodec> => CompressionCodec).annotate({
          default: "zstd",
        }),
      ),
    ),
    dictionaryEncoding: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }).annotate({ identifier: "MigrationTableProperties" }),
);

export type MigrationTableProperties = {
  readonly writeFormat?: DataFileFormat;
  readonly icebergFormatVersion?: typeof Schema_Number.Type;
  readonly compressionCodec?: CompressionCodec;
  readonly dictionaryEncoding?: typeof Schema_Boolean.Type;
};

export const MigrationReportPrefixes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableCompatibilityReport: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
    objectCompatibilityReport: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
    objectMigrationReport: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
  }).annotate({ identifier: "MigrationReportPrefixes" }),
);

export type MigrationReportPrefixes = {
  readonly tableCompatibilityReport?: typeof Schema_String.Type;
  readonly objectCompatibilityReport?: typeof Schema_String.Type;
  readonly objectMigrationReport?: typeof Schema_String.Type;
};

export const TableProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TableProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TableProperties = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const StorageLensConfigurationItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      isEnabled: Schema_Boolean,
    }).annotate({ identifier: "StorageLensConfigurationItem" }),
);

export type StorageLensConfigurationItem = {
  readonly isEnabled: typeof Schema_Boolean.Type;
};

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof Schema_String.Type;

export const MigrationCompactionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetFileSizeMB: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 512 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(64).annotate({
              expected: "a value greater than or equal to 64",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
      strategy: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<IcebergCompactionStrategy> => IcebergCompactionStrategy,
          ).annotate({ default: "binpack" }),
        ),
      ),
    }).annotate({ identifier: "MigrationCompactionSettings" }),
);

export type MigrationCompactionSettings = {
  readonly targetFileSizeMB?: typeof Schema_Number.Type;
  readonly strategy?: IcebergCompactionStrategy;
};

export const MigrationSnapshotManagementSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      minSnapshotsToKeep: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 3 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
          ),
        ),
      ),
      maxSnapshotAgeHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 120 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "MigrationSnapshotManagementSettings" }),
  );

export type MigrationSnapshotManagementSettings = {
  readonly minSnapshotsToKeep?: typeof Schema_Number.Type;
  readonly maxSnapshotAgeHours?: typeof Schema_Number.Type;
};

export const UnmatchedSourceFieldsPolicy: Codec<UnmatchedSourceFieldsPolicy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "UnmatchedSourceFieldsPolicy" }),
  );

export type UnmatchedSourceFieldsPolicy = typeof Schema_String.Type;

export const IncompatibleValuesPolicy: Codec<IncompatibleValuesPolicy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "IncompatibleValuesPolicy" }),
  );

export type IncompatibleValuesPolicy = typeof Schema_String.Type;

export const FindingCategoryCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "FindingCategoryCounts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FindingCategoryCounts = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const IcebergUnreferencedFileRemovalSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      unreferencedDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      nonCurrentDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "IcebergUnreferencedFileRemovalSettings" }),
  );

export type IcebergUnreferencedFileRemovalSettings = {
  readonly unreferencedDays?: typeof Schema_Number.Type;
  readonly nonCurrentDays?: typeof Schema_Number.Type;
};

export const IcebergSnapshotManagementSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      minSnapshotsToKeep: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      maxSnapshotAgeHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "IcebergSnapshotManagementSettings" }),
  );

export type IcebergSnapshotManagementSettings = {
  readonly minSnapshotsToKeep?: typeof Schema_Number.Type;
  readonly maxSnapshotAgeHours?: typeof Schema_Number.Type;
};

export const DataFileFormat: Codec<DataFileFormat> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DataFileFormat" }),
  );

export type DataFileFormat = typeof Schema_String.Type;

export const CompressionCodec: Codec<CompressionCodec> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CompressionCodec" }),
  );

export type CompressionCodec = typeof Schema_String.Type;

export const SchemaV2FieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaV2FieldType" }),
);

export type SchemaV2FieldType = typeof Schema_String.Type;

export const SchemaV2Field = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    type: Json.annotate({ expected: "JSON value" }),
    required: Schema_Boolean,
    doc: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SchemaV2Field" }),
);

export type SchemaV2Field = {
  readonly id: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Json.Type;
  readonly required: typeof Schema_Boolean.Type;
  readonly doc?: typeof Schema_String.Type;
};

export const SchemaField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: Schema_String,
    type: Schema_String,
    required: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SchemaField" }),
);

export type SchemaField = {
  readonly id?: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly required?: typeof Schema_Boolean.Type;
};

export const IcebergPartitionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    "source-id": Schema_Number.check(Schema_isFinite()),
    transform: Schema_String,
    name: Schema_String,
    "field-id": optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IcebergPartitionField" }),
);

export type IcebergPartitionField = {
  readonly "source-id": typeof Schema_Number.Type;
  readonly transform: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly "field-id"?: typeof Schema_Number.Type;
};

export const StorageLensOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageLensOutputFormat" }),
);

export type StorageLensOutputFormat = typeof Schema_String.Type;

export const StorageLensOutputSchemaVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "StorageLensOutputSchemaVersion" }),
);

export type StorageLensOutputSchemaVersion = typeof Schema_String.Type;

export const IcebergCompactionStrategy: Codec<IcebergCompactionStrategy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "IcebergCompactionStrategy" }),
  );

export type IcebergCompactionStrategy = typeof Schema_String.Type;

export const IcebergSortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IcebergSortDirection" }),
);

export type IcebergSortDirection = typeof Schema_String.Type;

export const IcebergNullOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IcebergNullOrder" }),
);

export type IcebergNullOrder = typeof Schema_String.Type;

export const PartitionDateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartitionDateSource" }),
);

export type PartitionDateSource = typeof Schema_String.Type;

export const ReplicationMetricsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationMetricsStatus" }),
);

export type ReplicationMetricsStatus = typeof Schema_String.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const GetChannelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: ChannelState,
    approximateNumberOfBufferedRows: Schema_Number.check(Schema_isFinite()),
    errorCode: optionalKey(optionalRestJsonMember(ChannelErrorCode)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetChannelResponseContent = {
  readonly state: ChannelState;
  readonly approximateNumberOfBufferedRows: typeof Schema_Number.Type;
  readonly errorCode?: ChannelErrorCode;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const TableSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    type: TableType,
    tableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    managedByService: optionalKey(optionalRestJsonMember(Schema_String)),
    namespaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    tableBucketId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TableSummary" }),
);

export type TableSummary = {
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly type: TableType;
  readonly tableARN: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly managedByService?: typeof Schema_String.Type;
  readonly namespaceId?: typeof Schema_String.Type;
  readonly tableBucketId?: typeof Schema_String.Type;
};

export const GetTableBucketResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(schemaPattern_2),
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_4,
      ),
      ownerAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_7,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      tableBucketId: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(optionalRestJsonMember(TableBucketType)),
    }),
);

export type GetTableBucketResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly tableBucketId?: typeof Schema_String.Type;
  readonly type?: TableBucketType;
};

export const ListTableBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
      ),
    ),
    continuationToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    maxBuckets: optionalKey(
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
    type: optionalKey(optionalRestJsonMember(TableBucketType)),
  }),
);

export type ListTableBucketsRequest = {
  readonly prefix?: typeof Schema_String.Type;
  readonly continuationToken?: typeof Schema_String.Type;
  readonly maxBuckets?: typeof Schema_Number.Type;
  readonly type?: TableBucketType;
};

export const TableBucketSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_4,
    ),
    ownerAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    tableBucketId: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(TableBucketType)),
  }).annotate({ identifier: "TableBucketSummary" }),
);

export type TableBucketSummary = {
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly tableBucketId?: typeof Schema_String.Type;
  readonly type?: TableBucketType;
};

export const ListTableMigrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    tableARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(MigrationState)),
    hasValidPlan: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListTableMigrationsRequest = {
  readonly tableBucketARN?: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly tableARN?: typeof Schema_String.Type;
  readonly state?: MigrationState;
  readonly hasValidPlan?: typeof Schema_Boolean.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartTableMigrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      migrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      state: MigrationState,
    }),
  );

export type StartTableMigrationResponseContent = {
  readonly migrationId: typeof Schema_String.Type;
  readonly state: MigrationState;
};

export const SyncTableMigrationResponseContent =
  StartTableMigrationResponseContent;

export type SyncTableMigrationResponseContent = {
  readonly migrationId: typeof Schema_String.Type;
  readonly state: MigrationState;
};

export const UpdateTableMigrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      migrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      state: MigrationState,
      tableARN: optionalKey(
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

export type UpdateTableMigrationResponseContent = {
  readonly migrationId: typeof Schema_String.Type;
  readonly state: MigrationState;
  readonly tableARN?: typeof Schema_String.Type;
};

export const MigrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    migrationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    tableARN: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    type: MigrationType,
    state: MigrationState,
    hasValidPlan: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    stateUpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "MigrationSummary" }),
);

export type MigrationSummary = {
  readonly migrationId: typeof Schema_String.Type;
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly tableARN?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: MigrationType;
  readonly state: MigrationState;
  readonly hasValidPlan?: typeof Schema_Boolean.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly stateUpdatedAt: typeof Schema_String.Type;
};

export const GetTableRecordExpirationJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: TableRecordExpirationJobStatus,
      lastRunTimestamp: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      metrics: optionalKey(
        optionalRestJsonMember(TableRecordExpirationJobMetrics),
      ),
    }),
  );

export type GetTableRecordExpirationJobStatusResponseContent = {
  readonly status: TableRecordExpirationJobStatus;
  readonly lastRunTimestamp?: typeof Schema_String.Type;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly metrics?: TableRecordExpirationJobMetrics;
};

export const ListNamespacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespaces: Schema_Array(NamespaceSummary),
      continuationToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListNamespacesResponseContent = {
  readonly namespaces: ReadonlyArray<NamespaceSummary>;
  readonly continuationToken?: typeof Schema_String.Type;
};

export const ListStorageLensConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      storageLensConfigurations: Schema_Array(StorageLensConfigurationSummary),
    }),
  );

export type ListStorageLensConfigurationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly storageLensConfigurations: ReadonlyArray<StorageLensConfigurationSummary>;
};

export const PutRowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    channelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "default" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
    ),
    payload: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    payloadFormat: PayloadFormat,
    checksumAlgorithm: optionalKey(optionalRestJsonMember(ChecksumAlgorithm)),
  }),
);

export type PutRowsRequest = {
  readonly tableARN: typeof Schema_String.Type;
  readonly channelId?: typeof Schema_String.Type;
  readonly payload: typeof Schema_Uint8Array.Type;
  readonly payloadFormat: PayloadFormat;
  readonly checksumAlgorithm?: ChecksumAlgorithm;
};

export const UpdateTableMigrationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableARN: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      migrationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_6,
          ),
        ),
      ),
      requestedState: MigrationRequestedState,
      updateDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type UpdateTableMigrationRequest = {
  readonly tableARN?: typeof Schema_String.Type;
  readonly migrationId?: typeof Schema_String.Type;
  readonly requestedState: MigrationRequestedState;
  readonly updateDescription?: typeof Schema_String.Type;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sseAlgorithm: SSEAlgorithm,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly sseAlgorithm: SSEAlgorithm;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const StorageClassConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storageClass: StorageClass,
  }).annotate({ identifier: "StorageClassConfiguration" }),
);

export type StorageClassConfiguration = {
  readonly storageClass: StorageClass;
};

export const ManagedTableInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    replicationInformation: optionalKey(
      optionalRestJsonMember(ReplicationInformation),
    ),
  }).annotate({ identifier: "ManagedTableInformation" }),
);

export type ManagedTableInformation = {
  readonly replicationInformation?: ReplicationInformation;
};

export const MigrationFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: MigrationFailureCode,
    detail: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "MigrationFailureReason" }),
);

export type MigrationFailureReason = {
  readonly code: MigrationFailureCode;
  readonly detail?: typeof Schema_String.Type;
};

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        glueTable: GlueTableSource,
      }).annotate({ title: "glueTable" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = {
  readonly glueTable: GlueTableSource;
};

export const TableRecordExpirationConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(TableRecordExpirationStatus)),
      settings: optionalKey(
        optionalRestJsonMember(TableRecordExpirationSettings),
      ),
    }).annotate({ identifier: "TableRecordExpirationConfigurationValue" }),
  );

export type TableRecordExpirationConfigurationValue = {
  readonly status?: TableRecordExpirationStatus;
  readonly settings?: TableRecordExpirationSettings;
};

export const ReplicationDestinationStatusModel =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationStatus: ReplicationStatus,
      destinationTableBucketArn: Schema_String.check(schemaPattern_2),
      destinationTableArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      lastSuccessfulReplicatedUpdate: optionalKey(
        optionalRestJsonMember(LastSuccessfulReplicatedUpdate),
      ),
      failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ReplicationDestinationStatusModel" }),
  );

export type ReplicationDestinationStatusModel = {
  readonly replicationStatus: ReplicationStatus;
  readonly destinationTableBucketArn: typeof Schema_String.Type;
  readonly destinationTableArn?: typeof Schema_String.Type;
  readonly lastSuccessfulReplicatedUpdate?: LastSuccessfulReplicatedUpdate;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const MigrationOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bucket: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      prefixes: optionalKey(optionalRestJsonMember(MigrationReportPrefixes)),
    }).annotate({ identifier: "MigrationOutputConfiguration" }),
);

export type MigrationOutputConfiguration = {
  readonly bucket: typeof Schema_String.Type;
  readonly prefixes?: MigrationReportPrefixes;
};

export const TableMaintenanceJobStatusValue = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: JobStatus,
      lastRunTimestamp: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TableMaintenanceJobStatusValue" }),
);

export type TableMaintenanceJobStatusValue = {
  readonly status: JobStatus;
  readonly lastRunTimestamp?: typeof Schema_String.Type;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const MaintenanceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    icebergCompaction: optionalKey(
      optionalRestJsonMember(MigrationCompactionSettings),
    ),
    icebergSnapshotManagement: optionalKey(
      optionalRestJsonMember(MigrationSnapshotManagementSettings),
    ),
  }).annotate({ identifier: "MaintenanceSettings" }),
);

export type MaintenanceSettings = {
  readonly icebergCompaction?: MigrationCompactionSettings;
  readonly icebergSnapshotManagement?: MigrationSnapshotManagementSettings;
};

export const ReportOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    prefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
    key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    checksumCRC64NVME: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_15,
        ),
      ),
    ),
    invalidFindings: optionalKey(optionalRestJsonMember(FindingCategoryCounts)),
  }).annotate({ identifier: "ReportOverview" }),
);

export type ReportOverview = {
  readonly prefix?: typeof Schema_String.Type;
  readonly key?: typeof Schema_String.Type;
  readonly checksumCRC64NVME?: typeof Schema_String.Type;
  readonly invalidFindings?: FindingCategoryCounts;
};

export const TableBucketMaintenanceSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          icebergUnreferencedFileRemoval:
            IcebergUnreferencedFileRemovalSettings,
        }).annotate({ title: "icebergUnreferencedFileRemoval" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TableBucketMaintenanceSettings" }),
);

export type TableBucketMaintenanceSettings = {
  readonly icebergUnreferencedFileRemoval: IcebergUnreferencedFileRemovalSettings;
};

export const IcebergSchemaV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SchemaV2FieldType,
    fields: Schema_Array(SchemaV2Field),
    "schema-id": optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    "identifier-field-ids": optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "IcebergSchemaV2" }),
);

export type IcebergSchemaV2 = {
  readonly type: SchemaV2FieldType;
  readonly fields: ReadonlyArray<SchemaV2Field>;
  readonly "schema-id"?: typeof Schema_Number.Type;
  readonly "identifier-field-ids"?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const IcebergSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(SchemaField),
  }).annotate({ identifier: "IcebergSchema" }),
);

export type IcebergSchema = {
  readonly fields: ReadonlyArray<SchemaField>;
};

export const IcebergPartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(IcebergPartitionField),
    "spec-id": optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IcebergPartitionSpec" }),
);

export type IcebergPartitionSpec = {
  readonly fields: ReadonlyArray<IcebergPartitionField>;
  readonly "spec-id"?: typeof Schema_Number.Type;
};

export const IcebergCompactionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetFileSizeMB: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    strategy: optionalKey(optionalRestJsonMember(IcebergCompactionStrategy)),
  }).annotate({ identifier: "IcebergCompactionSettings" }),
);

export type IcebergCompactionSettings = {
  readonly targetFileSizeMB?: typeof Schema_Number.Type;
  readonly strategy?: IcebergCompactionStrategy;
};

export const IcebergSortField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    "source-id": Schema_Number.check(Schema_isFinite()),
    transform: Schema_String,
    direction: IcebergSortDirection,
    "null-order": IcebergNullOrder,
  }).annotate({ identifier: "IcebergSortField" }),
);

export type IcebergSortField = {
  readonly "source-id": typeof Schema_Number.Type;
  readonly transform: typeof Schema_String.Type;
  readonly direction: IcebergSortDirection;
  readonly "null-order": IcebergNullOrder;
};

export const PartitionedPrefix = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partitionDateSource: PartitionDateSource,
  }).annotate({ identifier: "PartitionedPrefix" }),
);

export type PartitionedPrefix = {
  readonly partitionDateSource: PartitionDateSource;
};

export const ReplicationMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: ReplicationMetricsStatus,
  }).annotate({ identifier: "ReplicationMetrics" }),
);

export type ReplicationMetrics = {
  readonly status: ReplicationMetricsStatus;
};

export const ListTablesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tables: Schema_Array(TableSummary),
    continuationToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListTablesResponseContent = {
  readonly tables: ReadonlyArray<TableSummary>;
  readonly continuationToken?: typeof Schema_String.Type;
};

export const ListTableBucketsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableBuckets: Schema_Array(TableBucketSummary),
      continuationToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListTableBucketsResponseContent = {
  readonly tableBuckets: ReadonlyArray<TableBucketSummary>;
  readonly continuationToken?: typeof Schema_String.Type;
};

export const ListTableMigrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      migrations: Schema_Array(MigrationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListTableMigrationsResponseContent = {
  readonly migrations: ReadonlyArray<MigrationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetTableBucketEncryptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encryptionConfiguration: EncryptionConfiguration,
    }),
  );

export type GetTableBucketEncryptionResponseContent = {
  readonly encryptionConfiguration: EncryptionConfiguration;
};

export const GetTableEncryptionResponseContent =
  GetTableBucketEncryptionResponseContent;

export type GetTableEncryptionResponseContent = {
  readonly encryptionConfiguration: EncryptionConfiguration;
};

export const PutTableBucketEncryptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      encryptionConfiguration: EncryptionConfiguration,
    }),
);

export type PutTableBucketEncryptionRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly encryptionConfiguration: EncryptionConfiguration;
};

export const S3BucketDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    format: StorageLensOutputFormat,
    outputSchemaVersion: StorageLensOutputSchemaVersion,
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    arn: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    encryption: optionalKey(optionalRestJsonMember(EncryptionConfiguration)),
  }).annotate({ identifier: "S3BucketDestination" }),
);

export type S3BucketDestination = {
  readonly format: StorageLensOutputFormat;
  readonly outputSchemaVersion: StorageLensOutputSchemaVersion;
  readonly accountId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
  readonly encryption?: EncryptionConfiguration;
};

export const StorageLensTableDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      isEnabled: Schema_Boolean,
      encryption: optionalKey(optionalRestJsonMember(EncryptionConfiguration)),
    }).annotate({ identifier: "StorageLensTableDestination" }),
);

export type StorageLensTableDestination = {
  readonly isEnabled: typeof Schema_Boolean.Type;
  readonly encryption?: EncryptionConfiguration;
};

export const CreateTableBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_4,
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    storageClassConfiguration: optionalKey(
      optionalRestJsonMember(StorageClassConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateTableBucketRequest = {
  readonly name: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly storageClassConfiguration?: StorageClassConfiguration;
  readonly tags?: Tags;
};

export const GetTableBucketStorageClassResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageClassConfiguration: StorageClassConfiguration,
    }),
  );

export type GetTableBucketStorageClassResponseContent = {
  readonly storageClassConfiguration: StorageClassConfiguration;
};

export const GetTableStorageClassResponseContent =
  GetTableBucketStorageClassResponseContent;

export type GetTableStorageClassResponseContent = {
  readonly storageClassConfiguration: StorageClassConfiguration;
};

export const PutTableBucketStorageClassRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      storageClassConfiguration: StorageClassConfiguration,
    }),
  );

export type PutTableBucketStorageClassRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly storageClassConfiguration: StorageClassConfiguration;
};

export const GetTableResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    type: TableType,
    tableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    namespace: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    ),
    namespaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    metadataLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    warehouseLocation: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    createdBy: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    managedByService: optionalKey(optionalRestJsonMember(Schema_String)),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    modifiedBy: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    ownerAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_7,
    ),
    format: OpenTableFormat,
    tableBucketId: optionalKey(optionalRestJsonMember(Schema_String)),
    managedTableInformation: optionalKey(
      optionalRestJsonMember(ManagedTableInformation),
    ),
  }),
);

export type GetTableResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly type: TableType;
  readonly tableARN: typeof Schema_String.Type;
  readonly namespace: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceId?: typeof Schema_String.Type;
  readonly versionToken: typeof Schema_String.Type;
  readonly metadataLocation?: typeof Schema_String.Type;
  readonly warehouseLocation: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly managedByService?: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly modifiedBy: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly format: OpenTableFormat;
  readonly tableBucketId?: typeof Schema_String.Type;
  readonly managedTableInformation?: ManagedTableInformation;
};

export const GetTableRecordExpirationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configuration: TableRecordExpirationConfigurationValue,
    }),
  );

export type GetTableRecordExpirationConfigurationResponseContent = {
  readonly configuration: TableRecordExpirationConfigurationValue;
};

export const PutTableRecordExpirationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      value: TableRecordExpirationConfigurationValue,
    }),
  );

export type PutTableRecordExpirationConfigurationRequest = {
  readonly tableArn: typeof Schema_String.Type;
  readonly value: TableRecordExpirationConfigurationValue;
};

export const GetTableReplicationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceTableArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      destinations: Schema_Array(ReplicationDestinationStatusModel).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }),
  );

export type GetTableReplicationStatusResponseContent = {
  readonly sourceTableArn: typeof Schema_String.Type;
  readonly destinations: ReadonlyArray<ReplicationDestinationStatusModel>;
};

export const SyncTableMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    tableARN: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    reviewMigrationPlan: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    migrationOutput: MigrationOutputConfiguration,
  }),
);

export type SyncTableMigrationRequest = {
  readonly roleARN: typeof Schema_String.Type;
  readonly tableARN: typeof Schema_String.Type;
  readonly reviewMigrationPlan?: typeof Schema_Boolean.Type;
  readonly migrationOutput: MigrationOutputConfiguration;
};

export const TableMaintenanceJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TableMaintenanceJobStatusValue).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TableMaintenanceJobStatus",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TableMaintenanceJobStatus = Readonly<
  Record<typeof Schema_String.Type, TableMaintenanceJobStatusValue>
>;

export const DataMigrationOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceSettings: MaintenanceSettings,
    migrationPolicies: MigrationPolicies,
  }).annotate({ identifier: "DataMigrationOverview" }),
);

export type DataMigrationOverview = {
  readonly maintenanceSettings: MaintenanceSettings;
  readonly migrationPolicies: MigrationPolicies;
};

export const DataMigrationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maintenanceSettings: optionalKey(
      optionalRestJsonMember(MaintenanceSettings),
    ),
    migrationPolicies: optionalKey(optionalRestJsonMember(MigrationPolicies)),
  }).annotate({ identifier: "DataMigrationSettings" }),
);

export type DataMigrationSettings = {
  readonly maintenanceSettings?: MaintenanceSettings;
  readonly migrationPolicies?: MigrationPolicies;
};

export const MigrationOutputOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    tableCompatibilityReport: ReportOverview,
    objectCompatibilityReport: ReportOverview,
    objectMigrationReport: ReportOverview,
  }).annotate({ identifier: "MigrationOutputOverview" }),
);

export type MigrationOutputOverview = {
  readonly bucket: typeof Schema_String.Type;
  readonly tableCompatibilityReport: ReportOverview;
  readonly objectCompatibilityReport: ReportOverview;
  readonly objectMigrationReport: ReportOverview;
};

export const TableBucketMaintenanceConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      settings: optionalKey(
        optionalRestJsonMember(TableBucketMaintenanceSettings),
      ),
    }).annotate({ identifier: "TableBucketMaintenanceConfigurationValue" }),
  );

export type TableBucketMaintenanceConfigurationValue = {
  readonly status?: MaintenanceStatus;
  readonly settings?: TableBucketMaintenanceSettings;
};

export const TableMaintenanceSettings = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        icebergCompaction: IcebergCompactionSettings,
      }).annotate({ title: "icebergCompaction" }),
      Struct({
        icebergSnapshotManagement: IcebergSnapshotManagementSettings,
      }).annotate({ title: "icebergSnapshotManagement" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TableMaintenanceSettings" }),
);

export type TableMaintenanceSettings =
  | {
      readonly icebergCompaction: IcebergCompactionSettings;
    }
  | {
      readonly icebergSnapshotManagement: IcebergSnapshotManagementSettings;
    };

export const IcebergSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    "order-id": Schema_Number.check(Schema_isFinite()),
    fields: Schema_Array(IcebergSortField),
  }).annotate({ identifier: "IcebergSortOrder" }),
);

export type IcebergSortOrder = {
  readonly "order-id": typeof Schema_Number.Type;
  readonly fields: ReadonlyArray<IcebergSortField>;
};

export const TargetObjectKeyFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partitionedPrefix: PartitionedPrefix,
  }).annotate({ identifier: "TargetObjectKeyFormat" }),
);

export type TargetObjectKeyFormat = {
  readonly partitionedPrefix: PartitionedPrefix;
};

export const ReplicationDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationTableBucketARN: Schema_String.check(schemaPattern_2),
    metrics: optionalKey(optionalRestJsonMember(ReplicationMetrics)),
  }).annotate({ identifier: "ReplicationDestination" }),
);

export type ReplicationDestination = {
  readonly destinationTableBucketARN: typeof Schema_String.Type;
  readonly metrics?: ReplicationMetrics;
};

export const StorageLensDataExport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchMetrics: optionalKey(
      optionalRestJsonMember(StorageLensConfigurationItem),
    ),
    s3BucketDestination: optionalKey(
      optionalRestJsonMember(S3BucketDestination),
    ),
    storageLensTableDestination: optionalKey(
      optionalRestJsonMember(StorageLensTableDestination),
    ),
  }).annotate({ identifier: "StorageLensDataExport" }),
);

export type StorageLensDataExport = {
  readonly cloudWatchMetrics?: StorageLensConfigurationItem;
  readonly s3BucketDestination?: S3BucketDestination;
  readonly storageLensTableDestination?: StorageLensTableDestination;
};

export const GetTableMaintenanceJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableARN: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      status: TableMaintenanceJobStatus,
    }),
  );

export type GetTableMaintenanceJobStatusResponseContent = {
  readonly tableARN: typeof Schema_String.Type;
  readonly status: TableMaintenanceJobStatus;
};

export const GetTableMigrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      migrationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      tableBucketARN: Schema_String.check(schemaPattern_2),
      namespace: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      tableARN: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      type: MigrationType,
      state: MigrationState,
      roleARN: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      reviewMigrationPlan: Schema_Boolean,
      hasValidPlan: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      stateUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      failureReason: optionalKey(
        optionalRestJsonMember(MigrationFailureReason),
      ),
      planningStats: optionalKey(optionalRestJsonMember(PlanningStats)),
      migrationStats: optionalKey(optionalRestJsonMember(MigrationStats)),
      sourceType: MigrationSourceType,
      source: SourceConfiguration,
      dataMigration: DataMigrationOverview,
      migrationOutput: MigrationOutputOverview,
    }),
  );

export type GetTableMigrationResponseContent = {
  readonly migrationId: typeof Schema_String.Type;
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly tableARN?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: MigrationType;
  readonly state: MigrationState;
  readonly roleARN: typeof Schema_String.Type;
  readonly reviewMigrationPlan: typeof Schema_Boolean.Type;
  readonly hasValidPlan?: typeof Schema_Boolean.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly stateUpdatedAt: typeof Schema_String.Type;
  readonly failureReason?: MigrationFailureReason;
  readonly planningStats?: PlanningStats;
  readonly migrationStats?: MigrationStats;
  readonly sourceType: MigrationSourceType;
  readonly source: SourceConfiguration;
  readonly dataMigration: DataMigrationOverview;
  readonly migrationOutput: MigrationOutputOverview;
};

export const PutTableBucketMaintenanceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      type: TableBucketMaintenanceType,
      value: TableBucketMaintenanceConfigurationValue,
    }),
  );

export type PutTableBucketMaintenanceConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly type: TableBucketMaintenanceType;
  readonly value: TableBucketMaintenanceConfigurationValue;
};

export const TableBucketMaintenanceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      TableBucketMaintenanceConfigurationValue,
    ).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "TableBucketMaintenanceConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type TableBucketMaintenanceConfiguration = Readonly<
  Record<typeof Schema_String.Type, TableBucketMaintenanceConfigurationValue>
>;

export const TableMaintenanceConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      settings: optionalKey(optionalRestJsonMember(TableMaintenanceSettings)),
    }).annotate({ identifier: "TableMaintenanceConfigurationValue" }),
  );

export type TableMaintenanceConfigurationValue = {
  readonly status?: MaintenanceStatus;
  readonly settings?: TableMaintenanceSettings;
};

export const DestinationTable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    storageClassConfiguration: optionalKey(
      optionalRestJsonMember(StorageClassConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    properties: optionalKey(optionalRestJsonMember(MigrationTableProperties)),
    schema: optionalKey(optionalRestJsonMember(IcebergSchemaV2)),
    icebergSortOrder: optionalKey(optionalRestJsonMember(IcebergSortOrder)),
  }).annotate({ identifier: "DestinationTable" }),
);

export type DestinationTable = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly storageClassConfiguration?: StorageClassConfiguration;
  readonly tags?: Tags;
  readonly properties?: MigrationTableProperties;
  readonly schema?: IcebergSchemaV2;
  readonly icebergSortOrder?: IcebergSortOrder;
};

export const IcebergMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    schema: optionalKey(optionalRestJsonMember(IcebergSchema)),
    schemaV2: optionalKey(optionalRestJsonMember(IcebergSchemaV2)),
    partitionSpec: optionalKey(optionalRestJsonMember(IcebergPartitionSpec)),
    writeOrder: optionalKey(optionalRestJsonMember(IcebergSortOrder)),
    properties: optionalKey(optionalRestJsonMember(TableProperties)),
  }).annotate({ identifier: "IcebergMetadata" }),
);

export type IcebergMetadata = {
  readonly schema?: IcebergSchema;
  readonly schemaV2?: IcebergSchemaV2;
  readonly partitionSpec?: IcebergPartitionSpec;
  readonly writeOrder?: IcebergSortOrder;
  readonly properties?: TableProperties;
};

export const LoggingEnabled = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetBucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    targetPrefix: Schema_String.check(isMaxCodePoints(1024)),
    targetObjectKeyFormat: TargetObjectKeyFormat,
  }).annotate({ identifier: "LoggingEnabled" }),
);

export type LoggingEnabled = {
  readonly targetBucket: typeof Schema_String.Type;
  readonly targetPrefix: typeof Schema_String.Type;
  readonly targetObjectKeyFormat: TargetObjectKeyFormat;
};

export const TableBucketReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: Schema_Array(ReplicationDestination).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "TableBucketReplicationRule" }),
);

export type TableBucketReplicationRule = {
  readonly destinations: ReadonlyArray<ReplicationDestination>;
};

export const TableReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinations: Schema_Array(ReplicationDestination).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "TableReplicationRule" }),
);

export type TableReplicationRule = {
  readonly destinations: ReadonlyArray<ReplicationDestination>;
};

export const StorageLensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    advancedMetricsCategories: Schema_Array(StorageLensMetricsCategoryType),
    include: optionalKey(optionalRestJsonMember(StorageLensScope)),
    exclude: optionalKey(optionalRestJsonMember(StorageLensScope)),
    dataExport: optionalKey(optionalRestJsonMember(StorageLensDataExport)),
    isEnabled: Schema_Boolean,
    awsOrg: optionalKey(optionalRestJsonMember(StorageLensAwsOrg)),
    storageLensArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(4),
          isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "StorageLensConfiguration" }),
);

export type StorageLensConfiguration = {
  readonly id: typeof Schema_String.Type;
  readonly advancedMetricsCategories: ReadonlyArray<StorageLensMetricsCategoryType>;
  readonly include?: StorageLensScope;
  readonly exclude?: StorageLensScope;
  readonly dataExport?: StorageLensDataExport;
  readonly isEnabled: typeof Schema_Boolean.Type;
  readonly awsOrg?: StorageLensAwsOrg;
  readonly storageLensArn?: typeof Schema_String.Type;
};

export const GetTableBucketMaintenanceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      configuration: TableBucketMaintenanceConfiguration,
    }),
  );

export type GetTableBucketMaintenanceConfigurationResponseContent = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly configuration: TableBucketMaintenanceConfiguration;
};

export const PutTableMaintenanceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      namespace: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      type: TableMaintenanceType,
      value: TableMaintenanceConfigurationValue,
    }),
  );

export type PutTableMaintenanceConfigurationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: TableMaintenanceType;
  readonly value: TableMaintenanceConfigurationValue;
};

export const TableMaintenanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, TableMaintenanceConfigurationValue).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "TableMaintenanceConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TableMaintenanceConfiguration = Readonly<
  Record<typeof Schema_String.Type, TableMaintenanceConfigurationValue>
>;

export const StartTableMigrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleARN: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    destinationTable: DestinationTable,
    sourceType: MigrationSourceType,
    source: SourceConfiguration,
    dataMigration: optionalKey(optionalRestJsonMember(DataMigrationSettings)),
    reviewMigrationPlan: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    migrationOutput: MigrationOutputConfiguration,
  }),
);

export type StartTableMigrationRequest = {
  readonly roleARN: typeof Schema_String.Type;
  readonly destinationTable: DestinationTable;
  readonly sourceType: MigrationSourceType;
  readonly source: SourceConfiguration;
  readonly dataMigration?: DataMigrationSettings;
  readonly reviewMigrationPlan?: typeof Schema_Boolean.Type;
  readonly migrationOutput: MigrationOutputConfiguration;
};

export const TableMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        iceberg: IcebergMetadata,
      }).annotate({ title: "iceberg" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TableMetadata" }),
);

export type TableMetadata = {
  readonly iceberg: IcebergMetadata;
};

export const TableBucketLoggingStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loggingEnabled: optionalKey(optionalRestJsonMember(LoggingEnabled)),
  }).annotate({ identifier: "TableBucketLoggingStatus" }),
);

export type TableBucketLoggingStatus = {
  readonly loggingEnabled?: LoggingEnabled;
};

export const TableBucketReplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      role: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      rules: Schema_Array(TableBucketReplicationRule).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "TableBucketReplicationConfiguration" }),
  );

export type TableBucketReplicationConfiguration = {
  readonly role: typeof Schema_String.Type;
  readonly rules: ReadonlyArray<TableBucketReplicationRule>;
};

export const TableReplicationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      role: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      rules: Schema_Array(TableReplicationRule).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "TableReplicationConfiguration" }),
);

export type TableReplicationConfiguration = {
  readonly role: typeof Schema_String.Type;
  readonly rules: ReadonlyArray<TableReplicationRule>;
};

export const GetStorageLensConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageLensConfiguration: StorageLensConfiguration,
    }),
  );

export type GetStorageLensConfigurationResponseContent = {
  readonly storageLensConfiguration: StorageLensConfiguration;
};

export const PutStorageLensConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      storageLensId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      storageLensConfiguration: StorageLensConfiguration,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type PutStorageLensConfigurationRequest = {
  readonly storageLensId: typeof Schema_String.Type;
  readonly storageLensConfiguration: StorageLensConfiguration;
  readonly tags?: Tags;
};

export const GetTableMaintenanceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableARN: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      configuration: TableMaintenanceConfiguration,
    }),
  );

export type GetTableMaintenanceConfigurationResponseContent = {
  readonly tableARN: typeof Schema_String.Type;
  readonly configuration: TableMaintenanceConfiguration;
};

export const CreateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableBucketARN: Schema_String.check(schemaPattern_2),
    namespace: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    format: OpenTableFormat,
    metadata: optionalKey(optionalRestJsonMember(TableMetadata)),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    storageClassConfiguration: optionalKey(
      optionalRestJsonMember(StorageClassConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateTableRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly format: OpenTableFormat;
  readonly metadata?: TableMetadata;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly storageClassConfiguration?: StorageClassConfiguration;
  readonly tags?: Tags;
};

export const GetTableBucketLoggingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketLoggingStatus: TableBucketLoggingStatus,
    }),
  );

export type GetTableBucketLoggingResponseContent = {
  readonly tableBucketLoggingStatus: TableBucketLoggingStatus;
};

export const PutTableBucketLoggingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      tableBucketLoggingStatus: TableBucketLoggingStatus,
    }),
);

export type PutTableBucketLoggingRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly tableBucketLoggingStatus: TableBucketLoggingStatus;
};

export const GetTableBucketReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versionToken: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      configuration: TableBucketReplicationConfiguration,
    }),
  );

export type GetTableBucketReplicationResponseContent = {
  readonly versionToken: typeof Schema_String.Type;
  readonly configuration: TableBucketReplicationConfiguration;
};

export const PutTableBucketReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tableBucketARN: Schema_String.check(schemaPattern_2),
      versionToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      configuration: TableBucketReplicationConfiguration,
    }),
  );

export type PutTableBucketReplicationRequest = {
  readonly tableBucketARN: typeof Schema_String.Type;
  readonly versionToken?: typeof Schema_String.Type;
  readonly configuration: TableBucketReplicationConfiguration;
};

export const GetTableReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versionToken: Schema_String,
      configuration: TableReplicationConfiguration,
    }),
  );

export type GetTableReplicationResponseContent = {
  readonly versionToken: typeof Schema_String.Type;
  readonly configuration: TableReplicationConfiguration;
};

export const PutTableReplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    versionToken: optionalKey(optionalRestJsonMember(Schema_String)),
    configuration: TableReplicationConfiguration,
  }),
);

export type PutTableReplicationRequest = {
  readonly tableArn: typeof Schema_String.Type;
  readonly versionToken?: typeof Schema_String.Type;
  readonly configuration: TableReplicationConfiguration;
};
