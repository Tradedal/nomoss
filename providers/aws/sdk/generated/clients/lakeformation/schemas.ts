// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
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
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:iam::[0-9]*:role\\/", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]*:saml-provider\\/", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}\\p{P}]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:\\*\\/=+\\-@%]*)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const FederationSourceRetryableException = AccessDeniedException;

export type FederationSourceRetryableException =
  typeof FederationSourceRetryableException.Type;

export const GlueEncryptionException = AccessDeniedException;

export type GlueEncryptionException = typeof GlueEncryptionException.Type;

export const AssumeDecoratedRoleWithSAMLRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SAMLAssertion: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(100000),
      ),
      RoleArn: Schema_String.check(schemaPattern_2),
      PrincipalArn: Schema_String.check(schemaPattern_3),
      DurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            isLessThanOrEqualTo(43200).annotate({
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
    Struct({
      AccessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
      SecretAccessKey: optionalKey(optionalRestJsonMember(Schema_String)),
      SessionToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Expiration: optionalKey(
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
  Struct({
    TransactionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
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
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type CreateLFTagRequest = typeof CreateLFTagRequest.Type;

export const CreateLakeFormationIdentityCenterConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateLakeFormationIdentityCenterConfigurationResponseContent =
  typeof CreateLakeFormationIdentityCenterConfigurationResponseContent.Type;

export const DeleteDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableCatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      TableName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type DeleteDataCellsFilterRequest =
  typeof DeleteDataCellsFilterRequest.Type;

export const DeleteLFTagRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type DeleteLFTagRequest = typeof DeleteLFTagRequest.Type;

export const DeleteLFTagExpressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteRLSPolicyRequest = typeof DeleteRLSPolicyRequest.Type;

export const DeregisterResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    TransactionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ExtendTransactionRequest = typeof ExtendTransactionRequest.Type;

export const GetDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableCatalogId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    DatabaseName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type GetDataCellsFilterRequest = typeof GetDataCellsFilterRequest.Type;

export const GetDataLakePrincipalRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type GetDataLakePrincipalRequest =
  typeof GetDataLakePrincipalRequest.Type;

export const GetDataLakePrincipalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Identity: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDataLakePrincipalResponseContent =
  typeof GetDataLakePrincipalResponseContent.Type;

export const GetDataLakeSettingsRequest =
  DeleteLakeFormationIdentityCenterConfigurationRequest;

export type GetDataLakeSettingsRequest = typeof GetDataLakeSettingsRequest.Type;

export const GetEffectivePermissionsForPathRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      ResourceArn: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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

export type GetEffectivePermissionsForPathRequest =
  typeof GetEffectivePermissionsForPathRequest.Type;

export const GetGlueFunctionSessionContextRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserDefinedFunctionArns: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(1000),
      ),
      DurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
    }),
  );

export type GetGlueFunctionSessionContextRequest =
  typeof GetGlueFunctionSessionContextRequest.Type;

export const GetGlueFunctionSessionContextResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SessionContextId: optionalKey(optionalRestJsonMember(Schema_String)),
      Expiration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetGlueFunctionSessionContextResponseContent =
  typeof GetGlueFunctionSessionContextResponseContent.Type;

export const GetLFTagRequest = DeleteLFTagRequest;

export type GetLFTagRequest = typeof GetLFTagRequest.Type;

export const GetLFTagResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    TagValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }),
);

export type GetLFTagResponseContent = typeof GetLFTagResponseContent.Type;

export const GetLFTagExpressionRequest = DeleteLFTagExpressionRequest;

export type GetLFTagExpressionRequest = typeof GetLFTagExpressionRequest.Type;

export const GetQueryStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryId: Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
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

export const GetTableObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TransactionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    QueryAsOfTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PartitionPredicate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type GetTableObjectsRequest = typeof GetTableObjectsRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const GetTemporaryGlueFunctionCredentialsResponseContent =
  AssumeDecoratedRoleWithSAMLResponseContent;

export type GetTemporaryGlueFunctionCredentialsResponseContent =
  typeof GetTemporaryGlueFunctionCredentialsResponseContent.Type;

export const GetTemporaryGluePartitionCredentialsResponseContent =
  AssumeDecoratedRoleWithSAMLResponseContent;

export type GetTemporaryGluePartitionCredentialsResponseContent =
  typeof GetTemporaryGluePartitionCredentialsResponseContent.Type;

export const PermissionTypeMismatchException = AccessDeniedException;

export type PermissionTypeMismatchException =
  typeof PermissionTypeMismatchException.Type;

export const GetTemporaryGlueTableCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
      SecretAccessKey: optionalKey(optionalRestJsonMember(Schema_String)),
      SessionToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Expiration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VendedS3Path: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type GetTemporaryGlueTableCredentialsResponseContent =
  typeof GetTemporaryGlueTableCredentialsResponseContent.Type;

export const GetWorkUnitResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryId: Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
    WorkUnitId: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    WorkUnitToken: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
    ),
  }),
);

export type GetWorkUnitResultsRequest = typeof GetWorkUnitResultsRequest.Type;

export const GetWorkUnitResultsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResultStream: optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type GetWorkUnitResultsResponse = typeof GetWorkUnitResultsResponse.Type;

export const GetWorkUnitsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    QueryId: Schema_String.check(isMinCodePoints(36), isMaxCodePoints(36)),
  }),
);

export type GetWorkUnitsRequest = typeof GetWorkUnitsRequest.Type;

export const WorkUnitsNotReadyYetException = AccessDeniedException;

export type WorkUnitsNotReadyYetException =
  typeof WorkUnitsNotReadyYetException.Type;

export const ListLFTagExpressionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLFTagExpressionsRequest =
  typeof ListLFTagExpressionsRequest.Type;

export const ListRLSPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListRLSPoliciesRequest = typeof ListRLSPoliciesRequest.Type;

export const RegisterResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    UseServiceLinkedRole: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    RoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    WithFederation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HybridAccessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    WithPrivilegedAccess: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ExpectedResourceOwnerAccount: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type RegisterResourceRequest = typeof RegisterResourceRequest.Type;

export const StartQueryPlanningResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueryId: Schema_String,
    }),
  );

export type StartQueryPlanningResponseContent =
  typeof StartQueryPlanningResponseContent.Type;

export const StartTransactionResponseContent = ExtendTransactionRequest;

export type StartTransactionResponseContent =
  typeof StartTransactionResponseContent.Type;

export const UpdateLFTagRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValuesToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    TagValuesToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }),
);

export type UpdateLFTagRequest = typeof UpdateLFTagRequest.Type;

export const UpdateRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    FilterExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdateRLSPolicyRequest = typeof UpdateRLSPolicyRequest.Type;

export const UpdateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: Schema_String.check(schemaPattern_2),
    ResourceArn: Schema_String,
    WithFederation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HybridAccessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ExpectedResourceOwnerAccount: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type UpdateResourceRequest = typeof UpdateResourceRequest.Type;

export const UpdateTableStorageOptimizerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Result: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateTableStorageOptimizerResponseContent =
  typeof UpdateTableStorageOptimizerResponseContent.Type;

export const LFTagPair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "LFTagPair" }),
);

export type LFTagPair = typeof LFTagPair.Type;

export const DataLakePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataLakePrincipalIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "DataLakePrincipal" }),
);

export type DataLakePrincipal = typeof DataLakePrincipal.Type;

export const FederationSourceErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FederationSourceErrorCode" }),
);

export type FederationSourceErrorCode = typeof FederationSourceErrorCode.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Expression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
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
  Struct({
    TagKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "LFTag" }),
);

export type LFTag = typeof LFTag.Type;

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(131072),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Column" }),
);

export type Column = typeof Column.Type;

export const VirtualObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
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
  Struct({
    AverageExecutionTimeMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    DataScannedBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    WorkUnitsExecutedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExecutionStatistics" }),
);

export type ExecutionStatistics = typeof ExecutionStatistics.Type;

export const PlanningStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EstimatedDataToScanBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    PlanningTimeMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    QueueTimeMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    WorkUnitsGeneratedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlanningStatistics" }),
);

export type PlanningStatistics = typeof PlanningStatistics.Type;

export const AuditContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdditionalAuditContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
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
  Struct({
    AccessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
    SecretAccessKey: optionalKey(optionalRestJsonMember(Schema_String)),
    SessionToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Expiration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TemporaryCredentials" }),
);

export type TemporaryCredentials = typeof TemporaryCredentials.Type;

export const PartitionValueList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Values: Schema_Array(Schema_String).check(isMinLength(1)),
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
  Struct({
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
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "CatalogResource" }),
);

export type CatalogResource = typeof CatalogResource.Type;

export const DatabaseResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "DatabaseResource" }),
);

export type DatabaseResource = typeof DatabaseResource.Type;

export const DataLocationResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceArn: Schema_String,
  }).annotate({ identifier: "DataLocationResource" }),
);

export type DataLocationResource = typeof DataLocationResource.Type;

export const DataCellsFilterResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableCatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TableName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DataCellsFilterResource" }),
);

export type DataCellsFilterResource = typeof DataCellsFilterResource.Type;

export const LFTagKeyResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TagValues: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "LFTagKeyResource" }),
);

export type LFTagKeyResource = typeof LFTagKeyResource.Type;

export const LFTagExpressionResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "LFTagExpressionResource" }),
);

export type LFTagExpressionResource = typeof LFTagExpressionResource.Type;

export const RLSPolicyResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }).annotate({ identifier: "RLSPolicyResource" }),
);

export type RLSPolicyResource = typeof RLSPolicyResource.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ErrorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const ContextAttributeProviderType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContextAttributeProviderType" }),
);

export type ContextAttributeProviderType =
  typeof ContextAttributeProviderType.Type;

export const ColumnWildcard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExcludedColumnNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512000)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern),
    ).annotate({
      identifier: "ParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParametersMap = typeof ParametersMap.Type;

export const DetailsMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceShare: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "DetailsMap" }),
);

export type DetailsMap = typeof DetailsMap.Type;

export const RLSPolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RLSPolicyStatus" }),
);

export type RLSPolicyStatus = typeof RLSPolicyStatus.Type;

export const RLSPolicyStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RLSPolicyStatusReason" }),
);

export type RLSPolicyStatusReason = typeof RLSPolicyStatusReason.Type;

export const TableObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    Size: optionalKey(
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
    Json.annotate({ expected: "JSON value" }),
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
    isPropertyNames(Schema_String).annotate({
      identifier: "StorageOptimizerConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StorageOptimizerConfig = typeof StorageOptimizerConfig.Type;

export const QueryParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "QueryParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryParameterMap = typeof QueryParameterMap.Type;

export const AddObjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    ETag: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_4,
    ),
    Size: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    PartitionValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "AddObjectInput" }),
);

export type AddObjectInput = typeof AddObjectInput.Type;

export const DeleteObjectInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Uri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    PartitionValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "DeleteObjectInput" }),
);

export type DeleteObjectInput = typeof DeleteObjectInput.Type;

export const AnyResourceSupportedTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnyResourceSupportedTypes" }),
);

export type AnyResourceSupportedTypes = typeof AnyResourceSupportedTypes.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const UserDefinedFunctionWildcard = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "UserDefinedFunctionWildcard" }),
);

export type UserDefinedFunctionWildcard =
  typeof UserDefinedFunctionWildcard.Type;

export const CellFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ColumnName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    RowFilterExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "CellFilter" }),
);

export type CellFilter = typeof CellFilter.Type;

export const AllRowsWildcard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllRowsWildcard" }),
);

export type AllRowsWildcard = typeof AllRowsWildcard.Type;

export const ServiceAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceAuthorization" }),
);

export type ServiceAuthorization = typeof ServiceAuthorization.Type;

export const ListLFTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LFTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLFTagsResponseContent = typeof ListLFTagsResponseContent.Type;

export const ColumnLFTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    LFTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "ColumnLFTag" }),
);

export type ColumnLFTag = typeof ColumnLFTag.Type;

export const IdpSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    UseIAMRoleGrants: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "IdpSettings" }),
);

export type IdpSettings = typeof IdpSettings.Type;

export const FederationSourceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FederationSourceErrorCode: optionalKey(
      optionalRestJsonMember(FederationSourceErrorCode),
    ),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type FederationSourceException = typeof FederationSourceException.Type;

export const CommitTransactionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransactionStatus: optionalKey(optionalRestJsonMember(TransactionStatus)),
    }),
  );

export type CommitTransactionResponseContent =
  typeof CommitTransactionResponseContent.Type;

export const TransactionDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransactionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    TransactionStatus: optionalKey(optionalRestJsonMember(TransactionStatus)),
    TransactionStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TransactionEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TransactionDescription" }),
);

export type TransactionDescription = typeof TransactionDescription.Type;

export const CreateLFTagExpressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Expression: optionalKey(optionalRestJsonMember(Schema_Array(LFTag))),
    }),
  );

export type GetLFTagExpressionResponseContent =
  typeof GetLFTagExpressionResponseContent.Type;

export const SearchDatabasesByLFTagsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: optionalKey(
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
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Expression: optionalKey(optionalRestJsonMember(Schema_Array(LFTag))),
  }).annotate({ identifier: "LFTagExpression" }),
);

export type LFTagExpression = typeof LFTagExpression.Type;

export const CreateRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    AttachmentColumns: Schema_Array(Column),
    FilterExpression: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
  }),
);

export type CreateRLSPolicyRequest = typeof CreateRLSPolicyRequest.Type;

export const DeleteObjectsOnCancelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      TableName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      TransactionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      Objects: Schema_Array(VirtualObject).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type DeleteObjectsOnCancelRequest =
  typeof DeleteObjectsOnCancelRequest.Type;

export const GetQueryStateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Error: optionalKey(optionalRestJsonMember(Schema_String)),
      State: QueryStateString,
    }),
);

export type GetQueryStateResponseContent =
  typeof GetQueryStateResponseContent.Type;

export const GetQueryStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExecutionStatistics: optionalKey(
        optionalRestJsonMember(ExecutionStatistics),
      ),
      PlanningStatistics: optionalKey(
        optionalRestJsonMember(PlanningStatistics),
      ),
      QuerySubmissionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetQueryStatisticsResponseContent =
  typeof GetQueryStatisticsResponseContent.Type;

export const GetTemporaryGlueFunctionCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserDefinedFunctionArn: Schema_String,
      AuditContext: optionalKey(optionalRestJsonMember(AuditContext)),
    }),
  );

export type GetTemporaryGlueFunctionCredentialsRequest =
  typeof GetTemporaryGlueFunctionCredentialsRequest.Type;

export const GetTemporaryDataLocationCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      AuditContext: optionalKey(optionalRestJsonMember(AuditContext)),
      DataLocations: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      CredentialsScope: optionalKey(optionalRestJsonMember(CredentialsScope)),
    }),
  );

export type GetTemporaryDataLocationCredentialsRequest =
  typeof GetTemporaryDataLocationCredentialsRequest.Type;

export const GetTemporaryDataLocationCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Credentials: optionalKey(optionalRestJsonMember(TemporaryCredentials)),
      AccessibleDataLocations: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      CredentialsScope: optionalKey(optionalRestJsonMember(CredentialsScope)),
    }),
  );

export type GetTemporaryDataLocationCredentialsResponseContent =
  typeof GetTemporaryDataLocationCredentialsResponseContent.Type;

export const PrincipalPermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Permissions: optionalKey(optionalRestJsonMember(Schema_Array(Permission))),
  }).annotate({ identifier: "PrincipalPermissions" }),
);

export type PrincipalPermissions = typeof PrincipalPermissions.Type;

export const GetTemporaryGluePartitionCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableArn: Schema_String,
      Partition: PartitionValueList,
      Permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      DurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      AuditContext: optionalKey(optionalRestJsonMember(AuditContext)),
      SupportedPermissionTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PermissionType).check(isMinLength(1), isMaxLength(255)),
        ),
      ),
    }),
  );

export type GetTemporaryGluePartitionCredentialsRequest =
  typeof GetTemporaryGluePartitionCredentialsRequest.Type;

export const GetWorkUnitsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      QueryId: Schema_String,
      WorkUnitRanges: Schema_Array(WorkUnitRange),
    }),
);

export type GetWorkUnitsResponseContent =
  typeof GetWorkUnitsResponseContent.Type;

export const ListLFTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceShareType: optionalKey(optionalRestJsonMember(ResourceShareType)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLFTagsRequest = typeof ListLFTagsRequest.Type;

export const ListTableStorageOptimizersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      TableName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      StorageOptimizerType: optionalKey(optionalRestJsonMember(OptimizerType)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTableStorageOptimizersRequest =
  typeof ListTableStorageOptimizersRequest.Type;

export const ListTransactionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    StatusFilter: optionalKey(optionalRestJsonMember(TransactionStatusFilter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type ListTransactionsRequest = typeof ListTransactionsRequest.Type;

export const StartTransactionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransactionType: optionalKey(optionalRestJsonMember(TransactionType)),
  }),
);

export type StartTransactionRequest = typeof StartTransactionRequest.Type;

export const TaggedDatabase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Database: optionalKey(optionalRestJsonMember(DatabaseResource)),
    LFTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "TaggedDatabase" }),
);

export type TaggedDatabase = typeof TaggedDatabase.Type;

export const LFTagError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LFTag: optionalKey(optionalRestJsonMember(LFTagPair)),
    Error: optionalKey(optionalRestJsonMember(ErrorDetail)),
  }).annotate({ identifier: "LFTagError" }),
);

export type LFTagError = typeof LFTagError.Type;

export const ContextAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ProviderType: optionalKey(
      optionalRestJsonMember(ContextAttributeProviderType),
    ),
  }).annotate({ identifier: "ContextAttribute" }),
);

export type ContextAttribute = typeof ContextAttribute.Type;

export const TableWithColumnsResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    ColumnNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    ColumnWildcard: optionalKey(optionalRestJsonMember(ColumnWildcard)),
  }).annotate({ identifier: "TableWithColumnsResource" }),
);

export type TableWithColumnsResource = typeof TableWithColumnsResource.Type;

export const ExternalFilteringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: EnableStatus,
      AuthorizedTargets: Schema_Array(Schema_String),
    }).annotate({ identifier: "ExternalFilteringConfiguration" }),
);

export type ExternalFilteringConfiguration =
  typeof ExternalFilteringConfiguration.Type;

export const ResourceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    RoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WithFederation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    HybridAccessEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    WithPrivilegedAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    VerificationStatus: optionalKey(optionalRestJsonMember(VerificationStatus)),
    ExpectedResourceOwnerAccount: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }).annotate({ identifier: "ResourceInfo" }),
);

export type ResourceInfo = typeof ResourceInfo.Type;

export const RLSPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    AttachmentColumns: optionalKey(
      optionalRestJsonMember(Schema_Array(Column)),
    ),
    FilterExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RLSPolicyStatus)),
    StatusReason: optionalKey(optionalRestJsonMember(RLSPolicyStatusReason)),
  }).annotate({ identifier: "RLSPolicy" }),
);

export type RLSPolicy = typeof RLSPolicy.Type;

export const PartitionObjects = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartitionValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    Objects: optionalKey(optionalRestJsonMember(Schema_Array(TableObject))),
  }).annotate({ identifier: "PartitionObjects" }),
);

export type PartitionObjects = typeof PartitionObjects.Type;

export const QuerySessionContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    QueryStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ClusterId: optionalKey(optionalRestJsonMember(Schema_String)),
    QueryAuthorizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    AdditionalContext: optionalKey(
      optionalRestJsonMember(AdditionalContextMap),
    ),
  }).annotate({ identifier: "QuerySessionContext" }),
);

export type QuerySessionContext = typeof QuerySessionContext.Type;

export const TableResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    TableWildcard: optionalKey(optionalRestJsonMember(TableWildcard)),
  }).annotate({ identifier: "TableResource" }),
);

export type TableResource = typeof TableResource.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Field: optionalKey(optionalRestJsonMember(FieldNameString)),
    ComparisonOperator: optionalKey(optionalRestJsonMember(ComparisonOperator)),
    StringValueList: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const StorageOptimizer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StorageOptimizerType: optionalKey(optionalRestJsonMember(OptimizerType)),
    Config: optionalKey(optionalRestJsonMember(StorageOptimizerConfig)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    Warnings: optionalKey(optionalRestJsonMember(Schema_String)),
    LastRunDetails: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StorageOptimizer" }),
);

export type StorageOptimizer = typeof StorageOptimizer.Type;

export const StorageOptimizerConfigMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, StorageOptimizerConfig).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StorageOptimizerConfigMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StorageOptimizerConfigMap = typeof StorageOptimizerConfigMap.Type;

export const QueryPlanningContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(isMinLength(1), schemaPattern),
    QueryAsOfTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    QueryParameters: optionalKey(optionalRestJsonMember(QueryParameterMap)),
    TransactionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "QueryPlanningContext" }),
);

export type QueryPlanningContext = typeof QueryPlanningContext.Type;

export const WriteOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddObject: optionalKey(optionalRestJsonMember(AddObjectInput)),
    DeleteObject: optionalKey(optionalRestJsonMember(DeleteObjectInput)),
  }).annotate({ identifier: "WriteOperation" }),
);

export type WriteOperation = typeof WriteOperation.Type;

export const AnyResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceType: AnyResourceSupportedTypes,
  }).annotate({ identifier: "AnyResource" }),
);

export type AnyResource = typeof AnyResource.Type;

export const LFTagPolicyResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResourceType: ResourceType,
    Expression: optionalKey(
      optionalRestJsonMember(Schema_Array(LFTag).annotate({ default: [] })),
    ),
    ExpressionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "LFTagPolicyResource" }),
);

export type LFTagPolicyResource = typeof LFTagPolicyResource.Type;

export const UserDefinedFunctionResource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      UserDefinedFunctionWildcard: optionalKey(
        optionalRestJsonMember(UserDefinedFunctionWildcard),
      ),
    }).annotate({ identifier: "UserDefinedFunctionResource" }),
);

export type UserDefinedFunctionResource =
  typeof UserDefinedFunctionResource.Type;

export const RowFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    AllRowsWildcard: optionalKey(optionalRestJsonMember(AllRowsWildcard)),
  }).annotate({ identifier: "RowFilter" }),
);

export type RowFilter = typeof RowFilter.Type;

export const RedshiftConnect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "RedshiftConnect" }),
);

export type RedshiftConnect = typeof RedshiftConnect.Type;

export const GetResourceLFTagsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LFTagOnDatabase: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      LFTagsOnTable: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      LFTagsOnColumns: optionalKey(
        optionalRestJsonMember(Schema_Array(ColumnLFTag)),
      ),
    }),
  );

export type GetResourceLFTagsResponseContent =
  typeof GetResourceLFTagsResponseContent.Type;

export const DescribeTransactionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransactionDescription: optionalKey(
        optionalRestJsonMember(TransactionDescription),
      ),
    }),
  );

export type DescribeTransactionResponseContent =
  typeof DescribeTransactionResponseContent.Type;

export const ListTransactionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Transactions: optionalKey(
        optionalRestJsonMember(Schema_Array(TransactionDescription)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListTransactionsResponseContent =
  typeof ListTransactionsResponseContent.Type;

export const ListLFTagExpressionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LFTagExpressions: optionalKey(
        optionalRestJsonMember(Schema_Array(LFTagExpression)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLFTagExpressionsResponseContent =
  typeof ListLFTagExpressionsResponseContent.Type;

export const DataLakeSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataLakeAdmins: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(isMinLength(0), isMaxLength(30)),
      ),
    ),
    ReadOnlyAdmins: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(isMinLength(0), isMaxLength(30)),
      ),
    ),
    CreateDatabaseDefaultPermissions: optionalKey(
      optionalRestJsonMember(Schema_Array(PrincipalPermissions)),
    ),
    CreateTableDefaultPermissions: optionalKey(
      optionalRestJsonMember(Schema_Array(PrincipalPermissions)),
    ),
    Parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
    TrustedResourceOwners: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    AllowExternalDataFiltering: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AllowFullTableExternalDataAccess: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExternalDataFilteringAllowList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataLakePrincipal).check(isMinLength(0), isMaxLength(30)),
      ),
    ),
    AuthorizedSessionTagValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    IdpSettings: optionalKey(optionalRestJsonMember(IdpSettings)),
  }).annotate({ identifier: "DataLakeSettings" }),
);

export type DataLakeSettings = typeof DataLakeSettings.Type;

export const SearchDatabasesByLFTagsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      DatabaseList: optionalKey(
        optionalRestJsonMember(Schema_Array(TaggedDatabase)),
      ),
    }),
  );

export type SearchDatabasesByLFTagsResponseContent =
  typeof SearchDatabasesByLFTagsResponseContent.Type;

export const AddLFTagsToResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Failures: optionalKey(optionalRestJsonMember(Schema_Array(LFTagError))),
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
    Struct({
      ResourceInfo: optionalKey(optionalRestJsonMember(ResourceInfo)),
    }),
);

export type DescribeResourceResponseContent =
  typeof DescribeResourceResponseContent.Type;

export const ListResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceInfo)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListResourcesResponseContent =
  typeof ListResourcesResponseContent.Type;

export const GetRLSPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RLSPolicy: optionalKey(optionalRestJsonMember(RLSPolicy)),
    }),
);

export type GetRLSPolicyResponseContent =
  typeof GetRLSPolicyResponseContent.Type;

export const ListRLSPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RLSPolicies: optionalKey(optionalRestJsonMember(Schema_Array(RLSPolicy))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRLSPoliciesResponseContent =
  typeof ListRLSPoliciesResponseContent.Type;

export const GetTableObjectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Objects: optionalKey(
        optionalRestJsonMember(Schema_Array(PartitionObjects)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type GetTableObjectsResponseContent =
  typeof GetTableObjectsResponseContent.Type;

export const GetTemporaryGlueTableCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableArn: Schema_String,
      Permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      DurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(900).annotate({
              expected: "a value greater than or equal to 900",
            }),
            isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      AuditContext: optionalKey(optionalRestJsonMember(AuditContext)),
      SupportedPermissionTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PermissionType).check(isMinLength(1), isMaxLength(255)),
        ),
      ),
      S3Path: optionalKey(optionalRestJsonMember(Schema_String)),
      QuerySessionContext: optionalKey(
        optionalRestJsonMember(QuerySessionContext),
      ),
    }),
  );

export type GetTemporaryGlueTableCredentialsRequest =
  typeof GetTemporaryGlueTableCredentialsRequest.Type;

export const ListDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Table: optionalKey(optionalRestJsonMember(TableResource)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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

export type ListDataCellsFilterRequest = typeof ListDataCellsFilterRequest.Type;

export const TaggedTable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Table: optionalKey(optionalRestJsonMember(TableResource)),
    LFTagOnDatabase: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    LFTagsOnTable: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    LFTagsOnColumns: optionalKey(
      optionalRestJsonMember(Schema_Array(ColumnLFTag)),
    ),
  }).annotate({ identifier: "TaggedTable" }),
);

export type TaggedTable = typeof TaggedTable.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterConditionList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilterCondition).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListTableStorageOptimizersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StorageOptimizerList: optionalKey(
        optionalRestJsonMember(Schema_Array(StorageOptimizer)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTableStorageOptimizersResponseContent =
  typeof ListTableStorageOptimizersResponseContent.Type;

export const UpdateTableStorageOptimizerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      DatabaseName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      TableName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      StorageOptimizerConfig: StorageOptimizerConfigMap,
    }),
  );

export type UpdateTableStorageOptimizerRequest =
  typeof UpdateTableStorageOptimizerRequest.Type;

export const StartQueryPlanningRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryPlanningContext: QueryPlanningContext,
    QueryString: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
    ),
  }),
);

export type StartQueryPlanningRequest = typeof StartQueryPlanningRequest.Type;

export const UpdateTableObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    DatabaseName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TransactionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    WriteOperations: Schema_Array(WriteOperation).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }),
);

export type UpdateTableObjectsRequest = typeof UpdateTableObjectsRequest.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnyResource: optionalKey(optionalRestJsonMember(AnyResource)),
    Catalog: optionalKey(optionalRestJsonMember(CatalogResource)),
    Database: optionalKey(optionalRestJsonMember(DatabaseResource)),
    Table: optionalKey(optionalRestJsonMember(TableResource)),
    TableWithColumns: optionalKey(
      optionalRestJsonMember(TableWithColumnsResource),
    ),
    DataLocation: optionalKey(optionalRestJsonMember(DataLocationResource)),
    DataCellsFilter: optionalKey(
      optionalRestJsonMember(DataCellsFilterResource),
    ),
    LFTag: optionalKey(optionalRestJsonMember(LFTagKeyResource)),
    LFTagPolicy: optionalKey(optionalRestJsonMember(LFTagPolicyResource)),
    LFTagExpression: optionalKey(
      optionalRestJsonMember(LFTagExpressionResource),
    ),
    RLSPolicy: optionalKey(optionalRestJsonMember(RLSPolicyResource)),
    UserDefinedFunction: optionalKey(
      optionalRestJsonMember(UserDefinedFunctionResource),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const DataCellsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableCatalogId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    DatabaseName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TableName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    RowFilter: optionalKey(optionalRestJsonMember(RowFilter)),
    ColumnNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    ColumnWildcard: optionalKey(optionalRestJsonMember(ColumnWildcard)),
    VersionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DataCellsFilter" }),
);

export type DataCellsFilter = typeof DataCellsFilter.Type;

export const SelectActionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AuthorizedColumns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    ),
    RowFilter: optionalKey(optionalRestJsonMember(RowFilter)),
    CellFilters: optionalKey(optionalRestJsonMember(Schema_Array(CellFilter))),
  }).annotate({ identifier: "SelectActionDetails" }),
);

export type SelectActionDetails = typeof SelectActionDetails.Type;

export const RedshiftScopeUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      DataLakeSettings: optionalKey(optionalRestJsonMember(DataLakeSettings)),
    }),
  );

export type GetDataLakeSettingsResponseContent =
  typeof GetDataLakeSettingsResponseContent.Type;

export const PutDataLakeSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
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
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      TableList: optionalKey(optionalRestJsonMember(Schema_Array(TaggedTable))),
    }),
  );

export type SearchTablesByLFTagsResponseContent =
  typeof SearchTablesByLFTagsResponseContent.Type;

export const AddLFTagsToResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Resource: Resource,
    LFTags: Schema_Array(LFTagPair).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type AddLFTagsToResourceRequest = typeof AddLFTagsToResourceRequest.Type;

export const AnalyzeAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: DataLakePrincipal,
    Groups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    ContextAttributes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContextAttribute).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    Resource: Resource,
  }),
);

export type AnalyzeAccessRequest = typeof AnalyzeAccessRequest.Type;

export const AttachRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Resource: Resource,
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
    SetDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type AttachRLSPolicyRequest = typeof AttachRLSPolicyRequest.Type;

export const CreateLakeFormationOptInRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Principal: DataLakePrincipal,
      Resource: Resource,
      Condition: optionalKey(optionalRestJsonMember(Condition)),
    }),
);

export type CreateLakeFormationOptInRequest =
  typeof CreateLakeFormationOptInRequest.Type;

export const DeleteLakeFormationOptInRequest = CreateLakeFormationOptInRequest;

export type DeleteLakeFormationOptInRequest =
  typeof DeleteLakeFormationOptInRequest.Type;

export const DetachRLSPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Resource: Resource,
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
    RemoveDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DetachRLSPolicyRequest = typeof DetachRLSPolicyRequest.Type;

export const GetResourceLFTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Resource: Resource,
    ShowAssignedLFTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetResourceLFTagsRequest = typeof GetResourceLFTagsRequest.Type;

export const GrantPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Principal: DataLakePrincipal,
    Resource: Resource,
    Permissions: Schema_Array(Permission),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
    PermissionsWithGrantOption: optionalKey(
      optionalRestJsonMember(Schema_Array(Permission)),
    ),
  }),
);

export type GrantPermissionsRequest = typeof GrantPermissionsRequest.Type;

export const ListLakeFormationOptInsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      Resource: optionalKey(optionalRestJsonMember(Resource)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLakeFormationOptInsRequest =
  typeof ListLakeFormationOptInsRequest.Type;

export const ListPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    ResourceType: optionalKey(optionalRestJsonMember(DataLakeResourceType)),
    Resource: optionalKey(optionalRestJsonMember(Resource)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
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
    IncludeRelated: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(5), schemaPattern),
      ),
    ),
  }),
);

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const ListRLSPolicyAttachmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Resource: optionalKey(optionalRestJsonMember(Resource)),
      Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      PolicyName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      Resource: optionalKey(optionalRestJsonMember(Resource)),
      Permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      Condition: optionalKey(optionalRestJsonMember(Condition)),
      PermissionsWithGrantOption: optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
    }).annotate({ identifier: "BatchPermissionsRequestEntry" }),
);

export type BatchPermissionsRequestEntry =
  typeof BatchPermissionsRequestEntry.Type;

export const PrincipalResourcePermissions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
      Resource: optionalKey(optionalRestJsonMember(Resource)),
      Condition: optionalKey(optionalRestJsonMember(Condition)),
      Permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      PermissionsWithGrantOption: optionalKey(
        optionalRestJsonMember(Schema_Array(Permission)),
      ),
      AdditionalDetails: optionalKey(optionalRestJsonMember(DetailsMap)),
      LastUpdated: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalResourcePermissions" }),
);

export type PrincipalResourcePermissions =
  typeof PrincipalResourcePermissions.Type;

export const LakeFormationOptInsInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resource: optionalKey(optionalRestJsonMember(Resource)),
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "LakeFormationOptInsInfo" }),
);

export type LakeFormationOptInsInfo = typeof LakeFormationOptInsInfo.Type;

export const RLSPolicyAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    PolicyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Resource: optionalKey(optionalRestJsonMember(Resource)),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
    DefaultRLSPolicy: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "RLSPolicyAttachment" }),
);

export type RLSPolicyAttachment = typeof RLSPolicyAttachment.Type;

export const AccessContribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Resource: optionalKey(optionalRestJsonMember(Resource)),
    Actions: optionalKey(optionalRestJsonMember(Schema_Array(Permission))),
    IssuingSource: optionalKey(optionalRestJsonMember(Schema_String)),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
  }).annotate({ identifier: "AccessContribution" }),
);

export type AccessContribution = typeof AccessContribution.Type;

export const RLSContribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    Resource: optionalKey(optionalRestJsonMember(Resource)),
    PolicyName: optionalKey(optionalRestJsonMember(Schema_String)),
    IssuingSource: optionalKey(optionalRestJsonMember(Schema_String)),
    Condition: optionalKey(optionalRestJsonMember(Condition)),
  }).annotate({ identifier: "RLSContribution" }),
);

export type RLSContribution = typeof RLSContribution.Type;

export const CreateDataCellsFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableData: DataCellsFilter,
    }),
);

export type CreateDataCellsFilterRequest =
  typeof CreateDataCellsFilterRequest.Type;

export const GetDataCellsFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataCellsFilter: optionalKey(optionalRestJsonMember(DataCellsFilter)),
    }),
  );

export type GetDataCellsFilterResponseContent =
  typeof GetDataCellsFilterResponseContent.Type;

export const ListDataCellsFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataCellsFilters: optionalKey(
        optionalRestJsonMember(Schema_Array(DataCellsFilter)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDataCellsFilterResponseContent =
  typeof ListDataCellsFilterResponseContent.Type;

export const UpdateDataCellsFilterRequest = CreateDataCellsFilterRequest;

export type UpdateDataCellsFilterRequest =
  typeof UpdateDataCellsFilterRequest.Type;

export const ServiceIntegrationUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      RequestEntry: optionalKey(
        optionalRestJsonMember(BatchPermissionsRequestEntry),
      ),
      Error: optionalKey(optionalRestJsonMember(ErrorDetail)),
    }).annotate({ identifier: "BatchPermissionsFailureEntry" }),
);

export type BatchPermissionsFailureEntry =
  typeof BatchPermissionsFailureEntry.Type;

export const GetEffectivePermissionsForPathResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Permissions: optionalKey(
        optionalRestJsonMember(Schema_Array(PrincipalResourcePermissions)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetEffectivePermissionsForPathResponseContent =
  typeof GetEffectivePermissionsForPathResponseContent.Type;

export const ListPermissionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrincipalResourcePermissions: optionalKey(
        optionalRestJsonMember(Schema_Array(PrincipalResourcePermissions)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPermissionsResponseContent =
  typeof ListPermissionsResponseContent.Type;

export const ListLakeFormationOptInsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LakeFormationOptInsInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(LakeFormationOptInsInfo)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLakeFormationOptInsResponseContent =
  typeof ListLakeFormationOptInsResponseContent.Type;

export const ListRLSPolicyAttachmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RLSPolicyAttachments: optionalKey(
        optionalRestJsonMember(Schema_Array(RLSPolicyAttachment)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRLSPolicyAttachmentsResponseContent =
  typeof ListRLSPolicyAttachmentsResponseContent.Type;

export const AccessDecision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: optionalKey(optionalRestJsonMember(DataLakePrincipal)),
    AuthorizedActions: optionalKey(
      optionalRestJsonMember(Schema_Array(Permission)),
    ),
    SelectActionDetails: optionalKey(
      optionalRestJsonMember(SelectActionDetails),
    ),
    ContributingGrants: optionalKey(
      optionalRestJsonMember(Schema_Array(AccessContribution)),
    ),
    ContributingRLSPolicies: optionalKey(
      optionalRestJsonMember(Schema_Array(RLSContribution)),
    ),
  }).annotate({ identifier: "AccessDecision" }),
);

export type AccessDecision = typeof AccessDecision.Type;

export const CreateLakeFormationIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      InstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalFiltering: optionalKey(
        optionalRestJsonMember(ExternalFilteringConfiguration),
      ),
      ShareRecipients: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakePrincipal).check(
            isMinLength(0),
            isMaxLength(30),
          ),
        ),
      ),
      ServiceIntegrations: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceIntegrationUnion)),
      ),
    }),
  );

export type CreateLakeFormationIdentityCenterConfigurationRequest =
  typeof CreateLakeFormationIdentityCenterConfigurationRequest.Type;

export const DescribeLakeFormationIdentityCenterConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      InstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ApplicationArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalFiltering: optionalKey(
        optionalRestJsonMember(ExternalFilteringConfiguration),
      ),
      ShareRecipients: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakePrincipal).check(
            isMinLength(0),
            isMaxLength(30),
          ),
        ),
      ),
      ServiceIntegrations: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceIntegrationUnion)),
      ),
      ResourceShare: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeLakeFormationIdentityCenterConfigurationResponseContent =
  typeof DescribeLakeFormationIdentityCenterConfigurationResponseContent.Type;

export const UpdateLakeFormationIdentityCenterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CatalogId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      ShareRecipients: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataLakePrincipal).check(
            isMinLength(0),
            isMaxLength(30),
          ),
        ),
      ),
      ServiceIntegrations: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceIntegrationUnion)),
      ),
      ApplicationStatus: optionalKey(optionalRestJsonMember(ApplicationStatus)),
      ExternalFiltering: optionalKey(
        optionalRestJsonMember(ExternalFilteringConfiguration),
      ),
    }),
  );

export type UpdateLakeFormationIdentityCenterConfigurationRequest =
  typeof UpdateLakeFormationIdentityCenterConfigurationRequest.Type;

export const BatchGrantPermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Failures: optionalKey(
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

export const AnalyzeAccessResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessDecision: optionalKey(optionalRestJsonMember(AccessDecision)),
    }),
);

export type AnalyzeAccessResponseContent =
  typeof AnalyzeAccessResponseContent.Type;
