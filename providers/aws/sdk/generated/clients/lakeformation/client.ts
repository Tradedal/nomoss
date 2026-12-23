import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import { Empty, StreamUint8Array } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AddLFTagsToResourceRequest,
  AddLFTagsToResourceResponseContent,
  AlreadyExistsException,
  AnalyzeAccessRequest,
  AnalyzeAccessResponseContent,
  AssumeDecoratedRoleWithSAMLRequest,
  AssumeDecoratedRoleWithSAMLResponseContent,
  AttachRLSPolicyRequest,
  BatchGrantPermissionsRequest,
  BatchGrantPermissionsResponseContent,
  BatchRevokePermissionsRequest,
  BatchRevokePermissionsResponseContent,
  CancelTransactionRequest,
  CommitTransactionRequest,
  CommitTransactionResponseContent,
  ConcurrentModificationException,
  ConflictException,
  CreateDataCellsFilterRequest,
  CreateLakeFormationIdentityCenterConfigurationRequest,
  CreateLakeFormationIdentityCenterConfigurationResponseContent,
  CreateLakeFormationOptInRequest,
  CreateLFTagExpressionRequest,
  CreateLFTagRequest,
  CreateRLSPolicyRequest,
  DeleteDataCellsFilterRequest,
  DeleteLakeFormationIdentityCenterConfigurationRequest,
  DeleteLakeFormationOptInRequest,
  DeleteLFTagExpressionRequest,
  DeleteLFTagRequest,
  DeleteObjectsOnCancelRequest,
  DeleteRLSPolicyRequest,
  DeregisterResourceRequest,
  DescribeLakeFormationIdentityCenterConfigurationRequest,
  DescribeLakeFormationIdentityCenterConfigurationResponseContent,
  DescribeResourceRequest,
  DescribeResourceResponseContent,
  DescribeTransactionRequest,
  DescribeTransactionResponseContent,
  DetachRLSPolicyRequest,
  EntityNotFoundException,
  ExpiredException,
  ExtendTransactionRequest,
  FederationSourceException,
  FederationSourceRetryableException,
  GetDataCellsFilterRequest,
  GetDataCellsFilterResponseContent,
  GetDataLakePrincipalRequest,
  GetDataLakePrincipalResponseContent,
  GetDataLakeSettingsRequest,
  GetDataLakeSettingsResponseContent,
  GetEffectivePermissionsForPathRequest,
  GetEffectivePermissionsForPathResponseContent,
  GetGlueFunctionSessionContextRequest,
  GetGlueFunctionSessionContextResponseContent,
  GetLFTagExpressionRequest,
  GetLFTagExpressionResponseContent,
  GetLFTagRequest,
  GetLFTagResponseContent,
  GetQueryStateRequest,
  GetQueryStateResponseContent,
  GetQueryStatisticsRequest,
  GetQueryStatisticsResponseContent,
  GetResourceLFTagsRequest,
  GetResourceLFTagsResponseContent,
  GetRLSPolicyRequest,
  GetRLSPolicyResponseContent,
  GetTableObjectsRequest,
  GetTableObjectsResponseContent,
  GetTemporaryDataLocationCredentialsRequest,
  GetTemporaryDataLocationCredentialsResponseContent,
  GetTemporaryGlueFunctionCredentialsRequest,
  GetTemporaryGlueFunctionCredentialsResponseContent,
  GetTemporaryGluePartitionCredentialsRequest,
  GetTemporaryGluePartitionCredentialsResponseContent,
  GetTemporaryGlueTableCredentialsRequest,
  GetTemporaryGlueTableCredentialsResponseContent,
  GetWorkUnitResultsRequest,
  GetWorkUnitsRequest,
  GetWorkUnitsResponseContent,
  GlueEncryptionException,
  GrantPermissionsRequest,
  InternalServiceException,
  InvalidInputException,
  ListDataCellsFilterRequest,
  ListDataCellsFilterResponseContent,
  ListLakeFormationOptInsRequest,
  ListLakeFormationOptInsResponseContent,
  ListLFTagExpressionsRequest,
  ListLFTagExpressionsResponseContent,
  ListLFTagsRequest,
  ListLFTagsResponseContent,
  ListPermissionsRequest,
  ListPermissionsResponseContent,
  ListResourcesRequest,
  ListResourcesResponseContent,
  ListRLSPoliciesRequest,
  ListRLSPoliciesResponseContent,
  ListRLSPolicyAttachmentsRequest,
  ListRLSPolicyAttachmentsResponseContent,
  ListTableStorageOptimizersRequest,
  ListTableStorageOptimizersResponseContent,
  ListTransactionsRequest,
  ListTransactionsResponseContent,
  OperationTimeoutException,
  PermissionTypeMismatchException,
  PutDataLakeSettingsRequest,
  RegisterResourceRequest,
  RemoveLFTagsFromResourceRequest,
  RemoveLFTagsFromResourceResponseContent,
  ResourceNotReadyException,
  ResourceNumberLimitExceededException,
  RevokePermissionsRequest,
  SearchDatabasesByLFTagsRequest,
  SearchDatabasesByLFTagsResponseContent,
  SearchTablesByLFTagsRequest,
  SearchTablesByLFTagsResponseContent,
  StartQueryPlanningRequest,
  StartQueryPlanningResponseContent,
  StartTransactionRequest,
  StartTransactionResponseContent,
  StatisticsNotReadyYetException,
  ThrottledException,
  TransactionCanceledException,
  TransactionCommitInProgressException,
  TransactionCommittedException,
  UpdateDataCellsFilterRequest,
  UpdateLakeFormationIdentityCenterConfigurationRequest,
  UpdateLFTagExpressionRequest,
  UpdateLFTagRequest,
  UpdateResourceRequest,
  UpdateRLSPolicyRequest,
  UpdateTableObjectsRequest,
  UpdateTableStorageOptimizerRequest,
  UpdateTableStorageOptimizerResponseContent,
  WorkUnitsNotReadyYetException,
} from "./schemas.js";

export const lakeFormationService: AwsServiceDefinition = {
  service: "com.amazonaws.lakeformation#AWSLakeFormation",
  version: "2017-03-31",
  protocol: "restJson1",
  signingName: "lakeformation",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lakeformation.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lakeformation.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lakeformation.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lakeformation.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lakeformation.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lakeformation.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lakeformation-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lakeformation-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lakeformation-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lakeformation-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lakeformation-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lakeformation-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lakeformation.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lakeformation.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lakeformation.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lakeformation.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lakeformation.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lakeformation.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lakeformation-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lakeformation-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lakeformation-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lakeformation-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lakeformation-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lakeformation-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const lakeFormationErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const lakeFormationErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const lakeFormationErrorEntityNotFoundException = {
  name: "EntityNotFoundException",
  retryable: null,
  schema: EntityNotFoundException,
};

const lakeFormationErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const lakeFormationErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const lakeFormationErrorOperationTimeoutException = {
  name: "OperationTimeoutException",
  retryable: null,
  schema: OperationTimeoutException,
};

const lakeFormationErrorFederationSourceException = {
  name: "FederationSourceException",
  retryable: null,
  schema: FederationSourceException,
};

const lakeFormationErrorFederationSourceRetryableException = {
  name: "FederationSourceRetryableException",
  retryable: null,
  schema: FederationSourceRetryableException,
};

const lakeFormationErrorGlueEncryptionException = {
  name: "GlueEncryptionException",
  retryable: null,
  schema: GlueEncryptionException,
};

const lakeFormationErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: AlreadyExistsException,
};

const lakeFormationErrorResourceNumberLimitExceededException = {
  name: "ResourceNumberLimitExceededException",
  retryable: null,
  schema: ResourceNumberLimitExceededException,
};

const lakeFormationErrorTransactionCommitInProgressException = {
  name: "TransactionCommitInProgressException",
  retryable: null,
  schema: TransactionCommitInProgressException,
};

const lakeFormationErrorTransactionCommittedException = {
  name: "TransactionCommittedException",
  retryable: null,
  schema: TransactionCommittedException,
};

const lakeFormationErrorTransactionCanceledException = {
  name: "TransactionCanceledException",
  retryable: null,
  schema: TransactionCanceledException,
};

const lakeFormationErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: ResourceNotReadyException,
};

const lakeFormationErrorExpiredException = {
  name: "ExpiredException",
  retryable: null,
  schema: ExpiredException,
};

const lakeFormationErrorStatisticsNotReadyYetException = {
  name: "StatisticsNotReadyYetException",
  retryable: null,
  schema: StatisticsNotReadyYetException,
};

const lakeFormationErrorThrottledException = {
  name: "ThrottledException",
  retryable: {
    throttling: true,
  },
  schema: ThrottledException,
};

const lakeFormationErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const lakeFormationErrorPermissionTypeMismatchException = {
  name: "PermissionTypeMismatchException",
  retryable: null,
  schema: PermissionTypeMismatchException,
};

const lakeFormationErrorWorkUnitsNotReadyYetException = {
  name: "WorkUnitsNotReadyYetException",
  retryable: null,
  schema: WorkUnitsNotReadyYetException,
};

const addLFTagsToResourceOperation = () =>
  ({
    name: "AddLFTagsToResource",
    method: "POST",
    path: "/AddLFTagsToResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AddLFTagsToResourceRequest.mapFields(
        pick(["LFTags", "Resource", "CatalogId"]),
      ),
    },
    input: AddLFTagsToResourceRequest,
    output: AddLFTagsToResourceResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const analyzeAccessOperation = () =>
  ({
    name: "AnalyzeAccess",
    method: "POST",
    path: "/AnalyzeAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AnalyzeAccessRequest.mapFields(
        pick(["ContextAttributes", "Groups", "Resource", "Principal"]),
      ),
    },
    input: AnalyzeAccessRequest,
    output: AnalyzeAccessResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorFederationSourceException,
      lakeFormationErrorFederationSourceRetryableException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const assumeDecoratedRoleWithSAMLOperation = () =>
  ({
    name: "AssumeDecoratedRoleWithSAML",
    method: "POST",
    path: "/AssumeDecoratedRoleWithSAML",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssumeDecoratedRoleWithSAMLRequest.mapFields(
        pick(["SAMLAssertion", "PrincipalArn", "DurationSeconds", "RoleArn"]),
      ),
    },
    input: AssumeDecoratedRoleWithSAMLRequest,
    output: AssumeDecoratedRoleWithSAMLResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const attachRLSPolicyOperation = () =>
  ({
    name: "AttachRLSPolicy",
    method: "POST",
    path: "/AttachRLSPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AttachRLSPolicyRequest.mapFields(
        pick(["Condition", "Resource", "SetDefault", "Principal", "Name"]),
      ),
    },
    input: AttachRLSPolicyRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorAlreadyExistsException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const batchGrantPermissionsOperation = () =>
  ({
    name: "BatchGrantPermissions",
    method: "POST",
    path: "/BatchGrantPermissions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGrantPermissionsRequest.mapFields(
        pick(["Entries", "CatalogId"]),
      ),
    },
    input: BatchGrantPermissionsRequest,
    output: BatchGrantPermissionsResponseContent,
    errors: [
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const batchRevokePermissionsOperation = () =>
  ({
    name: "BatchRevokePermissions",
    method: "POST",
    path: "/BatchRevokePermissions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchRevokePermissionsRequest.mapFields(
        pick(["Entries", "CatalogId"]),
      ),
    },
    input: BatchRevokePermissionsRequest,
    output: BatchRevokePermissionsResponseContent,
    errors: [
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const cancelTransactionOperation = () =>
  ({
    name: "CancelTransaction",
    method: "POST",
    path: "/CancelTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CancelTransactionRequest.mapFields(pick(["TransactionId"])),
    },
    input: CancelTransactionRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorTransactionCommitInProgressException,
      lakeFormationErrorTransactionCommittedException,
    ],
  }) as const;

const commitTransactionOperation = () =>
  ({
    name: "CommitTransaction",
    method: "POST",
    path: "/CommitTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CommitTransactionRequest.mapFields(pick(["TransactionId"])),
    },
    input: CommitTransactionRequest,
    output: CommitTransactionResponseContent,
    errors: [
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorTransactionCanceledException,
    ],
  }) as const;

const createDataCellsFilterOperation = () =>
  ({
    name: "CreateDataCellsFilter",
    method: "POST",
    path: "/CreateDataCellsFilter",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDataCellsFilterRequest.mapFields(pick(["TableData"])),
    },
    input: CreateDataCellsFilterRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorAlreadyExistsException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createLFTagOperation = () =>
  ({
    name: "CreateLFTag",
    method: "POST",
    path: "/CreateLFTag",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLFTagRequest.mapFields(
        pick(["TagKey", "CatalogId", "TagValues"]),
      ),
    },
    input: CreateLFTagRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createLFTagExpressionOperation = () =>
  ({
    name: "CreateLFTagExpression",
    method: "POST",
    path: "/CreateLFTagExpression",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLFTagExpressionRequest.mapFields(
        pick(["Description", "Expression", "CatalogId", "Name"]),
      ),
    },
    input: CreateLFTagExpressionRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createLakeFormationIdentityCenterConfigurationOperation = () =>
  ({
    name: "CreateLakeFormationIdentityCenterConfiguration",
    method: "POST",
    path: "/CreateLakeFormationIdentityCenterConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLakeFormationIdentityCenterConfigurationRequest.mapFields(
        pick([
          "InstanceArn",
          "ServiceIntegrations",
          "CatalogId",
          "ShareRecipients",
          "ExternalFiltering",
        ]),
      ),
    },
    input: CreateLakeFormationIdentityCenterConfigurationRequest,
    output: CreateLakeFormationIdentityCenterConfigurationResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorAlreadyExistsException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const createLakeFormationOptInOperation = () =>
  ({
    name: "CreateLakeFormationOptIn",
    method: "POST",
    path: "/CreateLakeFormationOptIn",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLakeFormationOptInRequest.mapFields(
        pick(["Condition", "Resource", "Principal"]),
      ),
    },
    input: CreateLakeFormationOptInRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const createRLSPolicyOperation = () =>
  ({
    name: "CreateRLSPolicy",
    method: "POST",
    path: "/CreateRLSPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateRLSPolicyRequest.mapFields(
        pick(["FilterExpression", "AttachmentColumns", "Name"]),
      ),
    },
    input: CreateRLSPolicyRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorAlreadyExistsException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const deleteDataCellsFilterOperation = () =>
  ({
    name: "DeleteDataCellsFilter",
    method: "POST",
    path: "/DeleteDataCellsFilter",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteDataCellsFilterRequest.mapFields(
        pick(["TableName", "DatabaseName", "TableCatalogId", "Name"]),
      ),
    },
    input: DeleteDataCellsFilterRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const deleteLFTagOperation = () =>
  ({
    name: "DeleteLFTag",
    method: "POST",
    path: "/DeleteLFTag",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteLFTagRequest.mapFields(pick(["TagKey", "CatalogId"])),
    },
    input: DeleteLFTagRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const deleteLFTagExpressionOperation = () =>
  ({
    name: "DeleteLFTagExpression",
    method: "POST",
    path: "/DeleteLFTagExpression",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteLFTagExpressionRequest.mapFields(
        pick(["CatalogId", "Name"]),
      ),
    },
    input: DeleteLFTagExpressionRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const deleteLakeFormationIdentityCenterConfigurationOperation = () =>
  ({
    name: "DeleteLakeFormationIdentityCenterConfiguration",
    method: "POST",
    path: "/DeleteLakeFormationIdentityCenterConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteLakeFormationIdentityCenterConfigurationRequest.mapFields(
        pick(["CatalogId"]),
      ),
    },
    input: DeleteLakeFormationIdentityCenterConfigurationRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const deleteLakeFormationOptInOperation = () =>
  ({
    name: "DeleteLakeFormationOptIn",
    method: "POST",
    path: "/DeleteLakeFormationOptIn",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteLakeFormationOptInRequest.mapFields(
        pick(["Condition", "Resource", "Principal"]),
      ),
    },
    input: DeleteLakeFormationOptInRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const deleteObjectsOnCancelOperation = () =>
  ({
    name: "DeleteObjectsOnCancel",
    method: "POST",
    path: "/DeleteObjectsOnCancel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteObjectsOnCancelRequest.mapFields(
        pick([
          "TableName",
          "DatabaseName",
          "Objects",
          "CatalogId",
          "TransactionId",
        ]),
      ),
    },
    input: DeleteObjectsOnCancelRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNotReadyException,
      lakeFormationErrorTransactionCanceledException,
      lakeFormationErrorTransactionCommittedException,
    ],
  }) as const;

const deleteRLSPolicyOperation = () =>
  ({
    name: "DeleteRLSPolicy",
    method: "POST",
    path: "/DeleteRLSPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteRLSPolicyRequest.mapFields(pick(["Name"])),
    },
    input: DeleteRLSPolicyRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const deregisterResourceOperation = () =>
  ({
    name: "DeregisterResource",
    method: "POST",
    path: "/DeregisterResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeregisterResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: DeregisterResourceRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const describeLakeFormationIdentityCenterConfigurationOperation = () =>
  ({
    name: "DescribeLakeFormationIdentityCenterConfiguration",
    method: "POST",
    path: "/DescribeLakeFormationIdentityCenterConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        DescribeLakeFormationIdentityCenterConfigurationRequest.mapFields(
          pick(["CatalogId"]),
        ),
    },
    input: DescribeLakeFormationIdentityCenterConfigurationRequest,
    output: DescribeLakeFormationIdentityCenterConfigurationResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const describeResourceOperation = () =>
  ({
    name: "DescribeResource",
    method: "POST",
    path: "/DescribeResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: DescribeResourceRequest,
    output: DescribeResourceResponseContent,
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const describeTransactionOperation = () =>
  ({
    name: "DescribeTransaction",
    method: "POST",
    path: "/DescribeTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeTransactionRequest.mapFields(pick(["TransactionId"])),
    },
    input: DescribeTransactionRequest,
    output: DescribeTransactionResponseContent,
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const detachRLSPolicyOperation = () =>
  ({
    name: "DetachRLSPolicy",
    method: "POST",
    path: "/DetachRLSPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DetachRLSPolicyRequest.mapFields(
        pick(["Condition", "Resource", "RemoveDefault", "Principal", "Name"]),
      ),
    },
    input: DetachRLSPolicyRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const extendTransactionOperation = () =>
  ({
    name: "ExtendTransaction",
    method: "POST",
    path: "/ExtendTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ExtendTransactionRequest.mapFields(pick(["TransactionId"])),
    },
    input: ExtendTransactionRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorTransactionCanceledException,
      lakeFormationErrorTransactionCommitInProgressException,
      lakeFormationErrorTransactionCommittedException,
    ],
  }) as const;

const getDataCellsFilterOperation = () =>
  ({
    name: "GetDataCellsFilter",
    method: "POST",
    path: "/GetDataCellsFilter",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetDataCellsFilterRequest.mapFields(
        pick(["TableName", "DatabaseName", "TableCatalogId", "Name"]),
      ),
    },
    input: GetDataCellsFilterRequest,
    output: GetDataCellsFilterResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getDataLakePrincipalOperation = () =>
  ({
    name: "GetDataLakePrincipal",
    method: "POST",
    path: "/GetDataLakePrincipal",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetDataLakePrincipalRequest,
    output: GetDataLakePrincipalResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getDataLakeSettingsOperation = () =>
  ({
    name: "GetDataLakeSettings",
    method: "POST",
    path: "/GetDataLakeSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetDataLakeSettingsRequest.mapFields(pick(["CatalogId"])),
    },
    input: GetDataLakeSettingsRequest,
    output: GetDataLakeSettingsResponseContent,
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

const getEffectivePermissionsForPathOperation = () =>
  ({
    name: "GetEffectivePermissionsForPath",
    method: "POST",
    path: "/GetEffectivePermissionsForPath",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetEffectivePermissionsForPathRequest.mapFields(
        pick(["ResourceArn", "NextToken", "MaxResults", "CatalogId"]),
      ),
    },
    input: GetEffectivePermissionsForPathRequest,
    output: GetEffectivePermissionsForPathResponseContent,
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getGlueFunctionSessionContextOperation = () =>
  ({
    name: "GetGlueFunctionSessionContext",
    method: "POST",
    path: "/GetGlueFunctionSessionContext",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetGlueFunctionSessionContextRequest.mapFields(
        pick(["UserDefinedFunctionArns", "DurationSeconds"]),
      ),
    },
    input: GetGlueFunctionSessionContextRequest,
    output: GetGlueFunctionSessionContextResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getLFTagOperation = () =>
  ({
    name: "GetLFTag",
    method: "POST",
    path: "/GetLFTag",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLFTagRequest.mapFields(pick(["TagKey", "CatalogId"])),
    },
    input: GetLFTagRequest,
    output: GetLFTagResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getLFTagExpressionOperation = () =>
  ({
    name: "GetLFTagExpression",
    method: "POST",
    path: "/GetLFTagExpression",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLFTagExpressionRequest.mapFields(pick(["CatalogId", "Name"])),
    },
    input: GetLFTagExpressionRequest,
    output: GetLFTagExpressionResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getQueryStateOperation = () =>
  ({
    hostPrefix: "query-",
    name: "GetQueryState",
    method: "POST",
    path: "/GetQueryState",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetQueryStateRequest.mapFields(pick(["QueryId"])),
    },
    input: GetQueryStateRequest,
    output: GetQueryStateResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

const getQueryStatisticsOperation = () =>
  ({
    hostPrefix: "query-",
    name: "GetQueryStatistics",
    method: "POST",
    path: "/GetQueryStatistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetQueryStatisticsRequest.mapFields(pick(["QueryId"])),
    },
    input: GetQueryStatisticsRequest,
    output: GetQueryStatisticsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorExpiredException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorStatisticsNotReadyYetException,
      lakeFormationErrorThrottledException,
    ],
  }) as const;

const getRLSPolicyOperation = () =>
  ({
    name: "GetRLSPolicy",
    method: "POST",
    path: "/GetRLSPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetRLSPolicyRequest.mapFields(pick(["Name"])),
    },
    input: GetRLSPolicyRequest,
    output: GetRLSPolicyResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getResourceLFTagsOperation = () =>
  ({
    name: "GetResourceLFTags",
    method: "POST",
    path: "/GetResourceLFTags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetResourceLFTagsRequest.mapFields(
        pick(["ShowAssignedLFTags", "Resource", "CatalogId"]),
      ),
    },
    input: GetResourceLFTagsRequest,
    output: GetResourceLFTagsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getTableObjectsOperation = () =>
  ({
    name: "GetTableObjects",
    method: "POST",
    path: "/GetTableObjects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTableObjectsRequest.mapFields(
        pick([
          "TableName",
          "QueryAsOfTime",
          "PartitionPredicate",
          "NextToken",
          "MaxResults",
          "DatabaseName",
          "CatalogId",
          "TransactionId",
        ]),
      ),
    },
    input: GetTableObjectsRequest,
    output: GetTableObjectsResponseContent,
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNotReadyException,
      lakeFormationErrorTransactionCanceledException,
      lakeFormationErrorTransactionCommittedException,
    ],
  }) as const;

const getTemporaryDataLocationCredentialsOperation = () =>
  ({
    name: "GetTemporaryDataLocationCredentials",
    method: "POST",
    path: "/GetTemporaryDataLocationCredentials",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTemporaryDataLocationCredentialsRequest.mapFields(
        pick([
          "DurationSeconds",
          "DataLocations",
          "CredentialsScope",
          "AuditContext",
        ]),
      ),
    },
    input: GetTemporaryDataLocationCredentialsRequest,
    output: GetTemporaryDataLocationCredentialsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConflictException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getTemporaryGlueFunctionCredentialsOperation = () =>
  ({
    name: "GetTemporaryGlueFunctionCredentials",
    method: "POST",
    path: "/GetTemporaryGlueFunctionCredentials",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTemporaryGlueFunctionCredentialsRequest.mapFields(
        pick(["UserDefinedFunctionArn", "AuditContext"]),
      ),
    },
    input: GetTemporaryGlueFunctionCredentialsRequest,
    output: GetTemporaryGlueFunctionCredentialsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const getTemporaryGluePartitionCredentialsOperation = () =>
  ({
    name: "GetTemporaryGluePartitionCredentials",
    method: "POST",
    path: "/GetTemporaryGluePartitionCredentials",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTemporaryGluePartitionCredentialsRequest.mapFields(
        pick([
          "Partition",
          "TableArn",
          "Permissions",
          "DurationSeconds",
          "AuditContext",
          "SupportedPermissionTypes",
        ]),
      ),
    },
    input: GetTemporaryGluePartitionCredentialsRequest,
    output: GetTemporaryGluePartitionCredentialsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorPermissionTypeMismatchException,
    ],
  }) as const;

const getTemporaryGlueTableCredentialsOperation = () =>
  ({
    name: "GetTemporaryGlueTableCredentials",
    method: "POST",
    path: "/GetTemporaryGlueTableCredentials",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTemporaryGlueTableCredentialsRequest.mapFields(
        pick([
          "S3Path",
          "TableArn",
          "QuerySessionContext",
          "Permissions",
          "DurationSeconds",
          "AuditContext",
          "SupportedPermissionTypes",
        ]),
      ),
    },
    input: GetTemporaryGlueTableCredentialsRequest,
    output: GetTemporaryGlueTableCredentialsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorPermissionTypeMismatchException,
    ],
  }) as const;

const getWorkUnitResultsOperation = () =>
  ({
    hostPrefix: "data-",
    name: "GetWorkUnitResults",
    method: "POST",
    path: "/GetWorkUnitResults",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetWorkUnitResultsRequest.mapFields(
        pick(["WorkUnitToken", "QueryId", "WorkUnitId"]),
      ),
    },
    input: GetWorkUnitResultsRequest,
    output: StreamUint8Array({
      contentType: "application/octet-stream",
    }),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorExpiredException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorThrottledException,
    ],
  }) as const;

const getWorkUnitsOperation = () =>
  ({
    hostPrefix: "query-",
    name: "GetWorkUnits",
    method: "POST",
    path: "/GetWorkUnits",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetWorkUnitsRequest.mapFields(
        pick(["NextToken", "PageSize", "QueryId"]),
      ),
    },
    input: GetWorkUnitsRequest,
    output: GetWorkUnitsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorExpiredException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorWorkUnitsNotReadyYetException,
    ],
  }) as const;

const grantPermissionsOperation = () =>
  ({
    name: "GrantPermissions",
    method: "POST",
    path: "/GrantPermissions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GrantPermissionsRequest.mapFields(
        pick([
          "Condition",
          "Resource",
          "Permissions",
          "CatalogId",
          "Principal",
          "PermissionsWithGrantOption",
        ]),
      ),
    },
    input: GrantPermissionsRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

const listDataCellsFilterOperation = () =>
  ({
    name: "ListDataCellsFilter",
    method: "POST",
    path: "/ListDataCellsFilter",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDataCellsFilterRequest.mapFields(
        pick(["Table", "NextToken", "MaxResults"]),
      ),
    },
    input: ListDataCellsFilterRequest,
    output: ListDataCellsFilterResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listLFTagExpressionsOperation = () =>
  ({
    name: "ListLFTagExpressions",
    method: "POST",
    path: "/ListLFTagExpressions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLFTagExpressionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "CatalogId"]),
      ),
    },
    input: ListLFTagExpressionsRequest,
    output: ListLFTagExpressionsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listLFTagsOperation = () =>
  ({
    name: "ListLFTags",
    method: "POST",
    path: "/ListLFTags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLFTagsRequest.mapFields(
        pick(["ResourceShareType", "NextToken", "MaxResults", "CatalogId"]),
      ),
    },
    input: ListLFTagsRequest,
    output: ListLFTagsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listLakeFormationOptInsOperation = () =>
  ({
    name: "ListLakeFormationOptIns",
    method: "POST",
    path: "/ListLakeFormationOptIns",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLakeFormationOptInsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Resource", "Principal"]),
      ),
    },
    input: ListLakeFormationOptInsRequest,
    output: ListLakeFormationOptInsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listPermissionsOperation = () =>
  ({
    name: "ListPermissions",
    method: "POST",
    path: "/ListPermissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPermissionsRequest.mapFields(
        pick([
          "NextToken",
          "MaxResults",
          "IncludeRelated",
          "Resource",
          "ResourceType",
          "CatalogId",
          "Principal",
        ]),
      ),
    },
    input: ListPermissionsRequest,
    output: ListPermissionsResponseContent,
    errors: [
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listRLSPoliciesOperation = () =>
  ({
    name: "ListRLSPolicies",
    method: "POST",
    path: "/ListRLSPolicies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRLSPoliciesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListRLSPoliciesRequest,
    output: ListRLSPoliciesResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listRLSPolicyAttachmentsOperation = () =>
  ({
    name: "ListRLSPolicyAttachments",
    method: "POST",
    path: "/ListRLSPolicyAttachments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRLSPolicyAttachmentsRequest.mapFields(
        pick([
          "NextToken",
          "PolicyName",
          "MaxResults",
          "Resource",
          "Principal",
        ]),
      ),
    },
    input: ListRLSPolicyAttachmentsRequest,
    output: ListRLSPolicyAttachmentsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listResourcesOperation = () =>
  ({
    name: "ListResources",
    method: "POST",
    path: "/ListResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListResourcesRequest.mapFields(
        pick(["NextToken", "MaxResults", "FilterConditionList"]),
      ),
    },
    input: ListResourcesRequest,
    output: ListResourcesResponseContent,
    errors: [
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const listTableStorageOptimizersOperation = () =>
  ({
    name: "ListTableStorageOptimizers",
    method: "POST",
    path: "/ListTableStorageOptimizers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTableStorageOptimizersRequest.mapFields(
        pick([
          "TableName",
          "StorageOptimizerType",
          "NextToken",
          "MaxResults",
          "DatabaseName",
          "CatalogId",
        ]),
      ),
    },
    input: ListTableStorageOptimizersRequest,
    output: ListTableStorageOptimizersResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

const listTransactionsOperation = () =>
  ({
    name: "ListTransactions",
    method: "POST",
    path: "/ListTransactions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTransactionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StatusFilter", "CatalogId"]),
      ),
    },
    input: ListTransactionsRequest,
    output: ListTransactionsResponseContent,
    errors: [
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const putDataLakeSettingsOperation = () =>
  ({
    name: "PutDataLakeSettings",
    method: "POST",
    path: "/PutDataLakeSettings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutDataLakeSettingsRequest.mapFields(
        pick(["DataLakeSettings", "CatalogId"]),
      ),
    },
    input: PutDataLakeSettingsRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

const registerResourceOperation = () =>
  ({
    name: "RegisterResource",
    method: "POST",
    path: "/RegisterResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RegisterResourceRequest.mapFields(
        pick([
          "ResourceArn",
          "WithFederation",
          "UseServiceLinkedRole",
          "ExpectedResourceOwnerAccount",
          "HybridAccessEnabled",
          "RoleArn",
          "WithPrivilegedAccess",
        ]),
      ),
    },
    input: RegisterResourceRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorAlreadyExistsException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const removeLFTagsFromResourceOperation = () =>
  ({
    name: "RemoveLFTagsFromResource",
    method: "POST",
    path: "/RemoveLFTagsFromResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RemoveLFTagsFromResourceRequest.mapFields(
        pick(["LFTags", "Resource", "CatalogId"]),
      ),
    },
    input: RemoveLFTagsFromResourceRequest,
    output: RemoveLFTagsFromResourceResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const revokePermissionsOperation = () =>
  ({
    name: "RevokePermissions",
    method: "POST",
    path: "/RevokePermissions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RevokePermissionsRequest.mapFields(
        pick([
          "Condition",
          "Resource",
          "Permissions",
          "CatalogId",
          "Principal",
          "PermissionsWithGrantOption",
        ]),
      ),
    },
    input: RevokePermissionsRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

const searchDatabasesByLFTagsOperation = () =>
  ({
    name: "SearchDatabasesByLFTags",
    method: "POST",
    path: "/SearchDatabasesByLFTags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchDatabasesByLFTagsRequest.mapFields(
        pick(["NextToken", "Expression", "MaxResults", "CatalogId"]),
      ),
    },
    input: SearchDatabasesByLFTagsRequest,
    output: SearchDatabasesByLFTagsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const searchTablesByLFTagsOperation = () =>
  ({
    name: "SearchTablesByLFTags",
    method: "POST",
    path: "/SearchTablesByLFTags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchTablesByLFTagsRequest.mapFields(
        pick(["NextToken", "Expression", "MaxResults", "CatalogId"]),
      ),
    },
    input: SearchTablesByLFTagsRequest,
    output: SearchTablesByLFTagsResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorGlueEncryptionException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const startQueryPlanningOperation = () =>
  ({
    hostPrefix: "query-",
    name: "StartQueryPlanning",
    method: "POST",
    path: "/StartQueryPlanning",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartQueryPlanningRequest.mapFields(
        pick(["QueryPlanningContext", "QueryString"]),
      ),
    },
    input: StartQueryPlanningRequest,
    output: StartQueryPlanningResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorThrottledException,
    ],
  }) as const;

const startTransactionOperation = () =>
  ({
    name: "StartTransaction",
    method: "POST",
    path: "/StartTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartTransactionRequest.mapFields(pick(["TransactionType"])),
    },
    input: StartTransactionRequest,
    output: StartTransactionResponseContent,
    errors: [
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const updateDataCellsFilterOperation = () =>
  ({
    name: "UpdateDataCellsFilter",
    method: "POST",
    path: "/UpdateDataCellsFilter",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateDataCellsFilterRequest.mapFields(pick(["TableData"])),
    },
    input: UpdateDataCellsFilterRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const updateLFTagOperation = () =>
  ({
    name: "UpdateLFTag",
    method: "POST",
    path: "/UpdateLFTag",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLFTagRequest.mapFields(
        pick(["TagValuesToAdd", "TagValuesToDelete", "TagKey", "CatalogId"]),
      ),
    },
    input: UpdateLFTagRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const updateLFTagExpressionOperation = () =>
  ({
    name: "UpdateLFTagExpression",
    method: "POST",
    path: "/UpdateLFTagExpression",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLFTagExpressionRequest.mapFields(
        pick(["Description", "Expression", "CatalogId", "Name"]),
      ),
    },
    input: UpdateLFTagExpressionRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const updateLakeFormationIdentityCenterConfigurationOperation = () =>
  ({
    name: "UpdateLakeFormationIdentityCenterConfiguration",
    method: "POST",
    path: "/UpdateLakeFormationIdentityCenterConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLakeFormationIdentityCenterConfigurationRequest.mapFields(
        pick([
          "ApplicationStatus",
          "ServiceIntegrations",
          "CatalogId",
          "ShareRecipients",
          "ExternalFiltering",
        ]),
      ),
    },
    input: UpdateLakeFormationIdentityCenterConfigurationRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const updateRLSPolicyOperation = () =>
  ({
    name: "UpdateRLSPolicy",
    method: "POST",
    path: "/UpdateRLSPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateRLSPolicyRequest.mapFields(
        pick(["FilterExpression", "Name"]),
      ),
    },
    input: UpdateRLSPolicyRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNumberLimitExceededException,
    ],
  }) as const;

const updateResourceOperation = () =>
  ({
    name: "UpdateResource",
    method: "POST",
    path: "/UpdateResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateResourceRequest.mapFields(
        pick([
          "ResourceArn",
          "WithFederation",
          "ExpectedResourceOwnerAccount",
          "HybridAccessEnabled",
          "RoleArn",
        ]),
      ),
    },
    input: UpdateResourceRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
    ],
  }) as const;

const updateTableObjectsOperation = () =>
  ({
    name: "UpdateTableObjects",
    method: "POST",
    path: "/UpdateTableObjects",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateTableObjectsRequest.mapFields(
        pick([
          "TableName",
          "WriteOperations",
          "DatabaseName",
          "CatalogId",
          "TransactionId",
        ]),
      ),
    },
    input: UpdateTableObjectsRequest,
    output: Empty(200),
    errors: [
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
      lakeFormationErrorOperationTimeoutException,
      lakeFormationErrorResourceNotReadyException,
      lakeFormationErrorTransactionCanceledException,
      lakeFormationErrorTransactionCommitInProgressException,
      lakeFormationErrorTransactionCommittedException,
    ],
  }) as const;

const updateTableStorageOptimizerOperation = () =>
  ({
    name: "UpdateTableStorageOptimizer",
    method: "POST",
    path: "/UpdateTableStorageOptimizer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateTableStorageOptimizerRequest.mapFields(
        pick([
          "TableName",
          "StorageOptimizerConfig",
          "DatabaseName",
          "CatalogId",
        ]),
      ),
    },
    input: UpdateTableStorageOptimizerRequest,
    output: UpdateTableStorageOptimizerResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

/** Attaches one or more LF-tags to an existing resource. */
export const makeAddLFTagsToResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(addLFTagsToResourceOperation()),
  );

/** Returns the effective access of a principal on a resource, and the Lake Formation permissions and row-level security policies that contributed to it. */
export const makeAnalyzeAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(analyzeAccessOperation()),
  );

/** Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. */
export const makeAssumeDecoratedRoleWithSAML = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      assumeDecoratedRoleWithSAMLOperation(),
    ),
  );

/** Attaches a row-level security policy to a resource for a principal. When the principal queries the resource, Lake Formation applies the policy's filter expression so that only the permitted rows are returned. Success means AWS accepted the request. */
export const makeAttachRLSPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(attachRLSPolicyOperation()),
  );

/** Batch operation to grant permissions to the principal. */
export const makeBatchGrantPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(batchGrantPermissionsOperation()),
  );

/** Batch operation to revoke permissions from the principal. */
export const makeBatchRevokePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(batchRevokePermissionsOperation()),
  );

/** Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed. Success means AWS accepted the request. */
export const makeCancelTransaction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(cancelTransactionOperation()),
  );

/** Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction. */
export const makeCommitTransaction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(commitTransactionOperation()),
  );

/** Creates a data cell filter to allow one to grant access to certain columns on certain rows. Success means AWS accepted the request. */
export const makeCreateDataCellsFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createDataCellsFilterOperation()),
  );

/** Creates an LF-tag with the specified name and values. Success means AWS accepted the request. */
export const makeCreateLFTag = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createLFTagOperation()),
  );

/** Creates a new LF-Tag expression with the provided name, description, catalog ID, and expression body. This call fails if a LF-Tag expression with the same name already exists in the caller’s account or if the underlying LF-Tags don't exist. To call this API operation, caller needs the following Lake Formation permissions: Success means AWS accepted the request. */
export const makeCreateLFTagExpression = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createLFTagExpressionOperation()),
  );

/** Creates an IAM Identity Center connection with Lake Formation to allow IAM Identity Center users and groups to access Data Catalog resources. */
export const makeCreateLakeFormationIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      createLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Enforce Lake Formation permissions for the given databases, tables, and principals. Success means AWS accepted the request. */
export const makeCreateLakeFormationOptIn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      createLakeFormationOptInOperation(),
    ),
  );

/** Creates a row-level security (RLS) policy. A row-level security policy defines a filter expression that Lake Formation evaluates to determine which rows of a table a principal is allowed to see. The policy is created independently of any resource, and is later associated with a resource and principal using AttachRLSPolicy. Success means AWS accepted the request. */
export const makeCreateRLSPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createRLSPolicyOperation()),
  );

/** Deletes a data cell filter. Success means AWS accepted the request. */
export const makeDeleteDataCellsFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteDataCellsFilterOperation()),
  );

/** Deletes an LF-tag by its key name. The operation fails if the specified tag key doesn't exist. When you delete an LF-Tag: Success means AWS accepted the request. */
export const makeDeleteLFTag = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteLFTagOperation()),
  );

/** Deletes the LF-Tag expression. The caller must be a data lake admin or have DROP permissions on the LF-Tag expression. Deleting a LF-Tag expression will also delete all LFTagPolicy permissions referencing the LF-Tag expression. Success means AWS accepted the request. */
export const makeDeleteLFTagExpression = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteLFTagExpressionOperation()),
  );

/** Deletes an IAM Identity Center connection with Lake Formation. Success means AWS accepted the request. */
export const makeDeleteLakeFormationIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      deleteLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Remove the Lake Formation permissions enforcement of the given databases, tables, and principals. Success means AWS accepted the request. */
export const makeDeleteLakeFormationOptIn = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      deleteLakeFormationOptInOperation(),
    ),
  );

/** For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. Success means AWS accepted the request. */
export const makeDeleteObjectsOnCancel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteObjectsOnCancelOperation()),
  );

/** Deletes a row-level security policy. Any active attachments of the policy are automatically removed as part of the deletion, so you do not need to detach the policy first. Success means AWS accepted the request. */
export const makeDeleteRLSPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteRLSPolicyOperation()),
  );

/** Deregisters the resource as managed by the Data Catalog. Success means AWS accepted the request. */
export const makeDeregisterResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deregisterResourceOperation()),
  );

/** Retrieves the instance ARN and application ARN for the connection. */
export const makeDescribeLakeFormationIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      describeLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Retrieves the current data access role for the given resource registered in Lake Formation. */
export const makeDescribeResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(describeResourceOperation()),
  );

/** Returns the details of a single transaction. */
export const makeDescribeTransaction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(describeTransactionOperation()),
  );

/** Detaches a row-level security policy from a resource for a principal. After the policy is detached, its filter expression is no longer applied to the principal's queries on that resource. Success means AWS accepted the request. */
export const makeDetachRLSPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(detachRLSPolicyOperation()),
  );

/** Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted. Success means AWS accepted the request. */
export const makeExtendTransaction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(extendTransactionOperation()),
  );

/** Returns a data cells filter. */
export const makeGetDataCellsFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getDataCellsFilterOperation()),
  );

/** Returns the identity of the invoking principal. */
export const makeGetDataLakePrincipal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getDataLakePrincipalOperation()),
  );

/** Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. */
export const makeGetDataLakeSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getDataLakeSettingsOperation()),
  );

/** Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. GetEffectivePermissionsForPath will not return databases and tables if the catalog is encrypted. This call returns one page. Use getEffectivePermissionsForPathPages to read subsequent pages. */
export const makeGetEffectivePermissionsForPath = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getEffectivePermissionsForPathOperation(),
    ),
  );

/** Returns a session context for one or more user-defined functions that an integrated analytics engine runs together in a job. You must have the EXECUTE permission on every function in the list. */
export const makeGetGlueFunctionSessionContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getGlueFunctionSessionContextOperation(),
    ),
  );

/** Returns an LF-tag definition. */
export const makeGetLFTag = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getLFTagOperation()),
  );

/** Returns the details about the LF-Tag expression. The caller must be a data lake admin or must have DESCRIBE permission on the LF-Tag expression resource. */
export const makeGetLFTagExpression = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getLFTagExpressionOperation()),
  );

/** Returns the state of a query previously submitted. Clients are expected to poll GetQueryState to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to StartQueryPlanning. */
export const makeGetQueryState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getQueryStateOperation()),
  );

/** Retrieves statistics on the planning and execution of a query. */
export const makeGetQueryStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getQueryStatisticsOperation()),
  );

/** Returns the definition of a row-level security policy, including its attachment columns and filter expression. */
export const makeGetRLSPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getRLSPolicyOperation()),
  );

/** Returns the LF-tags applied to a resource. */
export const makeGetResourceLFTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getResourceLFTagsOperation()),
  );

/** Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries. This call returns one page. Use getTableObjectsPages to read subsequent pages. */
export const makeGetTableObjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getTableObjectsOperation()),
  );

/** Allows a user or application in a secure environment to access data in a specific Amazon S3 location registered with Lake Formation by providing temporary scoped credentials that are limited to the requested data location and the caller's authorized access level. */
export const makeGetTemporaryDataLocationCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryDataLocationCredentialsOperation(),
    ),
  );

/** Returns temporary credentials that you can use to download the artifacts of a user-defined function whose GovernanceMode is LAKE_FORMATION. Lake Formation assumes the role that you registered for the function's ArtifactLocation. The credentials have read-only access to that location in Amazon S3. */
export const makeGetTemporaryGlueFunctionCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryGlueFunctionCredentialsOperation(),
    ),
  );

/** This API is identical to GetTemporaryTableCredentials except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix. */
export const makeGetTemporaryGluePartitionCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryGluePartitionCredentialsOperation(),
    ),
  );

/** Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix. */
export const makeGetTemporaryGlueTableCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryGlueTableCredentialsOperation(),
    ),
  );

/** Returns the work units resulting from the query. Work units can be executed in any order and in parallel. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetWorkUnitResults = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindStreamingOperation(lakeFormationService)(
        getWorkUnitResultsOperation(),
      ),
      map((response) => ({ ResultStream: response })),
    ),
  );

/** Retrieves the work units generated by the StartQueryPlanning operation. This call returns one page. Use getWorkUnitsPages to read subsequent pages. */
export const makeGetWorkUnits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getWorkUnitsOperation()),
  );

/** Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
export const makeGrantPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(grantPermissionsOperation()),
  );

/** Lists all the data cell filters on a table. This call returns one page. Use listDataCellsFilterPages to read subsequent pages. */
export const makeListDataCellsFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listDataCellsFilterOperation()),
  );

/** Returns the LF-Tag expressions in caller’s account filtered based on caller's permissions. Data Lake and read only admins implicitly can see all tag expressions in their account, else caller needs DESCRIBE permissions on tag expression. This call returns one page. Use listLFTagExpressionsPages to read subsequent pages. */
export const makeListLFTagExpressions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listLFTagExpressionsOperation()),
  );

/** Lists LF-tags that the requester has permission to view. This call returns one page. Use listLFTagsPages to read subsequent pages. */
export const makeListLFTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listLFTagsOperation()),
  );

/** Retrieve the current list of resources and principals that are opt in to enforce Lake Formation permissions. This call returns one page. Use listLakeFormationOptInsPages to read subsequent pages. */
export const makeListLakeFormationOptIns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listLakeFormationOptInsOperation()),
  );

/** Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER. This call returns one page. Use listPermissionsPages to read subsequent pages. */
export const makeListPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listPermissionsOperation()),
  );

/** Lists the row-level security policies in the Data Catalog. This call returns one page. Use listRLSPoliciesPages to read subsequent pages. */
export const makeListRLSPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listRLSPoliciesOperation()),
  );

/** Lists the row-level security policy attachments in the Data Catalog. You can filter the results by resource, principal, or policy name. This call returns one page. Use listRLSPolicyAttachmentsPages to read subsequent pages. */
export const makeListRLSPolicyAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      listRLSPolicyAttachmentsOperation(),
    ),
  );

/** Lists the resources registered to be managed by the Data Catalog. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listResourcesOperation()),
  );

/** Returns the configuration of all storage optimizers associated with a specified table. This call returns one page. Use listTableStorageOptimizersPages to read subsequent pages. */
export const makeListTableStorageOptimizers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      listTableStorageOptimizersOperation(),
    ),
  );

/** Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned. This call returns one page. Use listTransactionsPages to read subsequent pages. */
export const makeListTransactions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listTransactionsOperation()),
  );

/** Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see Granting Lake Formation Permissions. Success means AWS accepted the request. */
export const makePutDataLakeSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(putDataLakeSettingsOperation()),
  );

/** Registers the resource as managed by the Data Catalog. Success means AWS accepted the request. */
export const makeRegisterResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(registerResourceOperation()),
  );

/** Removes an LF-tag from the resource. Only database, table, or tableWithColumns resource are allowed. To tag columns, use the column inclusion list in tableWithColumns to specify column input. */
export const makeRemoveLFTagsFromResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      removeLFTagsFromResourceOperation(),
    ),
  );

/** Revokes permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
export const makeRevokePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(revokePermissionsOperation()),
  );

/** This operation allows a search on DATABASE resources by TagCondition. This operation is used by admins who want to grant user permissions on certain TagConditions. Before making a grant, the admin can use SearchDatabasesByTags to find all resources where the given TagConditions are valid to verify whether the returned resources can be shared. This call returns one page. Use searchDatabasesByLFTagsPages to read subsequent pages. */
export const makeSearchDatabasesByLFTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(searchDatabasesByLFTagsOperation()),
  );

/** This operation allows a search on TABLE resources by LFTags. This will be used by admins who want to grant user permissions on certain LF-tags. Before making a grant, the admin can use SearchTablesByLFTags to find all resources where the given LFTags are valid to verify whether the returned resources can be shared. This call returns one page. Use searchTablesByLFTagsPages to read subsequent pages. */
export const makeSearchTablesByLFTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(searchTablesByLFTagsOperation()),
  );

/** Submits a request to process a query statement. */
export const makeStartQueryPlanning = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(startQueryPlanningOperation()),
  );

/** Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction. */
export const makeStartTransaction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(startTransactionOperation()),
  );

/** Updates a data cell filter. Success means AWS accepted the request. */
export const makeUpdateDataCellsFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateDataCellsFilterOperation()),
  );

/** Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key's value. Success means AWS accepted the request. */
export const makeUpdateLFTag = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateLFTagOperation()),
  );

/** Updates the name of the LF-Tag expression to the new description and expression body provided. Updating a LF-Tag expression immediately changes the permission boundaries of all existing LFTagPolicy permission grants that reference the given LF-Tag expression. Success means AWS accepted the request. */
export const makeUpdateLFTagExpression = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateLFTagExpressionOperation()),
  );

/** Updates the IAM Identity Center connection parameters. Success means AWS accepted the request. */
export const makeUpdateLakeFormationIdentityCenterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      updateLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Updates the filter expression of an existing row-level security policy. The change applies to all attachments of the policy. Success means AWS accepted the request. */
export const makeUpdateRLSPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateRLSPolicyOperation()),
  );

/** Updates the data access role used for vending access to the given (registered) resource in Lake Formation. Success means AWS accepted the request. */
export const makeUpdateResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateResourceOperation()),
  );

/** Updates the manifest of Amazon S3 objects that make up the specified governed table. Success means AWS accepted the request. */
export const makeUpdateTableObjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateTableObjectsOperation()),
  );

/** Updates the configuration of the storage optimizers for a table. */
export const makeUpdateTableStorageOptimizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      updateTableStorageOptimizerOperation(),
    ),
  );

/** The makeLakeFormationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLakeFormationClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(lakeFormationService);
  const bindStreamingOperation =
    aws.bindStreamingOperation(lakeFormationService);
  const bindOperationPages = aws.bindOperationPages(lakeFormationService);
  const getEffectivePermissionsForPathOperationDefinition =
    getEffectivePermissionsForPathOperation();
  const getTableObjectsOperationDefinition = getTableObjectsOperation();
  const getWorkUnitsOperationDefinition = getWorkUnitsOperation();
  const listDataCellsFilterOperationDefinition = listDataCellsFilterOperation();
  const listLFTagExpressionsOperationDefinition =
    listLFTagExpressionsOperation();
  const listLFTagsOperationDefinition = listLFTagsOperation();
  const listLakeFormationOptInsOperationDefinition =
    listLakeFormationOptInsOperation();
  const listPermissionsOperationDefinition = listPermissionsOperation();
  const listRLSPoliciesOperationDefinition = listRLSPoliciesOperation();
  const listRLSPolicyAttachmentsOperationDefinition =
    listRLSPolicyAttachmentsOperation();
  const listResourcesOperationDefinition = listResourcesOperation();
  const listTableStorageOptimizersOperationDefinition =
    listTableStorageOptimizersOperation();
  const listTransactionsOperationDefinition = listTransactionsOperation();
  const searchDatabasesByLFTagsOperationDefinition =
    searchDatabasesByLFTagsOperation();
  const searchTablesByLFTagsOperationDefinition =
    searchTablesByLFTagsOperation();
  return {
    /** Attaches one or more LF-tags to an existing resource. */
    addLFTagsToResource: bindOperation(addLFTagsToResourceOperation()),
    /** Returns the effective access of a principal on a resource, and the Lake Formation permissions and row-level security policies that contributed to it. */
    analyzeAccess: bindOperation(analyzeAccessOperation()),
    /** Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. */
    assumeDecoratedRoleWithSAML: bindOperation(
      assumeDecoratedRoleWithSAMLOperation(),
    ),
    /** Attaches a row-level security policy to a resource for a principal. When the principal queries the resource, Lake Formation applies the policy's filter expression so that only the permitted rows are returned. Success means AWS accepted the request. */
    attachRLSPolicy: bindOperation(attachRLSPolicyOperation()),
    /** Batch operation to grant permissions to the principal. */
    batchGrantPermissions: bindOperation(batchGrantPermissionsOperation()),
    /** Batch operation to revoke permissions from the principal. */
    batchRevokePermissions: bindOperation(batchRevokePermissionsOperation()),
    /** Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed. Success means AWS accepted the request. */
    cancelTransaction: bindOperation(cancelTransactionOperation()),
    /** Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction. */
    commitTransaction: bindOperation(commitTransactionOperation()),
    /** Creates a data cell filter to allow one to grant access to certain columns on certain rows. Success means AWS accepted the request. */
    createDataCellsFilter: bindOperation(createDataCellsFilterOperation()),
    /** Creates an LF-tag with the specified name and values. Success means AWS accepted the request. */
    createLFTag: bindOperation(createLFTagOperation()),
    /** Creates a new LF-Tag expression with the provided name, description, catalog ID, and expression body. This call fails if a LF-Tag expression with the same name already exists in the caller’s account or if the underlying LF-Tags don't exist. To call this API operation, caller needs the following Lake Formation permissions: Success means AWS accepted the request. */
    createLFTagExpression: bindOperation(createLFTagExpressionOperation()),
    /** Creates an IAM Identity Center connection with Lake Formation to allow IAM Identity Center users and groups to access Data Catalog resources. */
    createLakeFormationIdentityCenterConfiguration: bindOperation(
      createLakeFormationIdentityCenterConfigurationOperation(),
    ),
    /** Enforce Lake Formation permissions for the given databases, tables, and principals. Success means AWS accepted the request. */
    createLakeFormationOptIn: bindOperation(
      createLakeFormationOptInOperation(),
    ),
    /** Creates a row-level security (RLS) policy. A row-level security policy defines a filter expression that Lake Formation evaluates to determine which rows of a table a principal is allowed to see. The policy is created independently of any resource, and is later associated with a resource and principal using AttachRLSPolicy. Success means AWS accepted the request. */
    createRLSPolicy: bindOperation(createRLSPolicyOperation()),
    /** Deletes a data cell filter. Success means AWS accepted the request. */
    deleteDataCellsFilter: bindOperation(deleteDataCellsFilterOperation()),
    /** Deletes an LF-tag by its key name. The operation fails if the specified tag key doesn't exist. When you delete an LF-Tag: Success means AWS accepted the request. */
    deleteLFTag: bindOperation(deleteLFTagOperation()),
    /** Deletes the LF-Tag expression. The caller must be a data lake admin or have DROP permissions on the LF-Tag expression. Deleting a LF-Tag expression will also delete all LFTagPolicy permissions referencing the LF-Tag expression. Success means AWS accepted the request. */
    deleteLFTagExpression: bindOperation(deleteLFTagExpressionOperation()),
    /** Deletes an IAM Identity Center connection with Lake Formation. Success means AWS accepted the request. */
    deleteLakeFormationIdentityCenterConfiguration: bindOperation(
      deleteLakeFormationIdentityCenterConfigurationOperation(),
    ),
    /** Remove the Lake Formation permissions enforcement of the given databases, tables, and principals. Success means AWS accepted the request. */
    deleteLakeFormationOptIn: bindOperation(
      deleteLakeFormationOptInOperation(),
    ),
    /** For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. Success means AWS accepted the request. */
    deleteObjectsOnCancel: bindOperation(deleteObjectsOnCancelOperation()),
    /** Deletes a row-level security policy. Any active attachments of the policy are automatically removed as part of the deletion, so you do not need to detach the policy first. Success means AWS accepted the request. */
    deleteRLSPolicy: bindOperation(deleteRLSPolicyOperation()),
    /** Deregisters the resource as managed by the Data Catalog. Success means AWS accepted the request. */
    deregisterResource: bindOperation(deregisterResourceOperation()),
    /** Retrieves the instance ARN and application ARN for the connection. */
    describeLakeFormationIdentityCenterConfiguration: bindOperation(
      describeLakeFormationIdentityCenterConfigurationOperation(),
    ),
    /** Retrieves the current data access role for the given resource registered in Lake Formation. */
    describeResource: bindOperation(describeResourceOperation()),
    /** Returns the details of a single transaction. */
    describeTransaction: bindOperation(describeTransactionOperation()),
    /** Detaches a row-level security policy from a resource for a principal. After the policy is detached, its filter expression is no longer applied to the principal's queries on that resource. Success means AWS accepted the request. */
    detachRLSPolicy: bindOperation(detachRLSPolicyOperation()),
    /** Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted. Success means AWS accepted the request. */
    extendTransaction: bindOperation(extendTransactionOperation()),
    /** Returns a data cells filter. */
    getDataCellsFilter: bindOperation(getDataCellsFilterOperation()),
    /** Returns the identity of the invoking principal. */
    getDataLakePrincipal: bindOperation(getDataLakePrincipalOperation()),
    /** Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. */
    getDataLakeSettings: bindOperation(getDataLakeSettingsOperation()),
    /** Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. GetEffectivePermissionsForPath will not return databases and tables if the catalog is encrypted. This call returns one page. Use getEffectivePermissionsForPathPages to read subsequent pages. */
    getEffectivePermissionsForPath: bindOperation(
      getEffectivePermissionsForPathOperationDefinition,
    ),
    /** Returns a session context for one or more user-defined functions that an integrated analytics engine runs together in a job. You must have the EXECUTE permission on every function in the list. */
    getGlueFunctionSessionContext: bindOperation(
      getGlueFunctionSessionContextOperation(),
    ),
    /** Returns an LF-tag definition. */
    getLFTag: bindOperation(getLFTagOperation()),
    /** Returns the details about the LF-Tag expression. The caller must be a data lake admin or must have DESCRIBE permission on the LF-Tag expression resource. */
    getLFTagExpression: bindOperation(getLFTagExpressionOperation()),
    /** Returns the state of a query previously submitted. Clients are expected to poll GetQueryState to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to StartQueryPlanning. */
    getQueryState: bindOperation(getQueryStateOperation()),
    /** Retrieves statistics on the planning and execution of a query. */
    getQueryStatistics: bindOperation(getQueryStatisticsOperation()),
    /** Returns the definition of a row-level security policy, including its attachment columns and filter expression. */
    getRLSPolicy: bindOperation(getRLSPolicyOperation()),
    /** Returns the LF-tags applied to a resource. */
    getResourceLFTags: bindOperation(getResourceLFTagsOperation()),
    /** Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries. This call returns one page. Use getTableObjectsPages to read subsequent pages. */
    getTableObjects: bindOperation(getTableObjectsOperationDefinition),
    /** Allows a user or application in a secure environment to access data in a specific Amazon S3 location registered with Lake Formation by providing temporary scoped credentials that are limited to the requested data location and the caller's authorized access level. */
    getTemporaryDataLocationCredentials: bindOperation(
      getTemporaryDataLocationCredentialsOperation(),
    ),
    /** Returns temporary credentials that you can use to download the artifacts of a user-defined function whose GovernanceMode is LAKE_FORMATION. Lake Formation assumes the role that you registered for the function's ArtifactLocation. The credentials have read-only access to that location in Amazon S3. */
    getTemporaryGlueFunctionCredentials: bindOperation(
      getTemporaryGlueFunctionCredentialsOperation(),
    ),
    /** This API is identical to GetTemporaryTableCredentials except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix. */
    getTemporaryGluePartitionCredentials: bindOperation(
      getTemporaryGluePartitionCredentialsOperation(),
    ),
    /** Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix. */
    getTemporaryGlueTableCredentials: bindOperation(
      getTemporaryGlueTableCredentialsOperation(),
    ),
    /** Returns the work units resulting from the query. Work units can be executed in any order and in parallel. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    getWorkUnitResults: flow(
      bindStreamingOperation(getWorkUnitResultsOperation()),
      map((response) => ({ ResultStream: response })),
    ),
    /** Retrieves the work units generated by the StartQueryPlanning operation. This call returns one page. Use getWorkUnitsPages to read subsequent pages. */
    getWorkUnits: bindOperation(getWorkUnitsOperationDefinition),
    /** Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
    grantPermissions: bindOperation(grantPermissionsOperation()),
    /** Lists all the data cell filters on a table. This call returns one page. Use listDataCellsFilterPages to read subsequent pages. */
    listDataCellsFilter: bindOperation(listDataCellsFilterOperationDefinition),
    /** Returns the LF-Tag expressions in caller’s account filtered based on caller's permissions. Data Lake and read only admins implicitly can see all tag expressions in their account, else caller needs DESCRIBE permissions on tag expression. This call returns one page. Use listLFTagExpressionsPages to read subsequent pages. */
    listLFTagExpressions: bindOperation(
      listLFTagExpressionsOperationDefinition,
    ),
    /** Lists LF-tags that the requester has permission to view. This call returns one page. Use listLFTagsPages to read subsequent pages. */
    listLFTags: bindOperation(listLFTagsOperationDefinition),
    /** Retrieve the current list of resources and principals that are opt in to enforce Lake Formation permissions. This call returns one page. Use listLakeFormationOptInsPages to read subsequent pages. */
    listLakeFormationOptIns: bindOperation(
      listLakeFormationOptInsOperationDefinition,
    ),
    /** Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER. This call returns one page. Use listPermissionsPages to read subsequent pages. */
    listPermissions: bindOperation(listPermissionsOperationDefinition),
    /** Lists the row-level security policies in the Data Catalog. This call returns one page. Use listRLSPoliciesPages to read subsequent pages. */
    listRLSPolicies: bindOperation(listRLSPoliciesOperationDefinition),
    /** Lists the row-level security policy attachments in the Data Catalog. You can filter the results by resource, principal, or policy name. This call returns one page. Use listRLSPolicyAttachmentsPages to read subsequent pages. */
    listRLSPolicyAttachments: bindOperation(
      listRLSPolicyAttachmentsOperationDefinition,
    ),
    /** Lists the resources registered to be managed by the Data Catalog. This call returns one page. Use listResourcesPages to read subsequent pages. */
    listResources: bindOperation(listResourcesOperationDefinition),
    /** Returns the configuration of all storage optimizers associated with a specified table. This call returns one page. Use listTableStorageOptimizersPages to read subsequent pages. */
    listTableStorageOptimizers: bindOperation(
      listTableStorageOptimizersOperationDefinition,
    ),
    /** Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned. This call returns one page. Use listTransactionsPages to read subsequent pages. */
    listTransactions: bindOperation(listTransactionsOperationDefinition),
    /** Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see Granting Lake Formation Permissions. Success means AWS accepted the request. */
    putDataLakeSettings: bindOperation(putDataLakeSettingsOperation()),
    /** Registers the resource as managed by the Data Catalog. Success means AWS accepted the request. */
    registerResource: bindOperation(registerResourceOperation()),
    /** Removes an LF-tag from the resource. Only database, table, or tableWithColumns resource are allowed. To tag columns, use the column inclusion list in tableWithColumns to specify column input. */
    removeLFTagsFromResource: bindOperation(
      removeLFTagsFromResourceOperation(),
    ),
    /** Revokes permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
    revokePermissions: bindOperation(revokePermissionsOperation()),
    /** This operation allows a search on DATABASE resources by TagCondition. This operation is used by admins who want to grant user permissions on certain TagConditions. Before making a grant, the admin can use SearchDatabasesByTags to find all resources where the given TagConditions are valid to verify whether the returned resources can be shared. This call returns one page. Use searchDatabasesByLFTagsPages to read subsequent pages. */
    searchDatabasesByLFTags: bindOperation(
      searchDatabasesByLFTagsOperationDefinition,
    ),
    /** This operation allows a search on TABLE resources by LFTags. This will be used by admins who want to grant user permissions on certain LF-tags. Before making a grant, the admin can use SearchTablesByLFTags to find all resources where the given LFTags are valid to verify whether the returned resources can be shared. This call returns one page. Use searchTablesByLFTagsPages to read subsequent pages. */
    searchTablesByLFTags: bindOperation(
      searchTablesByLFTagsOperationDefinition,
    ),
    /** Submits a request to process a query statement. */
    startQueryPlanning: bindOperation(startQueryPlanningOperation()),
    /** Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction. */
    startTransaction: bindOperation(startTransactionOperation()),
    /** Updates a data cell filter. Success means AWS accepted the request. */
    updateDataCellsFilter: bindOperation(updateDataCellsFilterOperation()),
    /** Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key's value. Success means AWS accepted the request. */
    updateLFTag: bindOperation(updateLFTagOperation()),
    /** Updates the name of the LF-Tag expression to the new description and expression body provided. Updating a LF-Tag expression immediately changes the permission boundaries of all existing LFTagPolicy permission grants that reference the given LF-Tag expression. Success means AWS accepted the request. */
    updateLFTagExpression: bindOperation(updateLFTagExpressionOperation()),
    /** Updates the IAM Identity Center connection parameters. Success means AWS accepted the request. */
    updateLakeFormationIdentityCenterConfiguration: bindOperation(
      updateLakeFormationIdentityCenterConfigurationOperation(),
    ),
    /** Updates the filter expression of an existing row-level security policy. The change applies to all attachments of the policy. Success means AWS accepted the request. */
    updateRLSPolicy: bindOperation(updateRLSPolicyOperation()),
    /** Updates the data access role used for vending access to the given (registered) resource in Lake Formation. Success means AWS accepted the request. */
    updateResource: bindOperation(updateResourceOperation()),
    /** Updates the manifest of Amazon S3 objects that make up the specified governed table. Success means AWS accepted the request. */
    updateTableObjects: bindOperation(updateTableObjectsOperation()),
    /** Updates the configuration of the storage optimizers for a table. */
    updateTableStorageOptimizer: bindOperation(
      updateTableStorageOptimizerOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getEffectivePermissionsForPathPages: bindOperationPages(
      getEffectivePermissionsForPathOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTableObjectsPages: bindOperationPages(
      getTableObjectsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getWorkUnitsPages: bindOperationPages(getWorkUnitsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataCellsFilterPages: bindOperationPages(
      listDataCellsFilterOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLFTagExpressionsPages: bindOperationPages(
      listLFTagExpressionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLFTagsPages: bindOperationPages(listLFTagsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLakeFormationOptInsPages: bindOperationPages(
      listLakeFormationOptInsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPermissionsPages: bindOperationPages(
      listPermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRLSPoliciesPages: bindOperationPages(
      listRLSPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRLSPolicyAttachmentsPages: bindOperationPages(
      listRLSPolicyAttachmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcesPages: bindOperationPages(listResourcesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTableStorageOptimizersPages: bindOperationPages(
      listTableStorageOptimizersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTransactionsPages: bindOperationPages(
      listTransactionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDatabasesByLFTagsPages: bindOperationPages(
      searchDatabasesByLFTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTablesByLFTagsPages: bindOperationPages(
      searchTablesByLFTagsOperationDefinition,
    ),
  };
});
