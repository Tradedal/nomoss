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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:iam::[0-9]*:role\\/", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]*:saml-provider\\/", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}\\p{P}]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\*\\/=+\\-@%]*)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const EntityNotFoundException = AccessDeniedException;

export type EntityNotFoundException = typeof EntityNotFoundException.Type;

export const InternalServiceException = AccessDeniedException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const InvalidInputException = AccessDeniedException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const OperationTimeoutException = AccessDeniedException;

export type OperationTimeoutException = typeof OperationTimeoutException.Type;

export const AssumeDecoratedRoleWithSAMLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SAMLAssertion: Schema_String.check(
        Schema_isMinCodePoints(4),
        Schema_isMaxCodePoints(100000),
      ),
      RoleArn: Schema_String.check(schemaPattern_2),
      PrincipalArn: Schema_String.check(schemaPattern_3),
      DurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
    }),
  );

export type AssumeDecoratedRoleWithSAMLRequest =
  typeof AssumeDecoratedRoleWithSAMLRequest.Type;

export const AssumeDecoratedRoleWithSAMLResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SecretAccessKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SessionToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Expiration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type AssumeDecoratedRoleWithSAMLResponseContent =
  typeof AssumeDecoratedRoleWithSAMLResponseContent.Type;

export const AlreadyExistsException = AccessDeniedException;

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const ResourceNumberLimitExceededException = AccessDeniedException;

export type ResourceNumberLimitExceededException =
  typeof ResourceNumberLimitExceededException.Type;

export const CancelTransactionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransactionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
  }),
);

export type CancelTransactionRequest = typeof CancelTransactionRequest.Type;

export const TransactionCommitInProgressException = AccessDeniedException;

export type TransactionCommitInProgressException =
  typeof TransactionCommitInProgressException.Type;

export const TransactionCommittedException = AccessDeniedException;

export type TransactionCommittedException =
  typeof TransactionCommittedException.Type;

export const CommitTransactionRequest = CancelTransactionRequest;

export type CommitTransactionRequest = typeof CommitTransactionRequest.Type;

export const TransactionCanceledException = AccessDeniedException;

export type TransactionCanceledException =
  typeof TransactionCanceledException.Type;

export const CreateLFTagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type CreateLFTagRequest = typeof CreateLFTagRequest.Type;

export const CreateLakeFormationIdentityCenterConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateLakeFormationIdentityCenterConfigurationResponseContent =
  typeof CreateLakeFormationIdentityCenterConfigurationResponseContent.Type;

export const DeleteDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TableCatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      TableName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type DeleteDataCellsFilterRequest =
  typeof DeleteDataCellsFilterRequest.Type;

export const DeleteLFTagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type DeleteLFTagRequest = typeof DeleteLFTagRequest.Type;

export const DeleteLFTagExpressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type DeleteLFTagExpressionRequest =
  typeof DeleteLFTagExpressionRequest.Type;

export const DeleteLakeFormationIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DeleteLakeFormationIdentityCenterConfigurationRequest =
  typeof DeleteLakeFormationIdentityCenterConfigurationRequest.Type;

export const ResourceNotReadyException = AccessDeniedException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const DeleteRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteRLSPolicyRequest = typeof DeleteRLSPolicyRequest.Type;

export const DeregisterResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type DeregisterResourceRequest = typeof DeregisterResourceRequest.Type;

export const DescribeLakeFormationIdentityCenterConfigurationRequest =
  DeleteLakeFormationIdentityCenterConfigurationRequest;

export type DescribeLakeFormationIdentityCenterConfigurationRequest =
  typeof DescribeLakeFormationIdentityCenterConfigurationRequest.Type;

export const DescribeResourceRequest = DeregisterResourceRequest;

export type DescribeResourceRequest = typeof DescribeResourceRequest.Type;

export const DescribeTransactionRequest = CancelTransactionRequest;

export type DescribeTransactionRequest = typeof DescribeTransactionRequest.Type;

export const ExtendTransactionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ExtendTransactionRequest = typeof ExtendTransactionRequest.Type;

export const GetDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableCatalogId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type GetDataCellsFilterRequest = typeof GetDataCellsFilterRequest.Type;

export const GetDataLakePrincipalRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetDataLakePrincipalRequest =
  typeof GetDataLakePrincipalRequest.Type;

export const GetDataLakePrincipalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDataLakePrincipalResponseContent =
  typeof GetDataLakePrincipalResponseContent.Type;

export const GetDataLakeSettingsRequest =
  DeleteLakeFormationIdentityCenterConfigurationRequest;

export type GetDataLakeSettingsRequest = typeof GetDataLakeSettingsRequest.Type;

export const GetEffectivePermissionsForPathRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      ResourceArn: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type GetEffectivePermissionsForPathRequest =
  typeof GetEffectivePermissionsForPathRequest.Type;

export const GetLFTagRequest = DeleteLFTagRequest;

export type GetLFTagRequest = typeof GetLFTagRequest.Type;

export const GetLFTagResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    TagValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type GetLFTagResponseContent = typeof GetLFTagResponseContent.Type;

export const GetLFTagExpressionRequest = DeleteLFTagExpressionRequest;

export type GetLFTagExpressionRequest = typeof GetLFTagExpressionRequest.Type;

export const GetQueryStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
    ),
  }),
);

export type GetQueryStateRequest = typeof GetQueryStateRequest.Type;

export const GetQueryStatisticsRequest = GetQueryStateRequest;

export type GetQueryStatisticsRequest = typeof GetQueryStatisticsRequest.Type;

export const ExpiredException = AccessDeniedException;

export type ExpiredException = typeof ExpiredException.Type;

export const StatisticsNotReadyYetException = AccessDeniedException;

export type StatisticsNotReadyYetException =
  typeof StatisticsNotReadyYetException.Type;

export const ThrottledException = AccessDeniedException;

export type ThrottledException = typeof ThrottledException.Type;

export const GetRLSPolicyRequest = DeleteRLSPolicyRequest;

export type GetRLSPolicyRequest = typeof GetRLSPolicyRequest.Type;

export const GlueEncryptionException = AccessDeniedException;

export type GlueEncryptionException = typeof GlueEncryptionException.Type;

export const GetTableObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    QueryAsOfTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PartitionPredicate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type GetTableObjectsRequest = typeof GetTableObjectsRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const GetTemporaryGluePartitionCredentialsResponseContent =
  AssumeDecoratedRoleWithSAMLResponseContent;

export type GetTemporaryGluePartitionCredentialsResponseContent =
  typeof GetTemporaryGluePartitionCredentialsResponseContent.Type;

export const PermissionTypeMismatchException = AccessDeniedException;

export type PermissionTypeMismatchException =
  typeof PermissionTypeMismatchException.Type;

export const GetTemporaryGlueTableCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SecretAccessKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SessionToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Expiration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VendedS3Path: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GetTemporaryGlueTableCredentialsResponseContent =
  typeof GetTemporaryGlueTableCredentialsResponseContent.Type;

export const GetWorkUnitResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
    ),
    WorkUnitId: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    WorkUnitToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
    ),
  }),
);

export type GetWorkUnitResultsRequest = typeof GetWorkUnitResultsRequest.Type;

export const GetWorkUnitResultsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultStream: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetWorkUnitResultsResponse = typeof GetWorkUnitResultsResponse.Type;

export const GetWorkUnitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    QueryId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
    ),
  }),
);

export type GetWorkUnitsRequest = typeof GetWorkUnitsRequest.Type;

export const WorkUnitsNotReadyYetException = AccessDeniedException;

export type WorkUnitsNotReadyYetException =
  typeof WorkUnitsNotReadyYetException.Type;

export const ListLFTagExpressionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLFTagExpressionsRequest =
  typeof ListLFTagExpressionsRequest.Type;

export const ListRLSPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRLSPoliciesRequest = typeof ListRLSPoliciesRequest.Type;

export const RegisterResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    UseServiceLinkedRole: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    WithFederation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HybridAccessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    WithPrivilegedAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ExpectedResourceOwnerAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type RegisterResourceRequest = typeof RegisterResourceRequest.Type;

export const StartQueryPlanningResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QueryId: Schema_String,
    }),
  );

export type StartQueryPlanningResponseContent =
  typeof StartQueryPlanningResponseContent.Type;

export const StartTransactionResponseContent = ExtendTransactionRequest;

export type StartTransactionResponseContent =
  typeof StartTransactionResponseContent.Type;

export const UpdateLFTagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValuesToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    TagValuesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type UpdateLFTagRequest = typeof UpdateLFTagRequest.Type;

export const UpdateRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    FilterExpression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdateRLSPolicyRequest = typeof UpdateRLSPolicyRequest.Type;

export const UpdateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String.check(schemaPattern_2),
    ResourceArn: Schema_String,
    WithFederation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HybridAccessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExpectedResourceOwnerAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type UpdateResourceRequest = typeof UpdateResourceRequest.Type;

export const UpdateTableStorageOptimizerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Result: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateTableStorageOptimizerResponseContent =
  typeof UpdateTableStorageOptimizerResponseContent.Type;

export const LFTagPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }).annotate({ identifier: "LFTagPair" }),
);

export type LFTagPair = typeof LFTagPair.Type;

export const DataLakePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataLakePrincipalIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "DataLakePrincipal" }),
);

export type DataLakePrincipal = typeof DataLakePrincipal.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const TransactionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransactionStatus" }),
);

export type TransactionStatus = typeof TransactionStatus.Type;

export const LFTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }).annotate({ identifier: "LFTag" }),
);

export type LFTag = typeof LFTag.Type;

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131072),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Column" }),
);

export type Column = typeof Column.Type;

export const VirtualObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "VirtualObject" }),
);

export type VirtualObject = typeof VirtualObject.Type;

export const QueryStateString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStateString" }),
);

export type QueryStateString = typeof QueryStateString.Type;

export const ExecutionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AverageExecutionTimeMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    DataScannedBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    WorkUnitsExecutedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExecutionStatistics" }),
);

export type ExecutionStatistics = typeof ExecutionStatistics.Type;

export const PlanningStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EstimatedDataToScanBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    PlanningTimeMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    QueueTimeMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    WorkUnitsGeneratedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlanningStatistics" }),
);

export type PlanningStatistics = typeof PlanningStatistics.Type;

export const AuditContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdditionalAuditContext: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AuditContext" }),
);

export type AuditContext = typeof AuditContext.Type;

export const CredentialsScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CredentialsScope" }),
);

export type CredentialsScope = typeof CredentialsScope.Type;

export const TemporaryCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SecretAccessKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SessionToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Expiration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TemporaryCredentials" }),
);

export type TemporaryCredentials = typeof TemporaryCredentials.Type;

export const PartitionValueList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Values: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "PartitionValueList" }),
);

export type PartitionValueList = typeof PartitionValueList.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const WorkUnitRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkUnitIdMax: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    WorkUnitIdMin: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    WorkUnitToken: Schema_String,
  }).annotate({ identifier: "WorkUnitRange" }),
);

export type WorkUnitRange = typeof WorkUnitRange.Type;

export const ResourceShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceShareType" }),
);

export type ResourceShareType = typeof ResourceShareType.Type;

export const DataLakeResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataLakeResourceType" }),
);

export type DataLakeResourceType = typeof DataLakeResourceType.Type;

export const OptimizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OptimizerType" }),
);

export type OptimizerType = typeof OptimizerType.Type;

export const TransactionStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransactionStatusFilter" }),
);

export type TransactionStatusFilter = typeof TransactionStatusFilter.Type;

export const TransactionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransactionType" }),
);

export type TransactionType = typeof TransactionType.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const CatalogResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "CatalogResource" }),
);

export type CatalogResource = typeof CatalogResource.Type;

export const DatabaseResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "DatabaseResource" }),
);

export type DatabaseResource = typeof DatabaseResource.Type;

export const DataLocationResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceArn: Schema_String,
  }).annotate({ identifier: "DataLocationResource" }),
);

export type DataLocationResource = typeof DataLocationResource.Type;

export const DataCellsFilterResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableCatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TableName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DataCellsFilterResource" }),
);

export type DataCellsFilterResource = typeof DataCellsFilterResource.Type;

export const LFTagKeyResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }).annotate({ identifier: "LFTagKeyResource" }),
);

export type LFTagKeyResource = typeof LFTagKeyResource.Type;

export const LFTagExpressionResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "LFTagExpressionResource" }),
);

export type LFTagExpressionResource = typeof LFTagExpressionResource.Type;

export const RLSPolicyResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "RLSPolicyResource" }),
);

export type RLSPolicyResource = typeof RLSPolicyResource.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const ColumnWildcard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExcludedColumnNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ColumnWildcard" }),
);

export type ColumnWildcard = typeof ColumnWildcard.Type;

export const EnableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnableStatus" }),
);

export type EnableStatus = typeof EnableStatus.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const ParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512000),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParametersMap = typeof ParametersMap.Type;

export const DetailsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceShare: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "DetailsMap" }),
);

export type DetailsMap = typeof DetailsMap.Type;

export const TableObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TableObject" }),
);

export type TableObject = typeof TableObject.Type;

export const AdditionalContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "AdditionalContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalContextMap = typeof AdditionalContextMap.Type;

export const TableWildcard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "TableWildcard" }),
);

export type TableWildcard = typeof TableWildcard.Type;

export const FieldNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldNameString" }),
);

export type FieldNameString = typeof FieldNameString.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const StorageOptimizerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StorageOptimizerConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StorageOptimizerConfig = typeof StorageOptimizerConfig.Type;

export const QueryParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "QueryParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryParameterMap = typeof QueryParameterMap.Type;

export const AddObjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    ETag: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Size: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    PartitionValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "AddObjectInput" }),
);

export type AddObjectInput = typeof AddObjectInput.Type;

export const DeleteObjectInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Uri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    ETag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    PartitionValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "DeleteObjectInput" }),
);

export type DeleteObjectInput = typeof DeleteObjectInput.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const AllRowsWildcard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllRowsWildcard" }),
);

export type AllRowsWildcard = typeof AllRowsWildcard.Type;

export const ServiceAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceAuthorization" }),
);

export type ServiceAuthorization = typeof ServiceAuthorization.Type;

export const ListLFTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LFTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLFTagsResponseContent = typeof ListLFTagsResponseContent.Type;

export const ColumnLFTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    LFTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "ColumnLFTag" }),
);

export type ColumnLFTag = typeof ColumnLFTag.Type;

export const CommitTransactionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransactionStatus: Schema_optionalKey(
        optionalRestJsonMember(TransactionStatus),
      ),
    }),
  );

export type CommitTransactionResponseContent =
  typeof CommitTransactionResponseContent.Type;

export const TransactionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    TransactionStatus: Schema_optionalKey(
      optionalRestJsonMember(TransactionStatus),
    ),
    TransactionStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TransactionEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TransactionDescription" }),
);

export type TransactionDescription = typeof TransactionDescription.Type;

export const CreateLFTagExpressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Expression: Schema_Array(LFTag),
    }),
);

export type CreateLFTagExpressionRequest =
  typeof CreateLFTagExpressionRequest.Type;

export const GetLFTagExpressionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Expression: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LFTag)),
      ),
    }),
  );

export type GetLFTagExpressionResponseContent =
  typeof GetLFTagExpressionResponseContent.Type;

export const SearchDatabasesByLFTagsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Expression: Schema_Array(LFTag),
    }),
);

export type SearchDatabasesByLFTagsRequest =
  typeof SearchDatabasesByLFTagsRequest.Type;

export const SearchTablesByLFTagsRequest = SearchDatabasesByLFTagsRequest;

export type SearchTablesByLFTagsRequest =
  typeof SearchTablesByLFTagsRequest.Type;

export const UpdateLFTagExpressionRequest = CreateLFTagExpressionRequest;

export type UpdateLFTagExpressionRequest =
  typeof UpdateLFTagExpressionRequest.Type;

export const LFTagExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Expression: Schema_optionalKey(optionalRestJsonMember(Schema_Array(LFTag))),
  }).annotate({ identifier: "LFTagExpression" }),
);

export type LFTagExpression = typeof LFTagExpression.Type;

export const CreateRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    AttachmentColumns: Schema_Array(Column),
    FilterExpression: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
  }),
);

export type CreateRLSPolicyRequest = typeof CreateRLSPolicyRequest.Type;

export const RLSPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    AttachmentColumns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Column)),
    ),
    FilterExpression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "RLSPolicy" }),
);

export type RLSPolicy = typeof RLSPolicy.Type;

export const DeleteObjectsOnCancelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      TableName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      TransactionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Objects: Schema_Array(VirtualObject).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
);

export type DeleteObjectsOnCancelRequest =
  typeof DeleteObjectsOnCancelRequest.Type;

export const GetQueryStateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      State: QueryStateString,
    }),
);

export type GetQueryStateResponseContent =
  typeof GetQueryStateResponseContent.Type;

export const GetQueryStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExecutionStatistics: Schema_optionalKey(
        optionalRestJsonMember(ExecutionStatistics),
      ),
      PlanningStatistics: Schema_optionalKey(
        optionalRestJsonMember(PlanningStatistics),
      ),
      QuerySubmissionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetQueryStatisticsResponseContent =
  typeof GetQueryStatisticsResponseContent.Type;

export const GetTemporaryDataLocationCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      AuditContext: Schema_optionalKey(optionalRestJsonMember(AuditContext)),
      DataLocations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      CredentialsScope: Schema_optionalKey(
        optionalRestJsonMember(CredentialsScope),
      ),
    }),
  );

export type GetTemporaryDataLocationCredentialsRequest =
  typeof GetTemporaryDataLocationCredentialsRequest.Type;

export const GetTemporaryDataLocationCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Credentials: Schema_optionalKey(
        optionalRestJsonMember(TemporaryCredentials),
      ),
      AccessibleDataLocations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      CredentialsScope: Schema_optionalKey(
        optionalRestJsonMember(CredentialsScope),
      ),
    }),
  );

export type GetTemporaryDataLocationCredentialsResponseContent =
  typeof GetTemporaryDataLocationCredentialsResponseContent.Type;

export const PrincipalPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Permissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Permission)),
    ),
  }).annotate({ identifier: "PrincipalPermissions" }),
);

export type PrincipalPermissions = typeof PrincipalPermissions.Type;

export const GetTemporaryGluePartitionCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TableArn: Schema_String,
      Partition: PartitionValueList,
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      DurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      AuditContext: Schema_optionalKey(optionalRestJsonMember(AuditContext)),
      SupportedPermissionTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PermissionType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(255),
          ),
        ),
      ),
    }),
  );

export type GetTemporaryGluePartitionCredentialsRequest =
  typeof GetTemporaryGluePartitionCredentialsRequest.Type;

export const GetWorkUnitsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QueryId: Schema_String,
      WorkUnitRanges: Schema_Array(WorkUnitRange),
    }),
);

export type GetWorkUnitsResponseContent =
  typeof GetWorkUnitsResponseContent.Type;

export const ListLFTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceShareType: Schema_optionalKey(
      optionalRestJsonMember(ResourceShareType),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLFTagsRequest = typeof ListLFTagsRequest.Type;

export const ListTableStorageOptimizersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      TableName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      StorageOptimizerType: Schema_optionalKey(
        optionalRestJsonMember(OptimizerType),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTableStorageOptimizersRequest =
  typeof ListTableStorageOptimizersRequest.Type;

export const ListTransactionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    StatusFilter: Schema_optionalKey(
      optionalRestJsonMember(TransactionStatusFilter),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type ListTransactionsRequest = typeof ListTransactionsRequest.Type;

export const StartTransactionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransactionType: Schema_optionalKey(
      optionalRestJsonMember(TransactionType),
    ),
  }),
);

export type StartTransactionRequest = typeof StartTransactionRequest.Type;

export const TaggedDatabase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(optionalRestJsonMember(DatabaseResource)),
    LFTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "TaggedDatabase" }),
);

export type TaggedDatabase = typeof TaggedDatabase.Type;

export const LFTagError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LFTag: Schema_optionalKey(optionalRestJsonMember(LFTagPair)),
    Error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
  }).annotate({ identifier: "LFTagError" }),
);

export type LFTagError = typeof LFTagError.Type;

export const TableWithColumnsResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    ColumnNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    ColumnWildcard: Schema_optionalKey(optionalRestJsonMember(ColumnWildcard)),
  }).annotate({ identifier: "TableWithColumnsResource" }),
);

export type TableWithColumnsResource = typeof TableWithColumnsResource.Type;

export const ExternalFilteringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: EnableStatus,
      AuthorizedTargets: Schema_Array(Schema_String),
    }).annotate({ identifier: "ExternalFilteringConfiguration" }),
);

export type ExternalFilteringConfiguration =
  typeof ExternalFilteringConfiguration.Type;

export const ResourceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WithFederation: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HybridAccessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    WithPrivilegedAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    VerificationStatus: Schema_optionalKey(
      optionalRestJsonMember(VerificationStatus),
    ),
    ExpectedResourceOwnerAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }).annotate({ identifier: "ResourceInfo" }),
);

export type ResourceInfo = typeof ResourceInfo.Type;

export const PartitionObjects = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PartitionValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    Objects: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TableObject)),
    ),
  }).annotate({ identifier: "PartitionObjects" }),
);

export type PartitionObjects = typeof PartitionObjects.Type;

export const QuerySessionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    QueryStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ClusterId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    QueryAuthorizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    AdditionalContext: Schema_optionalKey(
      optionalRestJsonMember(AdditionalContextMap),
    ),
  }).annotate({ identifier: "QuerySessionContext" }),
);

export type QuerySessionContext = typeof QuerySessionContext.Type;

export const TableResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TableWildcard: Schema_optionalKey(optionalRestJsonMember(TableWildcard)),
  }).annotate({ identifier: "TableResource" }),
);

export type TableResource = typeof TableResource.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Field: Schema_optionalKey(optionalRestJsonMember(FieldNameString)),
    ComparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(ComparisonOperator),
    ),
    StringValueList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const StorageOptimizer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StorageOptimizerType: Schema_optionalKey(
      optionalRestJsonMember(OptimizerType),
    ),
    Config: Schema_optionalKey(optionalRestJsonMember(StorageOptimizerConfig)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Warnings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastRunDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StorageOptimizer" }),
);

export type StorageOptimizer = typeof StorageOptimizer.Type;

export const StorageOptimizerConfigMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StorageOptimizerConfig).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StorageOptimizerConfigMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StorageOptimizerConfigMap = typeof StorageOptimizerConfigMap.Type;

export const QueryPlanningContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(Schema_isMinLength(1), schemaPattern),
    QueryAsOfTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    QueryParameters: Schema_optionalKey(
      optionalRestJsonMember(QueryParameterMap),
    ),
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "QueryPlanningContext" }),
);

export type QueryPlanningContext = typeof QueryPlanningContext.Type;

export const WriteOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddObject: Schema_optionalKey(optionalRestJsonMember(AddObjectInput)),
    DeleteObject: Schema_optionalKey(optionalRestJsonMember(DeleteObjectInput)),
  }).annotate({ identifier: "WriteOperation" }),
);

export type WriteOperation = typeof WriteOperation.Type;

export const LFTagPolicyResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceType: ResourceType,
    Expression: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LFTag).annotate({ default: [] })),
    ),
    ExpressionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "LFTagPolicyResource" }),
);

export type LFTagPolicyResource = typeof LFTagPolicyResource.Type;

export const RowFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterExpression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    AllRowsWildcard: Schema_optionalKey(
      optionalRestJsonMember(AllRowsWildcard),
    ),
  }).annotate({ identifier: "RowFilter" }),
);

export type RowFilter = typeof RowFilter.Type;

export const RedshiftConnect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "RedshiftConnect" }),
);

export type RedshiftConnect = typeof RedshiftConnect.Type;

export const GetResourceLFTagsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LFTagOnDatabase: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LFTagPair).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      LFTagsOnTable: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LFTagPair).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      LFTagsOnColumns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ColumnLFTag)),
      ),
    }),
  );

export type GetResourceLFTagsResponseContent =
  typeof GetResourceLFTagsResponseContent.Type;

export const DescribeTransactionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransactionDescription: Schema_optionalKey(
        optionalRestJsonMember(TransactionDescription),
      ),
    }),
  );

export type DescribeTransactionResponseContent =
  typeof DescribeTransactionResponseContent.Type;

export const ListTransactionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Transactions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TransactionDescription)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListTransactionsResponseContent =
  typeof ListTransactionsResponseContent.Type;

export const ListLFTagExpressionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LFTagExpressions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LFTagExpression)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLFTagExpressionsResponseContent =
  typeof ListLFTagExpressionsResponseContent.Type;

export const GetRLSPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RLSPolicy: Schema_optionalKey(optionalRestJsonMember(RLSPolicy)),
    }),
);

export type GetRLSPolicyResponseContent =
  typeof GetRLSPolicyResponseContent.Type;

export const ListRLSPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RLSPolicies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RLSPolicy)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRLSPoliciesResponseContent =
  typeof ListRLSPoliciesResponseContent.Type;

export const DataLakeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataLakeAdmins: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
    ),
    ReadOnlyAdmins: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
    ),
    CreateDatabaseDefaultPermissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PrincipalPermissions)),
    ),
    CreateTableDefaultPermissions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PrincipalPermissions)),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(ParametersMap)),
    TrustedResourceOwners: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    AllowExternalDataFiltering: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AllowFullTableExternalDataAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExternalDataFilteringAllowList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
    ),
    AuthorizedSessionTagValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "DataLakeSettings" }),
);

export type DataLakeSettings = typeof DataLakeSettings.Type;

export const SearchDatabasesByLFTagsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DatabaseList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaggedDatabase)),
      ),
    }),
  );

export type SearchDatabasesByLFTagsResponseContent =
  typeof SearchDatabasesByLFTagsResponseContent.Type;

export const AddLFTagsToResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Failures: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LFTagError)),
      ),
    }),
  );

export type AddLFTagsToResourceResponseContent =
  typeof AddLFTagsToResourceResponseContent.Type;

export const RemoveLFTagsFromResourceResponseContent =
  AddLFTagsToResourceResponseContent;

export type RemoveLFTagsFromResourceResponseContent =
  typeof RemoveLFTagsFromResourceResponseContent.Type;

export const DescribeResourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceInfo: Schema_optionalKey(optionalRestJsonMember(ResourceInfo)),
    }),
);

export type DescribeResourceResponseContent =
  typeof DescribeResourceResponseContent.Type;

export const ListResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceInfo)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListResourcesResponseContent =
  typeof ListResourcesResponseContent.Type;

export const GetTableObjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Objects: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PartitionObjects)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type GetTableObjectsResponseContent =
  typeof GetTableObjectsResponseContent.Type;

export const GetTemporaryGlueTableCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TableArn: Schema_String,
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      DurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      AuditContext: Schema_optionalKey(optionalRestJsonMember(AuditContext)),
      SupportedPermissionTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PermissionType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(255),
          ),
        ),
      ),
      S3Path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QuerySessionContext: Schema_optionalKey(
        optionalRestJsonMember(QuerySessionContext),
      ),
    }),
  );

export type GetTemporaryGlueTableCredentialsRequest =
  typeof GetTemporaryGlueTableCredentialsRequest.Type;

export const ListDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Table: Schema_optionalKey(optionalRestJsonMember(TableResource)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListDataCellsFilterRequest = typeof ListDataCellsFilterRequest.Type;

export const TaggedTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Table: Schema_optionalKey(optionalRestJsonMember(TableResource)),
    LFTagOnDatabase: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    LFTagsOnTable: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    LFTagsOnColumns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ColumnLFTag)),
    ),
  }).annotate({ identifier: "TaggedTable" }),
);

export type TaggedTable = typeof TaggedTable.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterConditionList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilterCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListTableStorageOptimizersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StorageOptimizerList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StorageOptimizer)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTableStorageOptimizersResponseContent =
  typeof ListTableStorageOptimizersResponseContent.Type;

export const UpdateTableStorageOptimizerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      TableName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      StorageOptimizerConfig: StorageOptimizerConfigMap,
    }),
  );

export type UpdateTableStorageOptimizerRequest =
  typeof UpdateTableStorageOptimizerRequest.Type;

export const StartQueryPlanningRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryPlanningContext: QueryPlanningContext,
    QueryString: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
    ),
  }),
);

export type StartQueryPlanningRequest = typeof StartQueryPlanningRequest.Type;

export const UpdateTableObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    WriteOperations: Schema_Array(WriteOperation).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type UpdateTableObjectsRequest = typeof UpdateTableObjectsRequest.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_optionalKey(optionalRestJsonMember(CatalogResource)),
    Database: Schema_optionalKey(optionalRestJsonMember(DatabaseResource)),
    Table: Schema_optionalKey(optionalRestJsonMember(TableResource)),
    TableWithColumns: Schema_optionalKey(
      optionalRestJsonMember(TableWithColumnsResource),
    ),
    DataLocation: Schema_optionalKey(
      optionalRestJsonMember(DataLocationResource),
    ),
    DataCellsFilter: Schema_optionalKey(
      optionalRestJsonMember(DataCellsFilterResource),
    ),
    LFTag: Schema_optionalKey(optionalRestJsonMember(LFTagKeyResource)),
    LFTagPolicy: Schema_optionalKey(
      optionalRestJsonMember(LFTagPolicyResource),
    ),
    LFTagExpression: Schema_optionalKey(
      optionalRestJsonMember(LFTagExpressionResource),
    ),
    RLSPolicy: Schema_optionalKey(optionalRestJsonMember(RLSPolicyResource)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const DataCellsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableCatalogId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    RowFilter: Schema_optionalKey(optionalRestJsonMember(RowFilter)),
    ColumnNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    ColumnWildcard: Schema_optionalKey(optionalRestJsonMember(ColumnWildcard)),
    VersionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DataCellsFilter" }),
);

export type DataCellsFilter = typeof DataCellsFilter.Type;

export const RedshiftScopeUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        RedshiftConnect: RedshiftConnect,
      }).annotate({ title: "RedshiftConnect" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RedshiftScopeUnion" }),
);

export type RedshiftScopeUnion = typeof RedshiftScopeUnion.Type;

export const GetDataLakeSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataLakeSettings: Schema_optionalKey(
        optionalRestJsonMember(DataLakeSettings),
      ),
    }),
  );

export type GetDataLakeSettingsResponseContent =
  typeof GetDataLakeSettingsResponseContent.Type;

export const PutDataLakeSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DataLakeSettings: DataLakeSettings,
  }),
);

export type PutDataLakeSettingsRequest = typeof PutDataLakeSettingsRequest.Type;

export const SearchTablesByLFTagsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TableList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TaggedTable)),
      ),
    }),
  );

export type SearchTablesByLFTagsResponseContent =
  typeof SearchTablesByLFTagsResponseContent.Type;

export const AddLFTagsToResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Resource: Resource,
    LFTags: Schema_Array(LFTagPair).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type AddLFTagsToResourceRequest = typeof AddLFTagsToResourceRequest.Type;

export const AttachRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Resource: Resource,
    Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    SetDefault: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type AttachRLSPolicyRequest = typeof AttachRLSPolicyRequest.Type;

export const CreateLakeFormationOptInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Principal: DataLakePrincipal,
      Resource: Resource,
      Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    }),
);

export type CreateLakeFormationOptInRequest =
  typeof CreateLakeFormationOptInRequest.Type;

export const DeleteLakeFormationOptInRequest = CreateLakeFormationOptInRequest;

export type DeleteLakeFormationOptInRequest =
  typeof DeleteLakeFormationOptInRequest.Type;

export const DetachRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Resource: Resource,
    Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    RemoveDefault: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DetachRLSPolicyRequest = typeof DetachRLSPolicyRequest.Type;

export const GetResourceLFTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Resource: Resource,
    ShowAssignedLFTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type GetResourceLFTagsRequest = typeof GetResourceLFTagsRequest.Type;

export const GrantPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Principal: DataLakePrincipal,
    Resource: Resource,
    Permissions: Schema_Array(Permission),
    Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    PermissionsWithGrantOption: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Permission)),
    ),
  }),
);

export type GrantPermissionsRequest = typeof GrantPermissionsRequest.Type;

export const ListLakeFormationOptInsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLakeFormationOptInsRequest =
  typeof ListLakeFormationOptInsRequest.Type;

export const ListPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(DataLakeResourceType),
    ),
    Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    IncludeRelated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const ListRLSPolicyAttachmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
      Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      PolicyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRLSPolicyAttachmentsRequest =
  typeof ListRLSPolicyAttachmentsRequest.Type;

export const RemoveLFTagsFromResourceRequest = AddLFTagsToResourceRequest;

export type RemoveLFTagsFromResourceRequest =
  typeof RemoveLFTagsFromResourceRequest.Type;

export const RevokePermissionsRequest = GrantPermissionsRequest;

export type RevokePermissionsRequest = typeof RevokePermissionsRequest.Type;

export const BatchPermissionsRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
      PermissionsWithGrantOption: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
    }).annotate({ identifier: "BatchPermissionsRequestEntry" }),
);

export type BatchPermissionsRequestEntry =
  typeof BatchPermissionsRequestEntry.Type;

export const PrincipalResourcePermissions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
      Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      PermissionsWithGrantOption: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      AdditionalDetails: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
      LastUpdated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalResourcePermissions" }),
);

export type PrincipalResourcePermissions =
  typeof PrincipalResourcePermissions.Type;

export const LakeFormationOptInsInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
    Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "LakeFormationOptInsInfo" }),
);

export type LakeFormationOptInsInfo = typeof LakeFormationOptInsInfo.Type;

export const RLSPolicyAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    PolicyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Principal: Schema_optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
    Condition: Schema_optionalKey(optionalRestJsonMember(Condition)),
    DefaultRLSPolicy: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "RLSPolicyAttachment" }),
);

export type RLSPolicyAttachment = typeof RLSPolicyAttachment.Type;

export const CreateDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TableData: DataCellsFilter,
    }),
);

export type CreateDataCellsFilterRequest =
  typeof CreateDataCellsFilterRequest.Type;

export const GetDataCellsFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataCellsFilter: Schema_optionalKey(
        optionalRestJsonMember(DataCellsFilter),
      ),
    }),
  );

export type GetDataCellsFilterResponseContent =
  typeof GetDataCellsFilterResponseContent.Type;

export const ListDataCellsFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataCellsFilters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataCellsFilter)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDataCellsFilterResponseContent =
  typeof ListDataCellsFilterResponseContent.Type;

export const UpdateDataCellsFilterRequest = CreateDataCellsFilterRequest;

export type UpdateDataCellsFilterRequest =
  typeof UpdateDataCellsFilterRequest.Type;

export const ServiceIntegrationUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Redshift: Schema_Array(RedshiftScopeUnion),
      }).annotate({ title: "Redshift" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServiceIntegrationUnion" }),
);

export type ServiceIntegrationUnion = typeof ServiceIntegrationUnion.Type;

export const BatchGrantPermissionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Entries: Schema_Array(BatchPermissionsRequestEntry),
    }),
);

export type BatchGrantPermissionsRequest =
  typeof BatchGrantPermissionsRequest.Type;

export const BatchRevokePermissionsRequest = BatchGrantPermissionsRequest;

export type BatchRevokePermissionsRequest =
  typeof BatchRevokePermissionsRequest.Type;

export const BatchPermissionsFailureEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RequestEntry: Schema_optionalKey(
        optionalRestJsonMember(BatchPermissionsRequestEntry),
      ),
      Error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    }).annotate({ identifier: "BatchPermissionsFailureEntry" }),
);

export type BatchPermissionsFailureEntry =
  typeof BatchPermissionsFailureEntry.Type;

export const GetEffectivePermissionsForPathResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Permissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PrincipalResourcePermissions)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetEffectivePermissionsForPathResponseContent =
  typeof GetEffectivePermissionsForPathResponseContent.Type;

export const ListPermissionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PrincipalResourcePermissions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PrincipalResourcePermissions)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPermissionsResponseContent =
  typeof ListPermissionsResponseContent.Type;

export const ListLakeFormationOptInsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LakeFormationOptInsInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LakeFormationOptInsInfo)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLakeFormationOptInsResponseContent =
  typeof ListLakeFormationOptInsResponseContent.Type;

export const ListRLSPolicyAttachmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RLSPolicyAttachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RLSPolicyAttachment)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRLSPolicyAttachmentsResponseContent =
  typeof ListRLSPolicyAttachmentsResponseContent.Type;

export const CreateLakeFormationIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      InstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalFiltering: Schema_optionalKey(
        optionalRestJsonMember(ExternalFilteringConfiguration),
      ),
      ShareRecipients: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakePrincipal).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(30),
          ),
        ),
      ),
      ServiceIntegrations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceIntegrationUnion)),
      ),
    }),
  );

export type CreateLakeFormationIdentityCenterConfigurationRequest =
  typeof CreateLakeFormationIdentityCenterConfigurationRequest.Type;

export const DescribeLakeFormationIdentityCenterConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      InstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApplicationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalFiltering: Schema_optionalKey(
        optionalRestJsonMember(ExternalFilteringConfiguration),
      ),
      ShareRecipients: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakePrincipal).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(30),
          ),
        ),
      ),
      ServiceIntegrations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceIntegrationUnion)),
      ),
      ResourceShare: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeLakeFormationIdentityCenterConfigurationResponseContent =
  typeof DescribeLakeFormationIdentityCenterConfigurationResponseContent.Type;

export const UpdateLakeFormationIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CatalogId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      ShareRecipients: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakePrincipal).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(30),
          ),
        ),
      ),
      ServiceIntegrations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceIntegrationUnion)),
      ),
      ApplicationStatus: Schema_optionalKey(
        optionalRestJsonMember(ApplicationStatus),
      ),
      ExternalFiltering: Schema_optionalKey(
        optionalRestJsonMember(ExternalFilteringConfiguration),
      ),
    }),
  );

export type UpdateLakeFormationIdentityCenterConfigurationRequest =
  typeof UpdateLakeFormationIdentityCenterConfigurationRequest.Type;

export const BatchGrantPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Failures: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchPermissionsFailureEntry)),
      ),
    }),
  );

export type BatchGrantPermissionsResponseContent =
  typeof BatchGrantPermissionsResponseContent.Type;

export const BatchRevokePermissionsResponseContent =
  BatchGrantPermissionsResponseContent;

export type BatchRevokePermissionsResponseContent =
  typeof BatchRevokePermissionsResponseContent.Type;
