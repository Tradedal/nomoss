// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type OpenTableFormat = string;

export const OpenTableFormat = Schema.String.annotate({
  identifier: "OpenTableFormat",
});

export type SchemaField = {
  readonly id?: number;
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
};

export const SchemaField = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  name: Schema.String,
  type: Schema.String,
  required: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "SchemaField" });

export type IcebergSchema = {
  readonly fields: globalThis.ReadonlyArray<SchemaField>;
};

export const IcebergSchema = Schema.Struct({
  fields: Schema.Array(SchemaField),
}).annotate({ identifier: "IcebergSchema" });

export type SchemaV2FieldType = string;

export const SchemaV2FieldType = Schema.String.annotate({
  identifier: "SchemaV2FieldType",
});

export type SchemaV2Field = {
  readonly id: number;
  readonly name: string;
  readonly type: Schema.Json;
  readonly required: boolean;
  readonly doc?: string;
};

export const SchemaV2Field = Schema.Struct({
  id: Schema.Finite,
  name: Schema.String,
  type: Schema.Json.annotate({ expected: "JSON value" }),
  required: Schema.Boolean,
  doc: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "SchemaV2Field" });

export type IcebergSchemaV2 = {
  readonly type: SchemaV2FieldType;
  readonly fields: globalThis.ReadonlyArray<SchemaV2Field>;
  readonly "schema-id"?: number;
  readonly "identifier-field-ids"?: globalThis.ReadonlyArray<number>;
};

export const IcebergSchemaV2 = Schema.Struct({
  type: SchemaV2FieldType,
  fields: Schema.Array(SchemaV2Field),
  "schema-id": Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  "identifier-field-ids": Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.Finite)),
  ),
}).annotate({ identifier: "IcebergSchemaV2" });

export type IcebergPartitionField = {
  readonly "source-id": number;
  readonly transform: string;
  readonly name: string;
  readonly "field-id"?: number;
};

export const IcebergPartitionField = Schema.Struct({
  "source-id": Schema.Finite,
  transform: Schema.String,
  name: Schema.String,
  "field-id": Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "IcebergPartitionField" });

export type IcebergPartitionSpec = {
  readonly fields: globalThis.ReadonlyArray<IcebergPartitionField>;
  readonly "spec-id"?: number;
};

export const IcebergPartitionSpec = Schema.Struct({
  fields: Schema.Array(IcebergPartitionField),
  "spec-id": Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "IcebergPartitionSpec" });

export type IcebergSortDirection = string;

export const IcebergSortDirection = Schema.String.annotate({
  identifier: "IcebergSortDirection",
});

export type IcebergNullOrder = string;

export const IcebergNullOrder = Schema.String.annotate({
  identifier: "IcebergNullOrder",
});

export type IcebergSortField = {
  readonly "source-id": number;
  readonly transform: string;
  readonly direction: IcebergSortDirection;
  readonly "null-order": IcebergNullOrder;
};

export const IcebergSortField = Schema.Struct({
  "source-id": Schema.Finite,
  transform: Schema.String,
  direction: IcebergSortDirection,
  "null-order": IcebergNullOrder,
}).annotate({ identifier: "IcebergSortField" });

export type IcebergSortOrder = {
  readonly "order-id": number;
  readonly fields: globalThis.ReadonlyArray<IcebergSortField>;
};

export const IcebergSortOrder = Schema.Struct({
  "order-id": Schema.Finite,
  fields: Schema.Array(IcebergSortField),
}).annotate({ identifier: "IcebergSortOrder" });

export type TableProperties = { readonly [x: string]: string };

export const TableProperties = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TableProperties",
  }),
);

export type IcebergMetadata = {
  readonly schema?: IcebergSchema;
  readonly schemaV2?: IcebergSchemaV2;
  readonly partitionSpec?: IcebergPartitionSpec;
  readonly writeOrder?: IcebergSortOrder;
  readonly properties?: TableProperties;
};

export const IcebergMetadata = Schema.Struct({
  schema: Schema.optionalKey(optionalRestJsonMember(IcebergSchema)),
  schemaV2: Schema.optionalKey(optionalRestJsonMember(IcebergSchemaV2)),
  partitionSpec: Schema.optionalKey(
    optionalRestJsonMember(IcebergPartitionSpec),
  ),
  writeOrder: Schema.optionalKey(optionalRestJsonMember(IcebergSortOrder)),
  properties: Schema.optionalKey(optionalRestJsonMember(TableProperties)),
}).annotate({ identifier: "IcebergMetadata" });

export type TableMetadata = { readonly iceberg: IcebergMetadata };

export const TableMetadata = Schema.Union(
  [Schema.Struct({ iceberg: IcebergMetadata }).annotate({ title: "iceberg" })],
  { mode: "oneOf" },
).annotate({ identifier: "TableMetadata" });

export type SSEAlgorithm = string;

export const SSEAlgorithm = Schema.String.annotate({
  identifier: "SSEAlgorithm",
});

export type EncryptionConfiguration = {
  readonly sseAlgorithm: SSEAlgorithm;
  readonly kmsKeyArn?: string;
};

export const EncryptionConfiguration = Schema.Struct({
  sseAlgorithm: SSEAlgorithm,
  kmsKeyArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "EncryptionConfiguration" });

export type StorageClass = string;

export const StorageClass = Schema.String.annotate({
  identifier: "StorageClass",
});

export type StorageClassConfiguration = { readonly storageClass: StorageClass };

export const StorageClassConfiguration = Schema.Struct({
  storageClass: StorageClass,
}).annotate({ identifier: "StorageClassConfiguration" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type TableType = string;

export const TableType = Schema.String.annotate({ identifier: "TableType" });

export type ReplicationInformation = { readonly sourceTableARN: string };

export const ReplicationInformation = Schema.Struct({
  sourceTableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
}).annotate({ identifier: "ReplicationInformation" });

export type ManagedTableInformation = {
  readonly replicationInformation?: ReplicationInformation;
};

export const ManagedTableInformation = Schema.Struct({
  replicationInformation: Schema.optionalKey(
    optionalRestJsonMember(ReplicationInformation),
  ),
}).annotate({ identifier: "ManagedTableInformation" });

export type TableBucketType = string;

export const TableBucketType = Schema.String.annotate({
  identifier: "TableBucketType",
});

export type MaintenanceStatus = string;

export const MaintenanceStatus = Schema.String.annotate({
  identifier: "MaintenanceStatus",
});

export type IcebergUnreferencedFileRemovalSettings = {
  readonly unreferencedDays?: number;
  readonly nonCurrentDays?: number;
};

export const IcebergUnreferencedFileRemovalSettings = Schema.Struct({
  unreferencedDays: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  ),
  nonCurrentDays: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "IcebergUnreferencedFileRemovalSettings" });

export type TableBucketMaintenanceSettings = {
  readonly icebergUnreferencedFileRemoval: IcebergUnreferencedFileRemovalSettings;
};

export const TableBucketMaintenanceSettings = Schema.Union(
  [
    Schema.Struct({
      icebergUnreferencedFileRemoval: IcebergUnreferencedFileRemovalSettings,
    }).annotate({ title: "icebergUnreferencedFileRemoval" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TableBucketMaintenanceSettings" });

export type TableBucketMaintenanceConfigurationValue = {
  readonly status?: MaintenanceStatus;
  readonly settings?: TableBucketMaintenanceSettings;
};

export const TableBucketMaintenanceConfigurationValue = Schema.Struct({
  status: Schema.optionalKey(optionalRestJsonMember(MaintenanceStatus)),
  settings: Schema.optionalKey(
    optionalRestJsonMember(TableBucketMaintenanceSettings),
  ),
}).annotate({ identifier: "TableBucketMaintenanceConfigurationValue" });

export type TableBucketMaintenanceConfiguration = {
  readonly [x: string]: TableBucketMaintenanceConfigurationValue;
};

export const TableBucketMaintenanceConfiguration = Schema.Record(
  Schema.String,
  TableBucketMaintenanceConfigurationValue,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TableBucketMaintenanceConfiguration",
  }),
);

export type ReplicationDestination = {
  readonly destinationTableBucketARN: string;
};

export const ReplicationDestination = Schema.Struct({
  destinationTableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
}).annotate({ identifier: "ReplicationDestination" });

export type TableBucketReplicationRule = {
  readonly destinations: globalThis.ReadonlyArray<ReplicationDestination>;
};

export const TableBucketReplicationRule = Schema.Struct({
  destinations: Schema.Array(ReplicationDestination)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "TableBucketReplicationRule" });

export type TableBucketReplicationConfiguration = {
  readonly role: string;
  readonly rules: globalThis.ReadonlyArray<TableBucketReplicationRule>;
};

export const TableBucketReplicationConfiguration = Schema.Struct({
  role: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
      }),
    ),
  rules: Schema.Array(TableBucketReplicationRule)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
}).annotate({ identifier: "TableBucketReplicationConfiguration" });

export type IcebergCompactionStrategy = string;

export const IcebergCompactionStrategy = Schema.String.annotate({
  identifier: "IcebergCompactionStrategy",
});

export type IcebergCompactionSettings = {
  readonly targetFileSizeMB?: number;
  readonly strategy?: IcebergCompactionStrategy;
};

export const IcebergCompactionSettings = Schema.Struct({
  targetFileSizeMB: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  ),
  strategy: Schema.optionalKey(
    optionalRestJsonMember(IcebergCompactionStrategy),
  ),
}).annotate({ identifier: "IcebergCompactionSettings" });

export type IcebergSnapshotManagementSettings = {
  readonly minSnapshotsToKeep?: number;
  readonly maxSnapshotAgeHours?: number;
};

export const IcebergSnapshotManagementSettings = Schema.Struct({
  minSnapshotsToKeep: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  ),
  maxSnapshotAgeHours: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "IcebergSnapshotManagementSettings" });

export type TableMaintenanceSettings =
  | { readonly icebergCompaction: IcebergCompactionSettings }
  | { readonly icebergSnapshotManagement: IcebergSnapshotManagementSettings };

export const TableMaintenanceSettings = Schema.Union(
  [
    Schema.Struct({ icebergCompaction: IcebergCompactionSettings }).annotate({
      title: "icebergCompaction",
    }),
    Schema.Struct({
      icebergSnapshotManagement: IcebergSnapshotManagementSettings,
    }).annotate({ title: "icebergSnapshotManagement" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TableMaintenanceSettings" });

export type TableMaintenanceConfigurationValue = {
  readonly status?: MaintenanceStatus;
  readonly settings?: TableMaintenanceSettings;
};

export const TableMaintenanceConfigurationValue = Schema.Struct({
  status: Schema.optionalKey(optionalRestJsonMember(MaintenanceStatus)),
  settings: Schema.optionalKey(
    optionalRestJsonMember(TableMaintenanceSettings),
  ),
}).annotate({ identifier: "TableMaintenanceConfigurationValue" });

export type TableMaintenanceConfiguration = {
  readonly [x: string]: TableMaintenanceConfigurationValue;
};

export const TableMaintenanceConfiguration = Schema.Record(
  Schema.String,
  TableMaintenanceConfigurationValue,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TableMaintenanceConfiguration",
  }),
);

export type JobStatus = string;

export const JobStatus = Schema.String.annotate({ identifier: "JobStatus" });

export type TableMaintenanceJobStatusValue = {
  readonly status: JobStatus;
  readonly lastRunTimestamp?: string;
  readonly failureMessage?: string;
};

export const TableMaintenanceJobStatusValue = Schema.Struct({
  status: JobStatus,
  lastRunTimestamp: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  failureMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "TableMaintenanceJobStatusValue" });

export type TableMaintenanceJobStatus = {
  readonly [x: string]: TableMaintenanceJobStatusValue;
};

export const TableMaintenanceJobStatus = Schema.Record(
  Schema.String,
  TableMaintenanceJobStatusValue,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TableMaintenanceJobStatus",
  }),
);

export type TableRecordExpirationStatus = string;

export const TableRecordExpirationStatus = Schema.String.annotate({
  identifier: "TableRecordExpirationStatus",
});

export type TableRecordExpirationSettings = { readonly days?: number };

export const TableRecordExpirationSettings = Schema.Struct({
  days: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "TableRecordExpirationSettings" });

export type TableRecordExpirationConfigurationValue = {
  readonly status?: TableRecordExpirationStatus;
  readonly settings?: TableRecordExpirationSettings;
};

export const TableRecordExpirationConfigurationValue = Schema.Struct({
  status: Schema.optionalKey(
    optionalRestJsonMember(TableRecordExpirationStatus),
  ),
  settings: Schema.optionalKey(
    optionalRestJsonMember(TableRecordExpirationSettings),
  ),
}).annotate({ identifier: "TableRecordExpirationConfigurationValue" });

export type TableRecordExpirationJobStatus = string;

export const TableRecordExpirationJobStatus = Schema.String.annotate({
  identifier: "TableRecordExpirationJobStatus",
});

export type TableRecordExpirationJobMetrics = {
  readonly deletedDataFiles?: number;
  readonly deletedRecords?: number;
  readonly removedFilesSize?: number;
};

export const TableRecordExpirationJobMetrics = Schema.Struct({
  deletedDataFiles: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  deletedRecords: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  removedFilesSize: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "TableRecordExpirationJobMetrics" });

export type TableReplicationRule = {
  readonly destinations: globalThis.ReadonlyArray<ReplicationDestination>;
};

export const TableReplicationRule = Schema.Struct({
  destinations: Schema.Array(ReplicationDestination)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "TableReplicationRule" });

export type TableReplicationConfiguration = {
  readonly role: string;
  readonly rules: globalThis.ReadonlyArray<TableReplicationRule>;
};

export const TableReplicationConfiguration = Schema.Struct({
  role: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:.+:iam::[0-9]{12}:role\\/.+$",
      }),
    ),
  rules: Schema.Array(TableReplicationRule)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
}).annotate({ identifier: "TableReplicationConfiguration" });

export type ReplicationStatus = string;

export const ReplicationStatus = Schema.String.annotate({
  identifier: "ReplicationStatus",
});

export type LastSuccessfulReplicatedUpdate = {
  readonly metadataLocation: string;
  readonly timestamp: string;
};

export const LastSuccessfulReplicatedUpdate = Schema.Struct({
  metadataLocation: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  timestamp: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "LastSuccessfulReplicatedUpdate" });

export type ReplicationDestinationStatusModel = {
  readonly replicationStatus: ReplicationStatus;
  readonly destinationTableBucketArn: string;
  readonly destinationTableArn?: string;
  readonly lastSuccessfulReplicatedUpdate?: LastSuccessfulReplicatedUpdate;
  readonly failureMessage?: string;
};

export const ReplicationDestinationStatusModel = Schema.Struct({
  replicationStatus: ReplicationStatus,
  destinationTableBucketArn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  destinationTableArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          }),
        ),
    ),
  ),
  lastSuccessfulReplicatedUpdate: Schema.optionalKey(
    optionalRestJsonMember(LastSuccessfulReplicatedUpdate),
  ),
  failureMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ReplicationDestinationStatusModel" });

export type NamespaceSummary = {
  readonly namespace: globalThis.ReadonlyArray<string>;
  readonly createdAt: string;
  readonly createdBy: string;
  readonly ownerAccountId: string;
  readonly namespaceId?: string;
  readonly tableBucketId?: string;
};

export const NamespaceSummary = Schema.Struct({
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  ),
  createdAt: Schema.String.annotate({ format: "date-time" }),
  createdBy: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  ownerAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "NamespaceSummary" });

export type TableBucketSummary = {
  readonly arn: string;
  readonly name: string;
  readonly ownerAccountId: string;
  readonly createdAt: string;
  readonly tableBucketId?: string;
  readonly type?: TableBucketType;
};

export const TableBucketSummary = Schema.Struct({
  arn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z-]*$",
      }),
    ),
  ownerAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  createdAt: Schema.String.annotate({ format: "date-time" }),
  tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(TableBucketType)),
}).annotate({ identifier: "TableBucketSummary" });

export type TableSummary = {
  readonly namespace: globalThis.ReadonlyArray<string>;
  readonly name: string;
  readonly type: TableType;
  readonly tableARN: string;
  readonly createdAt: string;
  readonly modifiedAt: string;
  readonly managedByService?: string;
  readonly namespaceId?: string;
  readonly tableBucketId?: string;
};

export const TableSummary = Schema.Struct({
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  type: TableType,
  tableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  createdAt: Schema.String.annotate({ format: "date-time" }),
  modifiedAt: Schema.String.annotate({ format: "date-time" }),
  managedByService: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "TableSummary" });

export type TableBucketMaintenanceType = string;

export const TableBucketMaintenanceType = Schema.String.annotate({
  identifier: "TableBucketMaintenanceType",
});

export type TableMaintenanceType = string;

export const TableMaintenanceType = Schema.String.annotate({
  identifier: "TableMaintenanceType",
});

export type CreateNamespaceRequest = {
  readonly tableBucketARN: string;
  readonly namespace: globalThis.ReadonlyArray<string>;
};

export const CreateNamespaceRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
});

export type CreateNamespaceResponseContent = {
  readonly tableBucketARN: string;
  readonly namespace: globalThis.ReadonlyArray<string>;
};

export const CreateNamespaceResponseContent = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  ),
});

export type BadRequestException = { readonly message?: string };

export const BadRequestException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ForbiddenException = { readonly message?: string };

export const ForbiddenException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type InternalServerErrorException = { readonly message?: string };

export const InternalServerErrorException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NotFoundException = { readonly message?: string };

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type TooManyRequestsException = { readonly message?: string };

export const TooManyRequestsException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateTableRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
  readonly format: OpenTableFormat;
  readonly metadata?: TableMetadata;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly storageClassConfiguration?: StorageClassConfiguration;
  readonly tags?: Tags;
};

export const CreateTableRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  format: OpenTableFormat,
  metadata: Schema.optionalKey(optionalRestJsonMember(TableMetadata)),
  encryptionConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EncryptionConfiguration),
  ),
  storageClassConfiguration: Schema.optionalKey(
    optionalRestJsonMember(StorageClassConfiguration),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateTableResponseContent = {
  readonly tableARN: string;
  readonly versionToken: string;
};

export const CreateTableResponseContent = Schema.Struct({
  tableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type CreateTableBucketRequest = {
  readonly name: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly storageClassConfiguration?: StorageClassConfiguration;
  readonly tags?: Tags;
};

export const CreateTableBucketRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z-]*$",
      }),
    ),
  encryptionConfiguration: Schema.optionalKey(
    optionalRestJsonMember(EncryptionConfiguration),
  ),
  storageClassConfiguration: Schema.optionalKey(
    optionalRestJsonMember(StorageClassConfiguration),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type CreateTableBucketResponseContent = { readonly arn: string };

export const CreateTableBucketResponseContent = Schema.Struct({
  arn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type DeleteNamespaceRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
};

export const DeleteNamespaceRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type DeleteTableRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
  readonly versionToken?: string;
};

export const DeleteTableRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  versionToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type DeleteTableBucketRequest = { readonly tableBucketARN: string };

export const DeleteTableBucketRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type DeleteTableBucketEncryptionRequest = {
  readonly tableBucketARN: string;
};

export const DeleteTableBucketEncryptionRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type DeleteTableBucketMetricsConfigurationRequest = {
  readonly tableBucketARN: string;
};

export const DeleteTableBucketMetricsConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type DeleteTableBucketPolicyRequest = {
  readonly tableBucketARN: string;
};

export const DeleteTableBucketPolicyRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type DeleteTableBucketReplicationRequest = {
  readonly tableBucketARN: string;
  readonly versionToken?: string;
};

export const DeleteTableBucketReplicationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  versionToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteTablePolicyRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const DeleteTablePolicyRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type DeleteTableReplicationRequest = {
  readonly tableArn: string;
  readonly versionToken: string;
};

export const DeleteTableReplicationRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  versionToken: Schema.String,
});

export type GetNamespaceRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
};

export const GetNamespaceRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetNamespaceResponseContent = {
  readonly namespace: globalThis.ReadonlyArray<string>;
  readonly createdAt: string;
  readonly createdBy: string;
  readonly ownerAccountId: string;
  readonly namespaceId?: string;
  readonly tableBucketId?: string;
};

export const GetNamespaceResponseContent = Schema.Struct({
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  ),
  createdAt: Schema.String.annotate({ format: "date-time" }),
  createdBy: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  ownerAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetTableRequest = {
  readonly tableBucketARN?: string;
  readonly namespace?: string;
  readonly name?: string;
  readonly tableArn?: string;
};

export const GetTableRequest = Schema.Struct({
  tableBucketARN: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        }),
      ),
    ),
  ),
  namespace: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate(
            { expected: "a string matching the RegExp ^[0-9a-z_]*$" },
          ),
        ),
    ),
  ),
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate(
            { expected: "a string matching the RegExp ^[0-9a-z_]*$" },
          ),
        ),
    ),
  ),
  tableArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          }),
        ),
    ),
  ),
});

export type GetTableResponseContent = {
  readonly name: string;
  readonly type: TableType;
  readonly tableARN: string;
  readonly namespace: globalThis.ReadonlyArray<string>;
  readonly namespaceId?: string;
  readonly versionToken: string;
  readonly metadataLocation?: string;
  readonly warehouseLocation: string;
  readonly createdAt: string;
  readonly createdBy: string;
  readonly managedByService?: string;
  readonly modifiedAt: string;
  readonly modifiedBy: string;
  readonly ownerAccountId: string;
  readonly format: OpenTableFormat;
  readonly tableBucketId?: string;
  readonly managedTableInformation?: ManagedTableInformation;
};

export const GetTableResponseContent = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  type: TableType,
  tableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  ),
  namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  metadataLocation: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  warehouseLocation: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  createdAt: Schema.String.annotate({ format: "date-time" }),
  createdBy: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  managedByService: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  modifiedAt: Schema.String.annotate({ format: "date-time" }),
  modifiedBy: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  ownerAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  format: OpenTableFormat,
  tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  managedTableInformation: Schema.optionalKey(
    optionalRestJsonMember(ManagedTableInformation),
  ),
});

export type GetTableBucketRequest = { readonly tableBucketARN: string };

export const GetTableBucketRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketResponseContent = {
  readonly arn: string;
  readonly name: string;
  readonly ownerAccountId: string;
  readonly createdAt: string;
  readonly tableBucketId?: string;
  readonly type?: TableBucketType;
};

export const GetTableBucketResponseContent = Schema.Struct({
  arn: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z-]*$",
      }),
    ),
  ownerAccountId: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9].*$",
      }),
    ),
  createdAt: Schema.String.annotate({ format: "date-time" }),
  tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(TableBucketType)),
});

export type GetTableBucketEncryptionRequest = {
  readonly tableBucketARN: string;
};

export const GetTableBucketEncryptionRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketEncryptionResponseContent = {
  readonly encryptionConfiguration: EncryptionConfiguration;
};

export const GetTableBucketEncryptionResponseContent = Schema.Struct({
  encryptionConfiguration: EncryptionConfiguration,
});

export type GetTableBucketMaintenanceConfigurationRequest = {
  readonly tableBucketARN: string;
};

export const GetTableBucketMaintenanceConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketMaintenanceConfigurationResponseContent = {
  readonly tableBucketARN: string;
  readonly configuration: TableBucketMaintenanceConfiguration;
};

export const GetTableBucketMaintenanceConfigurationResponseContent =
  Schema.Struct({
    tableBucketARN: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
      }),
    ),
    configuration: TableBucketMaintenanceConfiguration,
  });

export type GetTableBucketMetricsConfigurationRequest = {
  readonly tableBucketARN: string;
};

export const GetTableBucketMetricsConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketMetricsConfigurationResponseContent = {
  readonly tableBucketARN: string;
  readonly id?: string;
};

export const GetTableBucketMetricsConfigurationResponseContent = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetTableBucketPolicyRequest = { readonly tableBucketARN: string };

export const GetTableBucketPolicyRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketPolicyResponseContent = {
  readonly resourcePolicy: string;
};

export const GetTableBucketPolicyResponseContent = Schema.Struct({
  resourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20480).annotate({
      expected: "a string with at most 20480 code points",
    }),
  ),
});

export type GetTableBucketReplicationRequest = {
  readonly tableBucketARN: string;
};

export const GetTableBucketReplicationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketReplicationResponseContent = {
  readonly versionToken: string;
  readonly configuration: TableBucketReplicationConfiguration;
};

export const GetTableBucketReplicationResponseContent = Schema.Struct({
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  configuration: TableBucketReplicationConfiguration,
});

export type GetTableBucketStorageClassRequest = {
  readonly tableBucketARN: string;
};

export const GetTableBucketStorageClassRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type GetTableBucketStorageClassResponseContent = {
  readonly storageClassConfiguration: StorageClassConfiguration;
};

export const GetTableBucketStorageClassResponseContent = Schema.Struct({
  storageClassConfiguration: StorageClassConfiguration,
});

export type GetTableEncryptionRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const GetTableEncryptionRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetTableEncryptionResponseContent = {
  readonly encryptionConfiguration: EncryptionConfiguration;
};

export const GetTableEncryptionResponseContent = Schema.Struct({
  encryptionConfiguration: EncryptionConfiguration,
});

export type GetTableMaintenanceConfigurationRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const GetTableMaintenanceConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetTableMaintenanceConfigurationResponseContent = {
  readonly tableARN: string;
  readonly configuration: TableMaintenanceConfiguration;
};

export const GetTableMaintenanceConfigurationResponseContent = Schema.Struct({
  tableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  configuration: TableMaintenanceConfiguration,
});

export type GetTableMaintenanceJobStatusRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const GetTableMaintenanceJobStatusRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetTableMaintenanceJobStatusResponseContent = {
  readonly tableARN: string;
  readonly status: TableMaintenanceJobStatus;
};

export const GetTableMaintenanceJobStatusResponseContent = Schema.Struct({
  tableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  status: TableMaintenanceJobStatus,
});

export type GetTableMetadataLocationRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const GetTableMetadataLocationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetTableMetadataLocationResponseContent = {
  readonly versionToken: string;
  readonly metadataLocation?: string;
  readonly warehouseLocation: string;
};

export const GetTableMetadataLocationResponseContent = Schema.Struct({
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  metadataLocation: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  warehouseLocation: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type GetTablePolicyRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const GetTablePolicyRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetTablePolicyResponseContent = { readonly resourcePolicy: string };

export const GetTablePolicyResponseContent = Schema.Struct({
  resourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20480).annotate({
      expected: "a string with at most 20480 code points",
    }),
  ),
});

export type GetTableRecordExpirationConfigurationRequest = {
  readonly tableArn: string;
};

export const GetTableRecordExpirationConfigurationRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
});

export type GetTableRecordExpirationConfigurationResponseContent = {
  readonly configuration: TableRecordExpirationConfigurationValue;
};

export const GetTableRecordExpirationConfigurationResponseContent =
  Schema.Struct({ configuration: TableRecordExpirationConfigurationValue });

export type MethodNotAllowedException = { readonly message?: string };

export const MethodNotAllowedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type GetTableRecordExpirationJobStatusRequest = {
  readonly tableArn: string;
};

export const GetTableRecordExpirationJobStatusRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
});

export type GetTableRecordExpirationJobStatusResponseContent = {
  readonly status: TableRecordExpirationJobStatus;
  readonly lastRunTimestamp?: string;
  readonly failureMessage?: string;
  readonly metrics?: TableRecordExpirationJobMetrics;
};

export const GetTableRecordExpirationJobStatusResponseContent = Schema.Struct({
  status: TableRecordExpirationJobStatus,
  lastRunTimestamp: Schema.optionalKey(
    optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
  ),
  failureMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  metrics: Schema.optionalKey(
    optionalRestJsonMember(TableRecordExpirationJobMetrics),
  ),
});

export type GetTableReplicationRequest = { readonly tableArn: string };

export const GetTableReplicationRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
});

export type GetTableReplicationResponseContent = {
  readonly versionToken: string;
  readonly configuration: TableReplicationConfiguration;
};

export const GetTableReplicationResponseContent = Schema.Struct({
  versionToken: Schema.String,
  configuration: TableReplicationConfiguration,
});

export type GetTableReplicationStatusRequest = { readonly tableArn: string };

export const GetTableReplicationStatusRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
});

export type GetTableReplicationStatusResponseContent = {
  readonly sourceTableArn: string;
  readonly destinations: globalThis.ReadonlyArray<ReplicationDestinationStatusModel>;
};

export const GetTableReplicationStatusResponseContent = Schema.Struct({
  sourceTableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  destinations: Schema.Array(ReplicationDestinationStatusModel)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
});

export type GetTableStorageClassRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
};

export const GetTableStorageClassRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
});

export type GetTableStorageClassResponseContent = {
  readonly storageClassConfiguration: StorageClassConfiguration;
};

export const GetTableStorageClassResponseContent = Schema.Struct({
  storageClassConfiguration: StorageClassConfiguration,
});

export type ListNamespacesRequest = {
  readonly tableBucketARN: string;
  readonly prefix?: string;
  readonly continuationToken?: string;
  readonly maxNamespaces?: number;
};

export const ListNamespacesRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  prefix: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  continuationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  maxNamespaces: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListNamespacesResponseContent = {
  readonly namespaces: globalThis.ReadonlyArray<NamespaceSummary>;
  readonly continuationToken?: string;
};

export const ListNamespacesResponseContent = Schema.Struct({
  namespaces: Schema.Array(NamespaceSummary),
  continuationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type ListTableBucketsRequest = {
  readonly prefix?: string;
  readonly continuationToken?: string;
  readonly maxBuckets?: number;
  readonly type?: TableBucketType;
};

export const ListTableBucketsRequest = Schema.Struct({
  prefix: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ),
  ),
  continuationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  maxBuckets: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(optionalRestJsonMember(TableBucketType)),
});

export type ListTableBucketsResponseContent = {
  readonly tableBuckets: globalThis.ReadonlyArray<TableBucketSummary>;
  readonly continuationToken?: string;
};

export const ListTableBucketsResponseContent = Schema.Struct({
  tableBuckets: Schema.Array(TableBucketSummary),
  continuationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type ListTablesRequest = {
  readonly tableBucketARN: string;
  readonly namespace?: string;
  readonly prefix?: string;
  readonly continuationToken?: string;
  readonly maxTables?: number;
};

export const ListTablesRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate(
            { expected: "a string matching the RegExp ^[0-9a-z_]*$" },
          ),
        ),
    ),
  ),
  prefix: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  continuationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  maxTables: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  ),
});

export type ListTablesResponseContent = {
  readonly tables: globalThis.ReadonlyArray<TableSummary>;
  readonly continuationToken?: string;
};

export const ListTablesResponseContent = Schema.Struct({
  tables: Schema.Array(TableSummary),
  continuationToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type ListTagsForResourceRequest = { readonly resourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
      }),
    ),
});

export type ListTagsForResourceResponseContent = { readonly tags?: Tags };

export const ListTagsForResourceResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
});

export type PutTableBucketEncryptionRequest = {
  readonly tableBucketARN: string;
  readonly encryptionConfiguration: EncryptionConfiguration;
};

export const PutTableBucketEncryptionRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  encryptionConfiguration: EncryptionConfiguration,
});

export type PutTableBucketMaintenanceConfigurationRequest = {
  readonly tableBucketARN: string;
  readonly type: TableBucketMaintenanceType;
  readonly value: TableBucketMaintenanceConfigurationValue;
};

export const PutTableBucketMaintenanceConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  type: TableBucketMaintenanceType,
  value: TableBucketMaintenanceConfigurationValue,
});

export type PutTableBucketMetricsConfigurationRequest = {
  readonly tableBucketARN: string;
};

export const PutTableBucketMetricsConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
});

export type PutTableBucketPolicyRequest = {
  readonly tableBucketARN: string;
  readonly resourcePolicy: string;
};

export const PutTableBucketPolicyRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  resourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20480).annotate({
      expected: "a string with at most 20480 code points",
    }),
  ),
});

export type PutTableBucketReplicationRequest = {
  readonly tableBucketARN: string;
  readonly versionToken?: string;
  readonly configuration: TableBucketReplicationConfiguration;
};

export const PutTableBucketReplicationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  versionToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  configuration: TableBucketReplicationConfiguration,
});

export type PutTableBucketReplicationResponseContent = {
  readonly versionToken: string;
  readonly status: string;
};

export const PutTableBucketReplicationResponseContent = Schema.Struct({
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  status: Schema.String,
});

export type PutTableBucketStorageClassRequest = {
  readonly tableBucketARN: string;
  readonly storageClassConfiguration: StorageClassConfiguration;
};

export const PutTableBucketStorageClassRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  storageClassConfiguration: StorageClassConfiguration,
});

export type PutTableMaintenanceConfigurationRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
  readonly type: TableMaintenanceType;
  readonly value: TableMaintenanceConfigurationValue;
};

export const PutTableMaintenanceConfigurationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  type: TableMaintenanceType,
  value: TableMaintenanceConfigurationValue,
});

export type PutTablePolicyRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
  readonly resourcePolicy: string;
};

export const PutTablePolicyRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  resourcePolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(20480).annotate({
      expected: "a string with at most 20480 code points",
    }),
  ),
});

export type PutTableRecordExpirationConfigurationRequest = {
  readonly tableArn: string;
  readonly value: TableRecordExpirationConfigurationValue;
};

export const PutTableRecordExpirationConfigurationRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  value: TableRecordExpirationConfigurationValue,
});

export type PutTableReplicationRequest = {
  readonly tableArn: string;
  readonly versionToken?: string;
  readonly configuration: TableReplicationConfiguration;
};

export const PutTableReplicationRequest = Schema.Struct({
  tableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  versionToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configuration: TableReplicationConfiguration,
});

export type PutTableReplicationResponseContent = {
  readonly versionToken: string;
  readonly status: string;
};

export const PutTableReplicationResponseContent = Schema.Struct({
  versionToken: Schema.String,
  status: Schema.String,
});

export type RenameTableRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
  readonly newNamespaceName?: string;
  readonly newName?: string;
  readonly versionToken?: string;
};

export const RenameTableRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  newNamespaceName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate(
            { expected: "a string matching the RegExp ^[0-9a-z_]*$" },
          ),
        ),
    ),
  ),
  newName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate(
            { expected: "a string matching the RegExp ^[0-9a-z_]*$" },
          ),
        ),
    ),
  ),
  versionToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: Tags;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
      }),
    ),
  tags: Tags,
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
      }),
    ),
  tagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type UpdateTableMetadataLocationRequest = {
  readonly tableBucketARN: string;
  readonly namespace: string;
  readonly name: string;
  readonly versionToken: string;
  readonly metadataLocation: string;
};

export const UpdateTableMetadataLocationRequest = Schema.Struct({
  tableBucketARN: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
    }),
  ),
  namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  metadataLocation: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type UpdateTableMetadataLocationResponseContent = {
  readonly name: string;
  readonly tableARN: string;
  readonly namespace: globalThis.ReadonlyArray<string>;
  readonly versionToken: string;
  readonly metadataLocation: string;
};

export const UpdateTableMetadataLocationResponseContent = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-z_]*$",
      }),
    ),
  tableARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      }),
    ),
  namespace: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[0-9a-z_]*$",
        }),
      ),
  ),
  versionToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  metadataLocation: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});
