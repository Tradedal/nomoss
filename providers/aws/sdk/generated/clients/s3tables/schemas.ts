// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-z0-9_-]{3,63}\\/table\\/[a-zA-Z0-9-_]{1,255})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9].*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

export const CreateNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  }),
);

export type CreateNamespaceRequest = typeof CreateNamespaceRequest.Type;

export const CreateNamespaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      namespace: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
    }),
);

export type CreateNamespaceResponseContent =
  typeof CreateNamespaceResponseContent.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateTableResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableARN: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_3,
    ),
    versionToken: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }),
);

export type CreateTableResponseContent = typeof CreateTableResponseContent.Type;

export const CreateTableBucketResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      arn: Schema.String.check(schemaPattern),
    }),
  );

export type CreateTableBucketResponseContent =
  typeof CreateTableBucketResponseContent.Type;

export const DeleteNamespaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
  }),
);

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequest.Type;

export const DeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    versionToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }),
);

export type DeleteTableRequest = typeof DeleteTableRequest.Type;

export const DeleteTableBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
  }),
);

export type DeleteTableBucketRequest = typeof DeleteTableBucketRequest.Type;

export const DeleteTableBucketEncryptionRequest = DeleteTableBucketRequest;

export type DeleteTableBucketEncryptionRequest =
  typeof DeleteTableBucketEncryptionRequest.Type;

export const DeleteTableBucketMetricsConfigurationRequest =
  DeleteTableBucketRequest;

export type DeleteTableBucketMetricsConfigurationRequest =
  typeof DeleteTableBucketMetricsConfigurationRequest.Type;

export const DeleteTableBucketPolicyRequest = DeleteTableBucketRequest;

export type DeleteTableBucketPolicyRequest =
  typeof DeleteTableBucketPolicyRequest.Type;

export const DeleteTableBucketReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      versionToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    }),
  );

export type DeleteTableBucketReplicationRequest =
  typeof DeleteTableBucketReplicationRequest.Type;

export const AccessDeniedException = BadRequestException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DeleteTablePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
  }),
);

export type DeleteTablePolicyRequest = typeof DeleteTablePolicyRequest.Type;

export const DeleteTableReplicationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tableArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
      versionToken: Schema.String,
    }),
);

export type DeleteTableReplicationRequest =
  typeof DeleteTableReplicationRequest.Type;

export const GetNamespaceRequest = DeleteNamespaceRequest;

export type GetNamespaceRequest = typeof GetNamespaceRequest.Type;

export const GetNamespaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      namespace: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
      createdAt: Schema.String.annotate({ format: "date-time" }),
      createdBy: Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
        schemaPattern_5,
      ),
      ownerAccountId: Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
        schemaPattern_5,
      ),
      namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetNamespaceResponseContent =
  typeof GetNamespaceResponseContent.Type;

export const GetTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    namespace: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    tableArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type GetTableRequest = typeof GetTableRequest.Type;

export const GetTableBucketRequest = DeleteTableBucketRequest;

export type GetTableBucketRequest = typeof GetTableBucketRequest.Type;

export const GetTableBucketEncryptionRequest = DeleteTableBucketRequest;

export type GetTableBucketEncryptionRequest =
  typeof GetTableBucketEncryptionRequest.Type;

export const GetTableBucketMaintenanceConfigurationRequest =
  DeleteTableBucketRequest;

export type GetTableBucketMaintenanceConfigurationRequest =
  typeof GetTableBucketMaintenanceConfigurationRequest.Type;

export const GetTableBucketMetricsConfigurationRequest =
  DeleteTableBucketRequest;

export type GetTableBucketMetricsConfigurationRequest =
  typeof GetTableBucketMetricsConfigurationRequest.Type;

export const GetTableBucketMetricsConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetTableBucketMetricsConfigurationResponseContent =
  typeof GetTableBucketMetricsConfigurationResponseContent.Type;

export const GetTableBucketPolicyRequest = DeleteTableBucketRequest;

export type GetTableBucketPolicyRequest =
  typeof GetTableBucketPolicyRequest.Type;

export const GetTableBucketPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourcePolicy: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(20480).annotate({
          expected: "a string with at most 20480 code points",
        }),
      ),
    }),
  );

export type GetTableBucketPolicyResponseContent =
  typeof GetTableBucketPolicyResponseContent.Type;

export const GetTableBucketReplicationRequest = DeleteTableBucketRequest;

export type GetTableBucketReplicationRequest =
  typeof GetTableBucketReplicationRequest.Type;

export const GetTableBucketStorageClassRequest = DeleteTableBucketRequest;

export type GetTableBucketStorageClassRequest =
  typeof GetTableBucketStorageClassRequest.Type;

export const GetTableEncryptionRequest = DeleteTablePolicyRequest;

export type GetTableEncryptionRequest = typeof GetTableEncryptionRequest.Type;

export const GetTableMaintenanceConfigurationRequest = DeleteTablePolicyRequest;

export type GetTableMaintenanceConfigurationRequest =
  typeof GetTableMaintenanceConfigurationRequest.Type;

export const GetTableMaintenanceJobStatusRequest = DeleteTablePolicyRequest;

export type GetTableMaintenanceJobStatusRequest =
  typeof GetTableMaintenanceJobStatusRequest.Type;

export const GetTableMetadataLocationRequest = DeleteTablePolicyRequest;

export type GetTableMetadataLocationRequest =
  typeof GetTableMetadataLocationRequest.Type;

export const GetTableMetadataLocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      versionToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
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
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    }),
  );

export type GetTableMetadataLocationResponseContent =
  typeof GetTableMetadataLocationResponseContent.Type;

export const GetTablePolicyRequest = DeleteTablePolicyRequest;

export type GetTablePolicyRequest = typeof GetTablePolicyRequest.Type;

export const GetTablePolicyResponseContent =
  GetTableBucketPolicyResponseContent;

export type GetTablePolicyResponseContent =
  typeof GetTablePolicyResponseContent.Type;

export const GetTableRecordExpirationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
    }),
  );

export type GetTableRecordExpirationConfigurationRequest =
  typeof GetTableRecordExpirationConfigurationRequest.Type;

export const MethodNotAllowedException = BadRequestException;

export type MethodNotAllowedException = typeof MethodNotAllowedException.Type;

export const GetTableRecordExpirationJobStatusRequest =
  GetTableRecordExpirationConfigurationRequest;

export type GetTableRecordExpirationJobStatusRequest =
  typeof GetTableRecordExpirationJobStatusRequest.Type;

export const GetTableReplicationRequest =
  GetTableRecordExpirationConfigurationRequest;

export type GetTableReplicationRequest = typeof GetTableReplicationRequest.Type;

export const GetTableReplicationStatusRequest =
  GetTableRecordExpirationConfigurationRequest;

export type GetTableReplicationStatusRequest =
  typeof GetTableReplicationStatusRequest.Type;

export const GetTableStorageClassRequest = DeleteTablePolicyRequest;

export type GetTableStorageClassRequest =
  typeof GetTableStorageClassRequest.Type;

export const ListNamespacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    prefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    maxNamespaces: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListNamespacesRequest = typeof ListNamespacesRequest.Type;

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    prefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    maxTables: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListTablesRequest = typeof ListTablesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_6,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutTableBucketMetricsConfigurationRequest =
  DeleteTableBucketRequest;

export type PutTableBucketMetricsConfigurationRequest =
  typeof PutTableBucketMetricsConfigurationRequest.Type;

export const PutTableBucketPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      resourcePolicy: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(20480).annotate({
          expected: "a string with at most 20480 code points",
        }),
      ),
    }),
);

export type PutTableBucketPolicyRequest =
  typeof PutTableBucketPolicyRequest.Type;

export const PutTableBucketReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      versionToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      status: Schema.String,
    }),
  );

export type PutTableBucketReplicationResponseContent =
  typeof PutTableBucketReplicationResponseContent.Type;

export const PutTablePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    resourcePolicy: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(20480).annotate({
        expected: "a string with at most 20480 code points",
      }),
    ),
  }),
);

export type PutTablePolicyRequest = typeof PutTablePolicyRequest.Type;

export const PutTableReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      versionToken: Schema.String,
      status: Schema.String,
    }),
  );

export type PutTableReplicationResponseContent =
  typeof PutTableReplicationResponseContent.Type;

export const RenameTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    newNamespaceName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    newName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    versionToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }),
);

export type RenameTableRequest = typeof RenameTableRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_6,
    ),
    tagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateTableMetadataLocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      namespace: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
      versionToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      metadataLocation: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    }),
  );

export type UpdateTableMetadataLocationRequest =
  typeof UpdateTableMetadataLocationRequest.Type;

export const UpdateTableMetadataLocationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
      tableARN: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
      namespace: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern_2,
        ),
      ),
      versionToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      metadataLocation: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    }),
  );

export type UpdateTableMetadataLocationResponseContent =
  typeof UpdateTableMetadataLocationResponseContent.Type;

export const OpenTableFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "OpenTableFormat" }),
);

export type OpenTableFormat = typeof OpenTableFormat.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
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
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const TableType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TableType" }),
);

export type TableType = typeof TableType.Type;

export const TableBucketType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TableBucketType" }),
);

export type TableBucketType = typeof TableBucketType.Type;

export const TableRecordExpirationJobStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "TableRecordExpirationJobStatus" }),
);

export type TableRecordExpirationJobStatus =
  typeof TableRecordExpirationJobStatus.Type;

export const TableRecordExpirationJobMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deletedDataFiles: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      deletedRecords: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      removedFilesSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "TableRecordExpirationJobMetrics" }),
);

export type TableRecordExpirationJobMetrics =
  typeof TableRecordExpirationJobMetrics.Type;

export const NamespaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    namespace: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
    ),
    createdAt: Schema.String.annotate({ format: "date-time" }),
    createdBy: Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
      schemaPattern_5,
    ),
    ownerAccountId: Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
      schemaPattern_5,
    ),
    namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "NamespaceSummary" }),
);

export type NamespaceSummary = typeof NamespaceSummary.Type;

export const TableBucketMaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TableBucketMaintenanceType" }),
);

export type TableBucketMaintenanceType = typeof TableBucketMaintenanceType.Type;

export const TableMaintenanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TableMaintenanceType" }),
);

export type TableMaintenanceType = typeof TableMaintenanceType.Type;

export const SSEAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SSEAlgorithm" }),
);

export type SSEAlgorithm = typeof SSEAlgorithm.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const ReplicationInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sourceTableARN: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "ReplicationInformation" }),
);

export type ReplicationInformation = typeof ReplicationInformation.Type;

export const TableRecordExpirationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "TableRecordExpirationStatus" }),
);

export type TableRecordExpirationStatus =
  typeof TableRecordExpirationStatus.Type;

export const TableRecordExpirationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      days: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "TableRecordExpirationSettings" }),
);

export type TableRecordExpirationSettings =
  typeof TableRecordExpirationSettings.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const LastSuccessfulReplicatedUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      metadataLocation: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      timestamp: Schema.String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "LastSuccessfulReplicatedUpdate" }),
);

export type LastSuccessfulReplicatedUpdate =
  typeof LastSuccessfulReplicatedUpdate.Type;

export const MaintenanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "MaintenanceStatus" }),
);

export type MaintenanceStatus = typeof MaintenanceStatus.Type;

export const TableProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "TableProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TableProperties = typeof TableProperties.Type;

export const ReplicationDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationTableBucketARN: Schema.String.check(schemaPattern),
  }).annotate({ identifier: "ReplicationDestination" }),
);

export type ReplicationDestination = typeof ReplicationDestination.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const IcebergUnreferencedFileRemovalSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      unreferencedDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      nonCurrentDays: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "IcebergUnreferencedFileRemovalSettings" }),
  );

export type IcebergUnreferencedFileRemovalSettings =
  typeof IcebergUnreferencedFileRemovalSettings.Type;

export const IcebergSnapshotManagementSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      minSnapshotsToKeep: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      maxSnapshotAgeHours: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "IcebergSnapshotManagementSettings" }),
  );

export type IcebergSnapshotManagementSettings =
  typeof IcebergSnapshotManagementSettings.Type;

export const SchemaField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    name: Schema.String,
    type: Schema.String,
    required: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SchemaField" }),
);

export type SchemaField = typeof SchemaField.Type;

export const SchemaV2FieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SchemaV2FieldType" }),
);

export type SchemaV2FieldType = typeof SchemaV2FieldType.Type;

export const SchemaV2Field = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    name: Schema.String,
    type: Schema.Json.annotate({ expected: "JSON value" }),
    required: Schema.Boolean,
    doc: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "SchemaV2Field" }),
);

export type SchemaV2Field = typeof SchemaV2Field.Type;

export const IcebergPartitionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    "source-id": Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    transform: Schema.String,
    name: Schema.String,
    "field-id": Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "IcebergPartitionField" }),
);

export type IcebergPartitionField = typeof IcebergPartitionField.Type;

export const IcebergCompactionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IcebergCompactionStrategy" }),
);

export type IcebergCompactionStrategy = typeof IcebergCompactionStrategy.Type;

export const IcebergSortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IcebergSortDirection" }),
);

export type IcebergSortDirection = typeof IcebergSortDirection.Type;

export const IcebergNullOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IcebergNullOrder" }),
);

export type IcebergNullOrder = typeof IcebergNullOrder.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_6,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    namespace: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
    ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    type: TableType,
    tableARN: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_3,
    ),
    createdAt: Schema.String.annotate({ format: "date-time" }),
    modifiedAt: Schema.String.annotate({ format: "date-time" }),
    managedByService: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "TableSummary" }),
);

export type TableSummary = typeof TableSummary.Type;

export const GetTableBucketResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.String.check(schemaPattern),
      name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
        schemaPattern_4,
      ),
      ownerAccountId: Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
        schemaPattern_5,
      ),
      createdAt: Schema.String.annotate({ format: "date-time" }),
      tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      type: Schema.optionalKey(optionalRestJsonMember(TableBucketType)),
    }),
);

export type GetTableBucketResponseContent =
  typeof GetTableBucketResponseContent.Type;

export const ListTableBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    prefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    maxBuckets: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    type: Schema.optionalKey(optionalRestJsonMember(TableBucketType)),
  }),
);

export type ListTableBucketsRequest = typeof ListTableBucketsRequest.Type;

export const TableBucketSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.String.check(schemaPattern),
    name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
      schemaPattern_4,
    ),
    ownerAccountId: Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
      schemaPattern_5,
    ),
    createdAt: Schema.String.annotate({ format: "date-time" }),
    tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    type: Schema.optionalKey(optionalRestJsonMember(TableBucketType)),
  }).annotate({ identifier: "TableBucketSummary" }),
);

export type TableBucketSummary = typeof TableBucketSummary.Type;

export const GetTableRecordExpirationJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: TableRecordExpirationJobStatus,
      lastRunTimestamp: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      failureMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      metrics: Schema.optionalKey(
        optionalRestJsonMember(TableRecordExpirationJobMetrics),
      ),
    }),
  );

export type GetTableRecordExpirationJobStatusResponseContent =
  typeof GetTableRecordExpirationJobStatusResponseContent.Type;

export const ListNamespacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      namespaces: Schema.Array(NamespaceSummary),
      continuationToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    }),
);

export type ListNamespacesResponseContent =
  typeof ListNamespacesResponseContent.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sseAlgorithm: SSEAlgorithm,
    kmsKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const StorageClassConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    storageClass: StorageClass,
  }).annotate({ identifier: "StorageClassConfiguration" }),
);

export type StorageClassConfiguration = typeof StorageClassConfiguration.Type;

export const ManagedTableInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    replicationInformation: Schema.optionalKey(
      optionalRestJsonMember(ReplicationInformation),
    ),
  }).annotate({ identifier: "ManagedTableInformation" }),
);

export type ManagedTableInformation = typeof ManagedTableInformation.Type;

export const TableRecordExpirationConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: Schema.optionalKey(
        optionalRestJsonMember(TableRecordExpirationStatus),
      ),
      settings: Schema.optionalKey(
        optionalRestJsonMember(TableRecordExpirationSettings),
      ),
    }).annotate({ identifier: "TableRecordExpirationConfigurationValue" }),
  );

export type TableRecordExpirationConfigurationValue =
  typeof TableRecordExpirationConfigurationValue.Type;

export const ReplicationDestinationStatusModel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      replicationStatus: ReplicationStatus,
      destinationTableBucketArn: Schema.String.check(schemaPattern),
      destinationTableArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_3,
          ),
        ),
      ),
      lastSuccessfulReplicatedUpdate: Schema.optionalKey(
        optionalRestJsonMember(LastSuccessfulReplicatedUpdate),
      ),
      failureMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "ReplicationDestinationStatusModel" }),
  );

export type ReplicationDestinationStatusModel =
  typeof ReplicationDestinationStatusModel.Type;

export const TableBucketReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinations: Schema.Array(ReplicationDestination).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "TableBucketReplicationRule" }),
);

export type TableBucketReplicationRule = typeof TableBucketReplicationRule.Type;

export const TableReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinations: Schema.Array(ReplicationDestination).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "TableReplicationRule" }),
);

export type TableReplicationRule = typeof TableReplicationRule.Type;

export const TableMaintenanceJobStatusValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      status: JobStatus,
      lastRunTimestamp: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      failureMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "TableMaintenanceJobStatusValue" }),
);

export type TableMaintenanceJobStatusValue =
  typeof TableMaintenanceJobStatusValue.Type;

export const TableBucketMaintenanceSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          icebergUnreferencedFileRemoval:
            IcebergUnreferencedFileRemovalSettings,
        }).annotate({ title: "icebergUnreferencedFileRemoval" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TableBucketMaintenanceSettings" }),
);

export type TableBucketMaintenanceSettings =
  typeof TableBucketMaintenanceSettings.Type;

export const IcebergSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fields: Schema.Array(SchemaField),
  }).annotate({ identifier: "IcebergSchema" }),
);

export type IcebergSchema = typeof IcebergSchema.Type;

export const IcebergSchemaV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: SchemaV2FieldType,
    fields: Schema.Array(SchemaV2Field),
    "schema-id": Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    "identifier-field-ids": Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "IcebergSchemaV2" }),
);

export type IcebergSchemaV2 = typeof IcebergSchemaV2.Type;

export const IcebergPartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fields: Schema.Array(IcebergPartitionField),
    "spec-id": Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "IcebergPartitionSpec" }),
);

export type IcebergPartitionSpec = typeof IcebergPartitionSpec.Type;

export const IcebergCompactionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    targetFileSizeMB: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    strategy: Schema.optionalKey(
      optionalRestJsonMember(IcebergCompactionStrategy),
    ),
  }).annotate({ identifier: "IcebergCompactionSettings" }),
);

export type IcebergCompactionSettings = typeof IcebergCompactionSettings.Type;

export const IcebergSortField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    "source-id": Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    transform: Schema.String,
    direction: IcebergSortDirection,
    "null-order": IcebergNullOrder,
  }).annotate({ identifier: "IcebergSortField" }),
);

export type IcebergSortField = typeof IcebergSortField.Type;

export const ListTablesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tables: Schema.Array(TableSummary),
    continuationToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }),
);

export type ListTablesResponseContent = typeof ListTablesResponseContent.Type;

export const ListTableBucketsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tableBuckets: Schema.Array(TableBucketSummary),
      continuationToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    }),
);

export type ListTableBucketsResponseContent =
  typeof ListTableBucketsResponseContent.Type;

export const GetTableBucketEncryptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      encryptionConfiguration: EncryptionConfiguration,
    }),
  );

export type GetTableBucketEncryptionResponseContent =
  typeof GetTableBucketEncryptionResponseContent.Type;

export const GetTableEncryptionResponseContent =
  GetTableBucketEncryptionResponseContent;

export type GetTableEncryptionResponseContent =
  typeof GetTableEncryptionResponseContent.Type;

export const PutTableBucketEncryptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      encryptionConfiguration: EncryptionConfiguration,
    }),
);

export type PutTableBucketEncryptionRequest =
  typeof PutTableBucketEncryptionRequest.Type;

export const CreateTableBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
      schemaPattern_4,
    ),
    encryptionConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    storageClassConfiguration: Schema.optionalKey(
      optionalRestJsonMember(StorageClassConfiguration),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateTableBucketRequest = typeof CreateTableBucketRequest.Type;

export const GetTableBucketStorageClassResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      storageClassConfiguration: StorageClassConfiguration,
    }),
  );

export type GetTableBucketStorageClassResponseContent =
  typeof GetTableBucketStorageClassResponseContent.Type;

export const GetTableStorageClassResponseContent =
  GetTableBucketStorageClassResponseContent;

export type GetTableStorageClassResponseContent =
  typeof GetTableStorageClassResponseContent.Type;

export const PutTableBucketStorageClassRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      storageClassConfiguration: StorageClassConfiguration,
    }),
  );

export type PutTableBucketStorageClassRequest =
  typeof PutTableBucketStorageClassRequest.Type;

export const GetTableResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    type: TableType,
    tableARN: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_3,
    ),
    namespace: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
    ),
    namespaceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    versionToken: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    createdAt: Schema.String.annotate({ format: "date-time" }),
    createdBy: Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
      schemaPattern_5,
    ),
    managedByService: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modifiedAt: Schema.String.annotate({ format: "date-time" }),
    modifiedBy: Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
      schemaPattern_5,
    ),
    ownerAccountId: Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
      schemaPattern_5,
    ),
    format: OpenTableFormat,
    tableBucketId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    managedTableInformation: Schema.optionalKey(
      optionalRestJsonMember(ManagedTableInformation),
    ),
  }),
);

export type GetTableResponseContent = typeof GetTableResponseContent.Type;

export const GetTableRecordExpirationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      configuration: TableRecordExpirationConfigurationValue,
    }),
  );

export type GetTableRecordExpirationConfigurationResponseContent =
  typeof GetTableRecordExpirationConfigurationResponseContent.Type;

export const PutTableRecordExpirationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
      value: TableRecordExpirationConfigurationValue,
    }),
  );

export type PutTableRecordExpirationConfigurationRequest =
  typeof PutTableRecordExpirationConfigurationRequest.Type;

export const GetTableReplicationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sourceTableArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
      destinations: Schema.Array(ReplicationDestinationStatusModel).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    }),
  );

export type GetTableReplicationStatusResponseContent =
  typeof GetTableReplicationStatusResponseContent.Type;

export const TableBucketReplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      role: Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_8,
      ),
      rules: Schema.Array(TableBucketReplicationRule).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    }).annotate({ identifier: "TableBucketReplicationConfiguration" }),
  );

export type TableBucketReplicationConfiguration =
  typeof TableBucketReplicationConfiguration.Type;

export const TableReplicationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      role: Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_8,
      ),
      rules: Schema.Array(TableReplicationRule).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    }).annotate({ identifier: "TableReplicationConfiguration" }),
);

export type TableReplicationConfiguration =
  typeof TableReplicationConfiguration.Type;

export const TableMaintenanceJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TableMaintenanceJobStatusValue).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "TableMaintenanceJobStatus",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TableMaintenanceJobStatus = typeof TableMaintenanceJobStatus.Type;

export const TableBucketMaintenanceConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: Schema.optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      settings: Schema.optionalKey(
        optionalRestJsonMember(TableBucketMaintenanceSettings),
      ),
    }).annotate({ identifier: "TableBucketMaintenanceConfigurationValue" }),
  );

export type TableBucketMaintenanceConfigurationValue =
  typeof TableBucketMaintenanceConfigurationValue.Type;

export const TableMaintenanceSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        icebergCompaction: IcebergCompactionSettings,
      }).annotate({ title: "icebergCompaction" }),
      Schema.Struct({
        icebergSnapshotManagement: IcebergSnapshotManagementSettings,
      }).annotate({ title: "icebergSnapshotManagement" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TableMaintenanceSettings" }),
);

export type TableMaintenanceSettings = typeof TableMaintenanceSettings.Type;

export const IcebergSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    "order-id": Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    fields: Schema.Array(IcebergSortField),
  }).annotate({ identifier: "IcebergSortOrder" }),
);

export type IcebergSortOrder = typeof IcebergSortOrder.Type;

export const GetTableBucketReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      versionToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      configuration: TableBucketReplicationConfiguration,
    }),
  );

export type GetTableBucketReplicationResponseContent =
  typeof GetTableBucketReplicationResponseContent.Type;

export const PutTableBucketReplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      versionToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      configuration: TableBucketReplicationConfiguration,
    }),
  );

export type PutTableBucketReplicationRequest =
  typeof PutTableBucketReplicationRequest.Type;

export const GetTableReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      versionToken: Schema.String,
      configuration: TableReplicationConfiguration,
    }),
  );

export type GetTableReplicationResponseContent =
  typeof GetTableReplicationResponseContent.Type;

export const PutTableReplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_3,
    ),
    versionToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    configuration: TableReplicationConfiguration,
  }),
);

export type PutTableReplicationRequest = typeof PutTableReplicationRequest.Type;

export const GetTableMaintenanceJobStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableARN: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
      status: TableMaintenanceJobStatus,
    }),
  );

export type GetTableMaintenanceJobStatusResponseContent =
  typeof GetTableMaintenanceJobStatusResponseContent.Type;

export const PutTableBucketMaintenanceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      type: TableBucketMaintenanceType,
      value: TableBucketMaintenanceConfigurationValue,
    }),
  );

export type PutTableBucketMaintenanceConfigurationRequest =
  typeof PutTableBucketMaintenanceConfigurationRequest.Type;

export const TableBucketMaintenanceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      TableBucketMaintenanceConfigurationValue,
    ).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "TableBucketMaintenanceConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type TableBucketMaintenanceConfiguration =
  typeof TableBucketMaintenanceConfiguration.Type;

export const TableMaintenanceConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      status: Schema.optionalKey(optionalRestJsonMember(MaintenanceStatus)),
      settings: Schema.optionalKey(
        optionalRestJsonMember(TableMaintenanceSettings),
      ),
    }).annotate({ identifier: "TableMaintenanceConfigurationValue" }),
  );

export type TableMaintenanceConfigurationValue =
  typeof TableMaintenanceConfigurationValue.Type;

export const IcebergMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    schema: Schema.optionalKey(optionalRestJsonMember(IcebergSchema)),
    schemaV2: Schema.optionalKey(optionalRestJsonMember(IcebergSchemaV2)),
    partitionSpec: Schema.optionalKey(
      optionalRestJsonMember(IcebergPartitionSpec),
    ),
    writeOrder: Schema.optionalKey(optionalRestJsonMember(IcebergSortOrder)),
    properties: Schema.optionalKey(optionalRestJsonMember(TableProperties)),
  }).annotate({ identifier: "IcebergMetadata" }),
);

export type IcebergMetadata = typeof IcebergMetadata.Type;

export const GetTableBucketMaintenanceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      configuration: TableBucketMaintenanceConfiguration,
    }),
  );

export type GetTableBucketMaintenanceConfigurationResponseContent =
  typeof GetTableBucketMaintenanceConfigurationResponseContent.Type;

export const PutTableMaintenanceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableBucketARN: Schema.String.check(schemaPattern),
      namespace: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern_2,
      ),
      type: TableMaintenanceType,
      value: TableMaintenanceConfigurationValue,
    }),
  );

export type PutTableMaintenanceConfigurationRequest =
  typeof PutTableMaintenanceConfigurationRequest.Type;

export const TableMaintenanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, TableMaintenanceConfigurationValue).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "TableMaintenanceConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TableMaintenanceConfiguration =
  typeof TableMaintenanceConfiguration.Type;

export const TableMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        iceberg: IcebergMetadata,
      }).annotate({ title: "iceberg" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TableMetadata" }),
);

export type TableMetadata = typeof TableMetadata.Type;

export const GetTableMaintenanceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tableARN: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_3,
      ),
      configuration: TableMaintenanceConfiguration,
    }),
  );

export type GetTableMaintenanceConfigurationResponseContent =
  typeof GetTableMaintenanceConfigurationResponseContent.Type;

export const CreateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableBucketARN: Schema.String.check(schemaPattern),
    namespace: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
    ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
      schemaPattern_2,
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
  }),
);

export type CreateTableRequest = typeof CreateTableRequest.Type;
