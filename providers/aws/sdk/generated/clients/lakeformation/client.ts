import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
} from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddLFTagsToResourceRequest as Schemas_AddLFTagsToResourceRequest,
  AddLFTagsToResourceResponseContent as Schemas_AddLFTagsToResourceResponseContent,
  AlreadyExistsException as Schemas_AlreadyExistsException,
  AssumeDecoratedRoleWithSAMLRequest as Schemas_AssumeDecoratedRoleWithSAMLRequest,
  AssumeDecoratedRoleWithSAMLResponseContent as Schemas_AssumeDecoratedRoleWithSAMLResponseContent,
  AttachRLSPolicyRequest as Schemas_AttachRLSPolicyRequest,
  BatchGrantPermissionsRequest as Schemas_BatchGrantPermissionsRequest,
  BatchGrantPermissionsResponseContent as Schemas_BatchGrantPermissionsResponseContent,
  BatchRevokePermissionsRequest as Schemas_BatchRevokePermissionsRequest,
  BatchRevokePermissionsResponseContent as Schemas_BatchRevokePermissionsResponseContent,
  CancelTransactionRequest as Schemas_CancelTransactionRequest,
  CommitTransactionRequest as Schemas_CommitTransactionRequest,
  CommitTransactionResponseContent as Schemas_CommitTransactionResponseContent,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConflictException as Schemas_ConflictException,
  CreateDataCellsFilterRequest as Schemas_CreateDataCellsFilterRequest,
  CreateLakeFormationIdentityCenterConfigurationRequest as Schemas_CreateLakeFormationIdentityCenterConfigurationRequest,
  CreateLakeFormationIdentityCenterConfigurationResponseContent as Schemas_CreateLakeFormationIdentityCenterConfigurationResponseContent,
  CreateLakeFormationOptInRequest as Schemas_CreateLakeFormationOptInRequest,
  CreateLFTagExpressionRequest as Schemas_CreateLFTagExpressionRequest,
  CreateLFTagRequest as Schemas_CreateLFTagRequest,
  CreateRLSPolicyRequest as Schemas_CreateRLSPolicyRequest,
  DeleteDataCellsFilterRequest as Schemas_DeleteDataCellsFilterRequest,
  DeleteLakeFormationIdentityCenterConfigurationRequest as Schemas_DeleteLakeFormationIdentityCenterConfigurationRequest,
  DeleteLakeFormationOptInRequest as Schemas_DeleteLakeFormationOptInRequest,
  DeleteLFTagExpressionRequest as Schemas_DeleteLFTagExpressionRequest,
  DeleteLFTagRequest as Schemas_DeleteLFTagRequest,
  DeleteObjectsOnCancelRequest as Schemas_DeleteObjectsOnCancelRequest,
  DeleteRLSPolicyRequest as Schemas_DeleteRLSPolicyRequest,
  DeregisterResourceRequest as Schemas_DeregisterResourceRequest,
  DescribeLakeFormationIdentityCenterConfigurationRequest as Schemas_DescribeLakeFormationIdentityCenterConfigurationRequest,
  DescribeLakeFormationIdentityCenterConfigurationResponseContent as Schemas_DescribeLakeFormationIdentityCenterConfigurationResponseContent,
  DescribeResourceRequest as Schemas_DescribeResourceRequest,
  DescribeResourceResponseContent as Schemas_DescribeResourceResponseContent,
  DescribeTransactionRequest as Schemas_DescribeTransactionRequest,
  DescribeTransactionResponseContent as Schemas_DescribeTransactionResponseContent,
  DetachRLSPolicyRequest as Schemas_DetachRLSPolicyRequest,
  EntityNotFoundException as Schemas_EntityNotFoundException,
  ExpiredException as Schemas_ExpiredException,
  ExtendTransactionRequest as Schemas_ExtendTransactionRequest,
  GetDataCellsFilterRequest as Schemas_GetDataCellsFilterRequest,
  GetDataCellsFilterResponseContent as Schemas_GetDataCellsFilterResponseContent,
  GetDataLakePrincipalRequest as Schemas_GetDataLakePrincipalRequest,
  GetDataLakePrincipalResponseContent as Schemas_GetDataLakePrincipalResponseContent,
  GetDataLakeSettingsRequest as Schemas_GetDataLakeSettingsRequest,
  GetDataLakeSettingsResponseContent as Schemas_GetDataLakeSettingsResponseContent,
  GetEffectivePermissionsForPathRequest as Schemas_GetEffectivePermissionsForPathRequest,
  GetEffectivePermissionsForPathResponseContent as Schemas_GetEffectivePermissionsForPathResponseContent,
  GetLFTagExpressionRequest as Schemas_GetLFTagExpressionRequest,
  GetLFTagExpressionResponseContent as Schemas_GetLFTagExpressionResponseContent,
  GetLFTagRequest as Schemas_GetLFTagRequest,
  GetLFTagResponseContent as Schemas_GetLFTagResponseContent,
  GetQueryStateRequest as Schemas_GetQueryStateRequest,
  GetQueryStateResponseContent as Schemas_GetQueryStateResponseContent,
  GetQueryStatisticsRequest as Schemas_GetQueryStatisticsRequest,
  GetQueryStatisticsResponseContent as Schemas_GetQueryStatisticsResponseContent,
  GetResourceLFTagsRequest as Schemas_GetResourceLFTagsRequest,
  GetResourceLFTagsResponseContent as Schemas_GetResourceLFTagsResponseContent,
  GetRLSPolicyRequest as Schemas_GetRLSPolicyRequest,
  GetRLSPolicyResponseContent as Schemas_GetRLSPolicyResponseContent,
  GetTableObjectsRequest as Schemas_GetTableObjectsRequest,
  GetTableObjectsResponseContent as Schemas_GetTableObjectsResponseContent,
  GetTemporaryDataLocationCredentialsRequest as Schemas_GetTemporaryDataLocationCredentialsRequest,
  GetTemporaryDataLocationCredentialsResponseContent as Schemas_GetTemporaryDataLocationCredentialsResponseContent,
  GetTemporaryGluePartitionCredentialsRequest as Schemas_GetTemporaryGluePartitionCredentialsRequest,
  GetTemporaryGluePartitionCredentialsResponseContent as Schemas_GetTemporaryGluePartitionCredentialsResponseContent,
  GetTemporaryGlueTableCredentialsRequest as Schemas_GetTemporaryGlueTableCredentialsRequest,
  GetTemporaryGlueTableCredentialsResponseContent as Schemas_GetTemporaryGlueTableCredentialsResponseContent,
  GetWorkUnitResultsRequest as Schemas_GetWorkUnitResultsRequest,
  GetWorkUnitsRequest as Schemas_GetWorkUnitsRequest,
  GetWorkUnitsResponseContent as Schemas_GetWorkUnitsResponseContent,
  GlueEncryptionException as Schemas_GlueEncryptionException,
  GrantPermissionsRequest as Schemas_GrantPermissionsRequest,
  InternalServiceException as Schemas_InternalServiceException,
  InvalidInputException as Schemas_InvalidInputException,
  ListDataCellsFilterRequest as Schemas_ListDataCellsFilterRequest,
  ListDataCellsFilterResponseContent as Schemas_ListDataCellsFilterResponseContent,
  ListLakeFormationOptInsRequest as Schemas_ListLakeFormationOptInsRequest,
  ListLakeFormationOptInsResponseContent as Schemas_ListLakeFormationOptInsResponseContent,
  ListLFTagExpressionsRequest as Schemas_ListLFTagExpressionsRequest,
  ListLFTagExpressionsResponseContent as Schemas_ListLFTagExpressionsResponseContent,
  ListLFTagsRequest as Schemas_ListLFTagsRequest,
  ListLFTagsResponseContent as Schemas_ListLFTagsResponseContent,
  ListPermissionsRequest as Schemas_ListPermissionsRequest,
  ListPermissionsResponseContent as Schemas_ListPermissionsResponseContent,
  ListResourcesRequest as Schemas_ListResourcesRequest,
  ListResourcesResponseContent as Schemas_ListResourcesResponseContent,
  ListRLSPoliciesRequest as Schemas_ListRLSPoliciesRequest,
  ListRLSPoliciesResponseContent as Schemas_ListRLSPoliciesResponseContent,
  ListRLSPolicyAttachmentsRequest as Schemas_ListRLSPolicyAttachmentsRequest,
  ListRLSPolicyAttachmentsResponseContent as Schemas_ListRLSPolicyAttachmentsResponseContent,
  ListTableStorageOptimizersRequest as Schemas_ListTableStorageOptimizersRequest,
  ListTableStorageOptimizersResponseContent as Schemas_ListTableStorageOptimizersResponseContent,
  ListTransactionsRequest as Schemas_ListTransactionsRequest,
  ListTransactionsResponseContent as Schemas_ListTransactionsResponseContent,
  OperationTimeoutException as Schemas_OperationTimeoutException,
  PermissionTypeMismatchException as Schemas_PermissionTypeMismatchException,
  PutDataLakeSettingsRequest as Schemas_PutDataLakeSettingsRequest,
  RegisterResourceRequest as Schemas_RegisterResourceRequest,
  RemoveLFTagsFromResourceRequest as Schemas_RemoveLFTagsFromResourceRequest,
  RemoveLFTagsFromResourceResponseContent as Schemas_RemoveLFTagsFromResourceResponseContent,
  ResourceNotReadyException as Schemas_ResourceNotReadyException,
  ResourceNumberLimitExceededException as Schemas_ResourceNumberLimitExceededException,
  RevokePermissionsRequest as Schemas_RevokePermissionsRequest,
  SearchDatabasesByLFTagsRequest as Schemas_SearchDatabasesByLFTagsRequest,
  SearchDatabasesByLFTagsResponseContent as Schemas_SearchDatabasesByLFTagsResponseContent,
  SearchTablesByLFTagsRequest as Schemas_SearchTablesByLFTagsRequest,
  SearchTablesByLFTagsResponseContent as Schemas_SearchTablesByLFTagsResponseContent,
  StartQueryPlanningRequest as Schemas_StartQueryPlanningRequest,
  StartQueryPlanningResponseContent as Schemas_StartQueryPlanningResponseContent,
  StartTransactionRequest as Schemas_StartTransactionRequest,
  StartTransactionResponseContent as Schemas_StartTransactionResponseContent,
  StatisticsNotReadyYetException as Schemas_StatisticsNotReadyYetException,
  ThrottledException as Schemas_ThrottledException,
  TransactionCanceledException as Schemas_TransactionCanceledException,
  TransactionCommitInProgressException as Schemas_TransactionCommitInProgressException,
  TransactionCommittedException as Schemas_TransactionCommittedException,
  UpdateDataCellsFilterRequest as Schemas_UpdateDataCellsFilterRequest,
  UpdateLakeFormationIdentityCenterConfigurationRequest as Schemas_UpdateLakeFormationIdentityCenterConfigurationRequest,
  UpdateLFTagExpressionRequest as Schemas_UpdateLFTagExpressionRequest,
  UpdateLFTagRequest as Schemas_UpdateLFTagRequest,
  UpdateResourceRequest as Schemas_UpdateResourceRequest,
  UpdateRLSPolicyRequest as Schemas_UpdateRLSPolicyRequest,
  UpdateTableObjectsRequest as Schemas_UpdateTableObjectsRequest,
  UpdateTableStorageOptimizerRequest as Schemas_UpdateTableStorageOptimizerRequest,
  UpdateTableStorageOptimizerResponseContent as Schemas_UpdateTableStorageOptimizerResponseContent,
  WorkUnitsNotReadyYetException as Schemas_WorkUnitsNotReadyYetException,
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
  schema: Schemas_AccessDeniedException,
};

const lakeFormationErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const lakeFormationErrorEntityNotFoundException = {
  name: "EntityNotFoundException",
  retryable: null,
  schema: Schemas_EntityNotFoundException,
};

const lakeFormationErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const lakeFormationErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const lakeFormationErrorOperationTimeoutException = {
  name: "OperationTimeoutException",
  retryable: null,
  schema: Schemas_OperationTimeoutException,
};

const lakeFormationErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: Schemas_AlreadyExistsException,
};

const lakeFormationErrorResourceNumberLimitExceededException = {
  name: "ResourceNumberLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceNumberLimitExceededException,
};

const lakeFormationErrorTransactionCommitInProgressException = {
  name: "TransactionCommitInProgressException",
  retryable: null,
  schema: Schemas_TransactionCommitInProgressException,
};

const lakeFormationErrorTransactionCommittedException = {
  name: "TransactionCommittedException",
  retryable: null,
  schema: Schemas_TransactionCommittedException,
};

const lakeFormationErrorTransactionCanceledException = {
  name: "TransactionCanceledException",
  retryable: null,
  schema: Schemas_TransactionCanceledException,
};

const lakeFormationErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: Schemas_ResourceNotReadyException,
};

const lakeFormationErrorExpiredException = {
  name: "ExpiredException",
  retryable: null,
  schema: Schemas_ExpiredException,
};

const lakeFormationErrorStatisticsNotReadyYetException = {
  name: "StatisticsNotReadyYetException",
  retryable: null,
  schema: Schemas_StatisticsNotReadyYetException,
};

const lakeFormationErrorThrottledException = {
  name: "ThrottledException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottledException,
};

const lakeFormationErrorGlueEncryptionException = {
  name: "GlueEncryptionException",
  retryable: null,
  schema: Schemas_GlueEncryptionException,
};

const lakeFormationErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lakeFormationErrorPermissionTypeMismatchException = {
  name: "PermissionTypeMismatchException",
  retryable: null,
  schema: Schemas_PermissionTypeMismatchException,
};

const lakeFormationErrorWorkUnitsNotReadyYetException = {
  name: "WorkUnitsNotReadyYetException",
  retryable: null,
  schema: Schemas_WorkUnitsNotReadyYetException,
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
      payload: Schemas_AddLFTagsToResourceRequest.mapFields(
        FxStruct_pick(["LFTags", "Resource", "CatalogId"]),
      ),
    },
    input: Schemas_AddLFTagsToResourceRequest,
    output: Schemas_AddLFTagsToResourceResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorConcurrentModificationException,
      lakeFormationErrorEntityNotFoundException,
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
      payload: Schemas_AssumeDecoratedRoleWithSAMLRequest.mapFields(
        FxStruct_pick([
          "SAMLAssertion",
          "PrincipalArn",
          "DurationSeconds",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_AssumeDecoratedRoleWithSAMLRequest,
    output: Schemas_AssumeDecoratedRoleWithSAMLResponseContent,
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
      payload: Schemas_AttachRLSPolicyRequest.mapFields(
        FxStruct_pick([
          "Condition",
          "Resource",
          "SetDefault",
          "Principal",
          "Name",
        ]),
      ),
    },
    input: Schemas_AttachRLSPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_BatchGrantPermissionsRequest.mapFields(
        FxStruct_pick(["Entries", "CatalogId"]),
      ),
    },
    input: Schemas_BatchGrantPermissionsRequest,
    output: Schemas_BatchGrantPermissionsResponseContent,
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
      payload: Schemas_BatchRevokePermissionsRequest.mapFields(
        FxStruct_pick(["Entries", "CatalogId"]),
      ),
    },
    input: Schemas_BatchRevokePermissionsRequest,
    output: Schemas_BatchRevokePermissionsResponseContent,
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
      payload: Schemas_CancelTransactionRequest.mapFields(
        FxStruct_pick(["TransactionId"]),
      ),
    },
    input: Schemas_CancelTransactionRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CommitTransactionRequest.mapFields(
        FxStruct_pick(["TransactionId"]),
      ),
    },
    input: Schemas_CommitTransactionRequest,
    output: Schemas_CommitTransactionResponseContent,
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
      payload: Schemas_CreateDataCellsFilterRequest.mapFields(
        FxStruct_pick(["TableData"]),
      ),
    },
    input: Schemas_CreateDataCellsFilterRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateLFTagRequest.mapFields(
        FxStruct_pick(["TagKey", "CatalogId", "TagValues"]),
      ),
    },
    input: Schemas_CreateLFTagRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateLFTagExpressionRequest.mapFields(
        FxStruct_pick(["Description", "Expression", "CatalogId", "Name"]),
      ),
    },
    input: Schemas_CreateLFTagExpressionRequest,
    output: HttpApiSchema_Empty(200),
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
      payload:
        Schemas_CreateLakeFormationIdentityCenterConfigurationRequest.mapFields(
          FxStruct_pick([
            "InstanceArn",
            "ServiceIntegrations",
            "CatalogId",
            "ShareRecipients",
            "ExternalFiltering",
          ]),
        ),
    },
    input: Schemas_CreateLakeFormationIdentityCenterConfigurationRequest,
    output:
      Schemas_CreateLakeFormationIdentityCenterConfigurationResponseContent,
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
      payload: Schemas_CreateLakeFormationOptInRequest.mapFields(
        FxStruct_pick(["Condition", "Resource", "Principal"]),
      ),
    },
    input: Schemas_CreateLakeFormationOptInRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateRLSPolicyRequest.mapFields(
        FxStruct_pick(["FilterExpression", "AttachmentColumns", "Name"]),
      ),
    },
    input: Schemas_CreateRLSPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteDataCellsFilterRequest.mapFields(
        FxStruct_pick(["TableName", "DatabaseName", "TableCatalogId", "Name"]),
      ),
    },
    input: Schemas_DeleteDataCellsFilterRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteLFTagRequest.mapFields(
        FxStruct_pick(["TagKey", "CatalogId"]),
      ),
    },
    input: Schemas_DeleteLFTagRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteLFTagExpressionRequest.mapFields(
        FxStruct_pick(["CatalogId", "Name"]),
      ),
    },
    input: Schemas_DeleteLFTagExpressionRequest,
    output: HttpApiSchema_Empty(200),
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
      payload:
        Schemas_DeleteLakeFormationIdentityCenterConfigurationRequest.mapFields(
          FxStruct_pick(["CatalogId"]),
        ),
    },
    input: Schemas_DeleteLakeFormationIdentityCenterConfigurationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteLakeFormationOptInRequest.mapFields(
        FxStruct_pick(["Condition", "Resource", "Principal"]),
      ),
    },
    input: Schemas_DeleteLakeFormationOptInRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteObjectsOnCancelRequest.mapFields(
        FxStruct_pick([
          "TableName",
          "DatabaseName",
          "Objects",
          "CatalogId",
          "TransactionId",
        ]),
      ),
    },
    input: Schemas_DeleteObjectsOnCancelRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteRLSPolicyRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeleteRLSPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeregisterResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_DeregisterResourceRequest,
    output: HttpApiSchema_Empty(200),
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
        Schemas_DescribeLakeFormationIdentityCenterConfigurationRequest.mapFields(
          FxStruct_pick(["CatalogId"]),
        ),
    },
    input: Schemas_DescribeLakeFormationIdentityCenterConfigurationRequest,
    output:
      Schemas_DescribeLakeFormationIdentityCenterConfigurationResponseContent,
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
      payload: Schemas_DescribeResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_DescribeResourceRequest,
    output: Schemas_DescribeResourceResponseContent,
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
      payload: Schemas_DescribeTransactionRequest.mapFields(
        FxStruct_pick(["TransactionId"]),
      ),
    },
    input: Schemas_DescribeTransactionRequest,
    output: Schemas_DescribeTransactionResponseContent,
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
      payload: Schemas_DetachRLSPolicyRequest.mapFields(
        FxStruct_pick([
          "Condition",
          "Resource",
          "RemoveDefault",
          "Principal",
          "Name",
        ]),
      ),
    },
    input: Schemas_DetachRLSPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_ExtendTransactionRequest.mapFields(
        FxStruct_pick(["TransactionId"]),
      ),
    },
    input: Schemas_ExtendTransactionRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_GetDataCellsFilterRequest.mapFields(
        FxStruct_pick(["TableName", "DatabaseName", "TableCatalogId", "Name"]),
      ),
    },
    input: Schemas_GetDataCellsFilterRequest,
    output: Schemas_GetDataCellsFilterResponseContent,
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
    input: Schemas_GetDataLakePrincipalRequest,
    output: Schemas_GetDataLakePrincipalResponseContent,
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
      payload: Schemas_GetDataLakeSettingsRequest.mapFields(
        FxStruct_pick(["CatalogId"]),
      ),
    },
    input: Schemas_GetDataLakeSettingsRequest,
    output: Schemas_GetDataLakeSettingsResponseContent,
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
      payload: Schemas_GetEffectivePermissionsForPathRequest.mapFields(
        FxStruct_pick(["ResourceArn", "NextToken", "MaxResults", "CatalogId"]),
      ),
    },
    input: Schemas_GetEffectivePermissionsForPathRequest,
    output: Schemas_GetEffectivePermissionsForPathResponseContent,
    errors: [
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
      payload: Schemas_GetLFTagRequest.mapFields(
        FxStruct_pick(["TagKey", "CatalogId"]),
      ),
    },
    input: Schemas_GetLFTagRequest,
    output: Schemas_GetLFTagResponseContent,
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
      payload: Schemas_GetLFTagExpressionRequest.mapFields(
        FxStruct_pick(["CatalogId", "Name"]),
      ),
    },
    input: Schemas_GetLFTagExpressionRequest,
    output: Schemas_GetLFTagExpressionResponseContent,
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
      payload: Schemas_GetQueryStateRequest.mapFields(
        FxStruct_pick(["QueryId"]),
      ),
    },
    input: Schemas_GetQueryStateRequest,
    output: Schemas_GetQueryStateResponseContent,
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
      payload: Schemas_GetQueryStatisticsRequest.mapFields(
        FxStruct_pick(["QueryId"]),
      ),
    },
    input: Schemas_GetQueryStatisticsRequest,
    output: Schemas_GetQueryStatisticsResponseContent,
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
      payload: Schemas_GetRLSPolicyRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_GetRLSPolicyRequest,
    output: Schemas_GetRLSPolicyResponseContent,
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
      payload: Schemas_GetResourceLFTagsRequest.mapFields(
        FxStruct_pick(["ShowAssignedLFTags", "Resource", "CatalogId"]),
      ),
    },
    input: Schemas_GetResourceLFTagsRequest,
    output: Schemas_GetResourceLFTagsResponseContent,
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
      payload: Schemas_GetTableObjectsRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_GetTableObjectsRequest,
    output: Schemas_GetTableObjectsResponseContent,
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
      payload: Schemas_GetTemporaryDataLocationCredentialsRequest.mapFields(
        FxStruct_pick([
          "DurationSeconds",
          "DataLocations",
          "CredentialsScope",
          "AuditContext",
        ]),
      ),
    },
    input: Schemas_GetTemporaryDataLocationCredentialsRequest,
    output: Schemas_GetTemporaryDataLocationCredentialsResponseContent,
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

const getTemporaryGluePartitionCredentialsOperation = () =>
  ({
    name: "GetTemporaryGluePartitionCredentials",
    method: "POST",
    path: "/GetTemporaryGluePartitionCredentials",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTemporaryGluePartitionCredentialsRequest.mapFields(
        FxStruct_pick([
          "Partition",
          "TableArn",
          "Permissions",
          "DurationSeconds",
          "AuditContext",
          "SupportedPermissionTypes",
        ]),
      ),
    },
    input: Schemas_GetTemporaryGluePartitionCredentialsRequest,
    output: Schemas_GetTemporaryGluePartitionCredentialsResponseContent,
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
      payload: Schemas_GetTemporaryGlueTableCredentialsRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_GetTemporaryGlueTableCredentialsRequest,
    output: Schemas_GetTemporaryGlueTableCredentialsResponseContent,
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
      payload: Schemas_GetWorkUnitResultsRequest.mapFields(
        FxStruct_pick(["WorkUnitToken", "QueryId", "WorkUnitId"]),
      ),
    },
    input: Schemas_GetWorkUnitResultsRequest,
    output: HttpApiSchema_StreamUint8Array({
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
      payload: Schemas_GetWorkUnitsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "QueryId"]),
      ),
    },
    input: Schemas_GetWorkUnitsRequest,
    output: Schemas_GetWorkUnitsResponseContent,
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
      payload: Schemas_GrantPermissionsRequest.mapFields(
        FxStruct_pick([
          "Condition",
          "Resource",
          "Permissions",
          "CatalogId",
          "Principal",
          "PermissionsWithGrantOption",
        ]),
      ),
    },
    input: Schemas_GrantPermissionsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_ListDataCellsFilterRequest.mapFields(
        FxStruct_pick(["Table", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDataCellsFilterRequest,
    output: Schemas_ListDataCellsFilterResponseContent,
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
      payload: Schemas_ListLFTagExpressionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "CatalogId"]),
      ),
    },
    input: Schemas_ListLFTagExpressionsRequest,
    output: Schemas_ListLFTagExpressionsResponseContent,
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
      payload: Schemas_ListLFTagsRequest.mapFields(
        FxStruct_pick([
          "ResourceShareType",
          "NextToken",
          "MaxResults",
          "CatalogId",
        ]),
      ),
    },
    input: Schemas_ListLFTagsRequest,
    output: Schemas_ListLFTagsResponseContent,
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
      payload: Schemas_ListLakeFormationOptInsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Resource", "Principal"]),
      ),
    },
    input: Schemas_ListLakeFormationOptInsRequest,
    output: Schemas_ListLakeFormationOptInsResponseContent,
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
      payload: Schemas_ListPermissionsRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_ListPermissionsRequest,
    output: Schemas_ListPermissionsResponseContent,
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
      payload: Schemas_ListRLSPoliciesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListRLSPoliciesRequest,
    output: Schemas_ListRLSPoliciesResponseContent,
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
      payload: Schemas_ListRLSPolicyAttachmentsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "PolicyName",
          "MaxResults",
          "Resource",
          "Principal",
        ]),
      ),
    },
    input: Schemas_ListRLSPolicyAttachmentsRequest,
    output: Schemas_ListRLSPolicyAttachmentsResponseContent,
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
      payload: Schemas_ListResourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "FilterConditionList"]),
      ),
    },
    input: Schemas_ListResourcesRequest,
    output: Schemas_ListResourcesResponseContent,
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
      payload: Schemas_ListTableStorageOptimizersRequest.mapFields(
        FxStruct_pick([
          "TableName",
          "StorageOptimizerType",
          "NextToken",
          "MaxResults",
          "DatabaseName",
          "CatalogId",
        ]),
      ),
    },
    input: Schemas_ListTableStorageOptimizersRequest,
    output: Schemas_ListTableStorageOptimizersResponseContent,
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
      payload: Schemas_ListTransactionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "StatusFilter", "CatalogId"]),
      ),
    },
    input: Schemas_ListTransactionsRequest,
    output: Schemas_ListTransactionsResponseContent,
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
      payload: Schemas_PutDataLakeSettingsRequest.mapFields(
        FxStruct_pick(["DataLakeSettings", "CatalogId"]),
      ),
    },
    input: Schemas_PutDataLakeSettingsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_RegisterResourceRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_RegisterResourceRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_RemoveLFTagsFromResourceRequest.mapFields(
        FxStruct_pick(["LFTags", "Resource", "CatalogId"]),
      ),
    },
    input: Schemas_RemoveLFTagsFromResourceRequest,
    output: Schemas_RemoveLFTagsFromResourceResponseContent,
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
      payload: Schemas_RevokePermissionsRequest.mapFields(
        FxStruct_pick([
          "Condition",
          "Resource",
          "Permissions",
          "CatalogId",
          "Principal",
          "PermissionsWithGrantOption",
        ]),
      ),
    },
    input: Schemas_RevokePermissionsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_SearchDatabasesByLFTagsRequest.mapFields(
        FxStruct_pick(["NextToken", "Expression", "MaxResults", "CatalogId"]),
      ),
    },
    input: Schemas_SearchDatabasesByLFTagsRequest,
    output: Schemas_SearchDatabasesByLFTagsResponseContent,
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
      payload: Schemas_SearchTablesByLFTagsRequest.mapFields(
        FxStruct_pick(["NextToken", "Expression", "MaxResults", "CatalogId"]),
      ),
    },
    input: Schemas_SearchTablesByLFTagsRequest,
    output: Schemas_SearchTablesByLFTagsResponseContent,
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
      payload: Schemas_StartQueryPlanningRequest.mapFields(
        FxStruct_pick(["QueryPlanningContext", "QueryString"]),
      ),
    },
    input: Schemas_StartQueryPlanningRequest,
    output: Schemas_StartQueryPlanningResponseContent,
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
      payload: Schemas_StartTransactionRequest.mapFields(
        FxStruct_pick(["TransactionType"]),
      ),
    },
    input: Schemas_StartTransactionRequest,
    output: Schemas_StartTransactionResponseContent,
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
      payload: Schemas_UpdateDataCellsFilterRequest.mapFields(
        FxStruct_pick(["TableData"]),
      ),
    },
    input: Schemas_UpdateDataCellsFilterRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateLFTagRequest.mapFields(
        FxStruct_pick([
          "TagValuesToAdd",
          "TagValuesToDelete",
          "TagKey",
          "CatalogId",
        ]),
      ),
    },
    input: Schemas_UpdateLFTagRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateLFTagExpressionRequest.mapFields(
        FxStruct_pick(["Description", "Expression", "CatalogId", "Name"]),
      ),
    },
    input: Schemas_UpdateLFTagExpressionRequest,
    output: HttpApiSchema_Empty(200),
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
      payload:
        Schemas_UpdateLakeFormationIdentityCenterConfigurationRequest.mapFields(
          FxStruct_pick([
            "ApplicationStatus",
            "ServiceIntegrations",
            "CatalogId",
            "ShareRecipients",
            "ExternalFiltering",
          ]),
        ),
    },
    input: Schemas_UpdateLakeFormationIdentityCenterConfigurationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateRLSPolicyRequest.mapFields(
        FxStruct_pick(["FilterExpression", "Name"]),
      ),
    },
    input: Schemas_UpdateRLSPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateResourceRequest.mapFields(
        FxStruct_pick([
          "ResourceArn",
          "WithFederation",
          "ExpectedResourceOwnerAccount",
          "HybridAccessEnabled",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_UpdateResourceRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateTableObjectsRequest.mapFields(
        FxStruct_pick([
          "TableName",
          "WriteOperations",
          "DatabaseName",
          "CatalogId",
          "TransactionId",
        ]),
      ),
    },
    input: Schemas_UpdateTableObjectsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateTableStorageOptimizerRequest.mapFields(
        FxStruct_pick([
          "TableName",
          "StorageOptimizerConfig",
          "DatabaseName",
          "CatalogId",
        ]),
      ),
    },
    input: Schemas_UpdateTableStorageOptimizerRequest,
    output: Schemas_UpdateTableStorageOptimizerResponseContent,
    errors: [
      lakeFormationErrorAccessDeniedException,
      lakeFormationErrorEntityNotFoundException,
      lakeFormationErrorInternalServiceException,
      lakeFormationErrorInvalidInputException,
    ],
  }) as const;

/** Attaches one or more LF-tags to an existing resource. */
export const makeAddLFTagsToResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(addLFTagsToResourceOperation()),
  );

/** Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. */
export const makeAssumeDecoratedRoleWithSAML = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      assumeDecoratedRoleWithSAMLOperation(),
    ),
  );

/** Attaches a row-level security policy to a resource for a principal. When the principal queries the resource, Lake Formation applies the policy's filter expression so that only the permitted rows are returned. Success means AWS accepted the request. */
export const makeAttachRLSPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(attachRLSPolicyOperation()),
  );

/** Batch operation to grant permissions to the principal. */
export const makeBatchGrantPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(batchGrantPermissionsOperation()),
  );

/** Batch operation to revoke permissions from the principal. */
export const makeBatchRevokePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(batchRevokePermissionsOperation()),
  );

/** Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed. Success means AWS accepted the request. */
export const makeCancelTransaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(cancelTransactionOperation()),
  );

/** Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction. */
export const makeCommitTransaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(commitTransactionOperation()),
  );

/** Creates a data cell filter to allow one to grant access to certain columns on certain rows. Success means AWS accepted the request. */
export const makeCreateDataCellsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createDataCellsFilterOperation()),
  );

/** Creates an LF-tag with the specified name and values. Success means AWS accepted the request. */
export const makeCreateLFTag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createLFTagOperation()),
  );

/** Creates a new LF-Tag expression with the provided name, description, catalog ID, and expression body. This call fails if a LF-Tag expression with the same name already exists in the caller’s account or if the underlying LF-Tags don't exist. To call this API operation, caller needs the following Lake Formation permissions: Success means AWS accepted the request. */
export const makeCreateLFTagExpression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createLFTagExpressionOperation()),
  );

/** Creates an IAM Identity Center connection with Lake Formation to allow IAM Identity Center users and groups to access Data Catalog resources. */
export const makeCreateLakeFormationIdentityCenterConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      createLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Enforce Lake Formation permissions for the given databases, tables, and principals. Success means AWS accepted the request. */
export const makeCreateLakeFormationOptIn = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      createLakeFormationOptInOperation(),
    ),
  );

/** Creates a row-level security (RLS) policy. A row-level security policy defines a filter expression that Lake Formation evaluates to determine which rows of a table a principal is allowed to see. The policy is created independently of any resource, and is later associated with a resource and principal using AttachRLSPolicy. Success means AWS accepted the request. */
export const makeCreateRLSPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(createRLSPolicyOperation()),
  );

/** Deletes a data cell filter. Success means AWS accepted the request. */
export const makeDeleteDataCellsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteDataCellsFilterOperation()),
  );

/** Deletes an LF-tag by its key name. The operation fails if the specified tag key doesn't exist. When you delete an LF-Tag: Success means AWS accepted the request. */
export const makeDeleteLFTag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteLFTagOperation()),
  );

/** Deletes the LF-Tag expression. The caller must be a data lake admin or have DROP permissions on the LF-Tag expression. Deleting a LF-Tag expression will also delete all LFTagPolicy permissions referencing the LF-Tag expression. Success means AWS accepted the request. */
export const makeDeleteLFTagExpression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteLFTagExpressionOperation()),
  );

/** Deletes an IAM Identity Center connection with Lake Formation. Success means AWS accepted the request. */
export const makeDeleteLakeFormationIdentityCenterConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      deleteLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Remove the Lake Formation permissions enforcement of the given databases, tables, and principals. Success means AWS accepted the request. */
export const makeDeleteLakeFormationOptIn = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      deleteLakeFormationOptInOperation(),
    ),
  );

/** For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. Success means AWS accepted the request. */
export const makeDeleteObjectsOnCancel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteObjectsOnCancelOperation()),
  );

/** Deletes a row-level security policy. Any active attachments of the policy are automatically removed as part of the deletion, so you do not need to detach the policy first. Success means AWS accepted the request. */
export const makeDeleteRLSPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deleteRLSPolicyOperation()),
  );

/** Deregisters the resource as managed by the Data Catalog. Success means AWS accepted the request. */
export const makeDeregisterResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(deregisterResourceOperation()),
  );

/** Retrieves the instance ARN and application ARN for the connection. */
export const makeDescribeLakeFormationIdentityCenterConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      describeLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Retrieves the current data access role for the given resource registered in Lake Formation. */
export const makeDescribeResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(describeResourceOperation()),
  );

/** Returns the details of a single transaction. */
export const makeDescribeTransaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(describeTransactionOperation()),
  );

/** Detaches a row-level security policy from a resource for a principal. After the policy is detached, its filter expression is no longer applied to the principal's queries on that resource. Success means AWS accepted the request. */
export const makeDetachRLSPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(detachRLSPolicyOperation()),
  );

/** Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted. Success means AWS accepted the request. */
export const makeExtendTransaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(extendTransactionOperation()),
  );

/** Returns a data cells filter. */
export const makeGetDataCellsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getDataCellsFilterOperation()),
  );

/** Returns the identity of the invoking principal. */
export const makeGetDataLakePrincipal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getDataLakePrincipalOperation()),
  );

/** Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. */
export const makeGetDataLakeSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getDataLakeSettingsOperation()),
  );

/** Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. GetEffectivePermissionsForPath will not return databases and tables if the catalog is encrypted. This call returns one page. Use getEffectivePermissionsForPathPages to read subsequent pages. */
export const makeGetEffectivePermissionsForPath = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getEffectivePermissionsForPathOperation(),
    ),
  );

/** Returns an LF-tag definition. */
export const makeGetLFTag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getLFTagOperation()),
  );

/** Returns the details about the LF-Tag expression. The caller must be a data lake admin or must have DESCRIBE permission on the LF-Tag expression resource. */
export const makeGetLFTagExpression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getLFTagExpressionOperation()),
  );

/** Returns the state of a query previously submitted. Clients are expected to poll GetQueryState to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to StartQueryPlanning. */
export const makeGetQueryState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getQueryStateOperation()),
  );

/** Retrieves statistics on the planning and execution of a query. */
export const makeGetQueryStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getQueryStatisticsOperation()),
  );

/** Returns the definition of a row-level security policy, including its attachment columns and filter expression. */
export const makeGetRLSPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getRLSPolicyOperation()),
  );

/** Returns the LF-tags applied to a resource. */
export const makeGetResourceLFTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getResourceLFTagsOperation()),
  );

/** Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries. This call returns one page. Use getTableObjectsPages to read subsequent pages. */
export const makeGetTableObjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getTableObjectsOperation()),
  );

/** Allows a user or application in a secure environment to access data in a specific Amazon S3 location registered with Lake Formation by providing temporary scoped credentials that are limited to the requested data location and the caller's authorized access level. */
export const makeGetTemporaryDataLocationCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryDataLocationCredentialsOperation(),
    ),
  );

/** This API is identical to GetTemporaryTableCredentials except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix. */
export const makeGetTemporaryGluePartitionCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryGluePartitionCredentialsOperation(),
    ),
  );

/** Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix. */
export const makeGetTemporaryGlueTableCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      getTemporaryGlueTableCredentialsOperation(),
    ),
  );

/** Returns the work units resulting from the query. Work units can be executed in any order and in parallel. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetWorkUnitResults = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(lakeFormationService)(
        getWorkUnitResultsOperation(),
      ),
      FxEffect_map((response) => ({ ResultStream: response })),
    ),
  );

/** Retrieves the work units generated by the StartQueryPlanning operation. This call returns one page. Use getWorkUnitsPages to read subsequent pages. */
export const makeGetWorkUnits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(getWorkUnitsOperation()),
  );

/** Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
export const makeGrantPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(grantPermissionsOperation()),
  );

/** Lists all the data cell filters on a table. This call returns one page. Use listDataCellsFilterPages to read subsequent pages. */
export const makeListDataCellsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listDataCellsFilterOperation()),
  );

/** Returns the LF-Tag expressions in caller’s account filtered based on caller's permissions. Data Lake and read only admins implicitly can see all tag expressions in their account, else caller needs DESCRIBE permissions on tag expression. This call returns one page. Use listLFTagExpressionsPages to read subsequent pages. */
export const makeListLFTagExpressions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listLFTagExpressionsOperation()),
  );

/** Lists LF-tags that the requester has permission to view. This call returns one page. Use listLFTagsPages to read subsequent pages. */
export const makeListLFTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listLFTagsOperation()),
  );

/** Retrieve the current list of resources and principals that are opt in to enforce Lake Formation permissions. This call returns one page. Use listLakeFormationOptInsPages to read subsequent pages. */
export const makeListLakeFormationOptIns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listLakeFormationOptInsOperation()),
  );

/** Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER. This call returns one page. Use listPermissionsPages to read subsequent pages. */
export const makeListPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listPermissionsOperation()),
  );

/** Lists the row-level security policies in the Data Catalog. This call returns one page. Use listRLSPoliciesPages to read subsequent pages. */
export const makeListRLSPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listRLSPoliciesOperation()),
  );

/** Lists the row-level security policy attachments in the Data Catalog. You can filter the results by resource, principal, or policy name. This call returns one page. Use listRLSPolicyAttachmentsPages to read subsequent pages. */
export const makeListRLSPolicyAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      listRLSPolicyAttachmentsOperation(),
    ),
  );

/** Lists the resources registered to be managed by the Data Catalog. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listResourcesOperation()),
  );

/** Returns the configuration of all storage optimizers associated with a specified table. This call returns one page. Use listTableStorageOptimizersPages to read subsequent pages. */
export const makeListTableStorageOptimizers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      listTableStorageOptimizersOperation(),
    ),
  );

/** Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned. This call returns one page. Use listTransactionsPages to read subsequent pages. */
export const makeListTransactions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(listTransactionsOperation()),
  );

/** Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see Granting Lake Formation Permissions. Success means AWS accepted the request. */
export const makePutDataLakeSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(putDataLakeSettingsOperation()),
  );

/** Registers the resource as managed by the Data Catalog. Success means AWS accepted the request. */
export const makeRegisterResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(registerResourceOperation()),
  );

/** Removes an LF-tag from the resource. Only database, table, or tableWithColumns resource are allowed. To tag columns, use the column inclusion list in tableWithColumns to specify column input. */
export const makeRemoveLFTagsFromResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      removeLFTagsFromResourceOperation(),
    ),
  );

/** Revokes permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
export const makeRevokePermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(revokePermissionsOperation()),
  );

/** This operation allows a search on DATABASE resources by TagCondition. This operation is used by admins who want to grant user permissions on certain TagConditions. Before making a grant, the admin can use SearchDatabasesByTags to find all resources where the given TagConditions are valid to verify whether the returned resources can be shared. This call returns one page. Use searchDatabasesByLFTagsPages to read subsequent pages. */
export const makeSearchDatabasesByLFTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(searchDatabasesByLFTagsOperation()),
  );

/** This operation allows a search on TABLE resources by LFTags. This will be used by admins who want to grant user permissions on certain LF-tags. Before making a grant, the admin can use SearchTablesByLFTags to find all resources where the given LFTags are valid to verify whether the returned resources can be shared. This call returns one page. Use searchTablesByLFTagsPages to read subsequent pages. */
export const makeSearchTablesByLFTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(searchTablesByLFTagsOperation()),
  );

/** Submits a request to process a query statement. */
export const makeStartQueryPlanning = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(startQueryPlanningOperation()),
  );

/** Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction. */
export const makeStartTransaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(startTransactionOperation()),
  );

/** Updates a data cell filter. Success means AWS accepted the request. */
export const makeUpdateDataCellsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateDataCellsFilterOperation()),
  );

/** Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key's value. Success means AWS accepted the request. */
export const makeUpdateLFTag = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateLFTagOperation()),
  );

/** Updates the name of the LF-Tag expression to the new description and expression body provided. Updating a LF-Tag expression immediately changes the permission boundaries of all existing LFTagPolicy permission grants that reference the given LF-Tag expression. Success means AWS accepted the request. */
export const makeUpdateLFTagExpression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateLFTagExpressionOperation()),
  );

/** Updates the IAM Identity Center connection parameters. Success means AWS accepted the request. */
export const makeUpdateLakeFormationIdentityCenterConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      updateLakeFormationIdentityCenterConfigurationOperation(),
    ),
  );

/** Updates the filter expression of an existing row-level security policy. The change applies to all attachments of the policy. Success means AWS accepted the request. */
export const makeUpdateRLSPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateRLSPolicyOperation()),
  );

/** Updates the data access role used for vending access to the given (registered) resource in Lake Formation. Success means AWS accepted the request. */
export const makeUpdateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateResourceOperation()),
  );

/** Updates the manifest of Amazon S3 objects that make up the specified governed table. Success means AWS accepted the request. */
export const makeUpdateTableObjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(updateTableObjectsOperation()),
  );

/** Updates the configuration of the storage optimizers for a table. */
export const makeUpdateTableStorageOptimizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lakeFormationService)(
      updateTableStorageOptimizerOperation(),
    ),
  );

/** The makeLakeFormationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLakeFormationClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lakeFormationService);
    const bindStreamingOperation =
      aws.bindStreamingOperation(lakeFormationService);
    const bindOperationPages = aws.bindOperationPages(lakeFormationService);
    const getEffectivePermissionsForPathOperationDefinition =
      getEffectivePermissionsForPathOperation();
    const getTableObjectsOperationDefinition = getTableObjectsOperation();
    const getWorkUnitsOperationDefinition = getWorkUnitsOperation();
    const listDataCellsFilterOperationDefinition =
      listDataCellsFilterOperation();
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
      /** This API is identical to GetTemporaryTableCredentials except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix. */
      getTemporaryGluePartitionCredentials: bindOperation(
        getTemporaryGluePartitionCredentialsOperation(),
      ),
      /** Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix. */
      getTemporaryGlueTableCredentials: bindOperation(
        getTemporaryGlueTableCredentialsOperation(),
      ),
      /** Returns the work units resulting from the query. Work units can be executed in any order and in parallel. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getWorkUnitResults: FxFunction_flow(
        bindStreamingOperation(getWorkUnitResultsOperation()),
        FxEffect_map((response) => ({ ResultStream: response })),
      ),
      /** Retrieves the work units generated by the StartQueryPlanning operation. This call returns one page. Use getWorkUnitsPages to read subsequent pages. */
      getWorkUnits: bindOperation(getWorkUnitsOperationDefinition),
      /** Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Success means AWS accepted the request. */
      grantPermissions: bindOperation(grantPermissionsOperation()),
      /** Lists all the data cell filters on a table. This call returns one page. Use listDataCellsFilterPages to read subsequent pages. */
      listDataCellsFilter: bindOperation(
        listDataCellsFilterOperationDefinition,
      ),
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
  },
);
