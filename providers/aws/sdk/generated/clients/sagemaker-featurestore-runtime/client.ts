import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessForbidden as Schemas_AccessForbidden,
  BatchGetRecordRequest as Schemas_BatchGetRecordRequest,
  BatchGetRecordResponseContent as Schemas_BatchGetRecordResponseContent,
  BatchWriteRecordRequest as Schemas_BatchWriteRecordRequest,
  BatchWriteRecordResponseContent as Schemas_BatchWriteRecordResponseContent,
  ConflictException as Schemas_ConflictException,
  DeleteRecordRequest as Schemas_DeleteRecordRequest,
  GetRecordRequest as Schemas_GetRecordRequest,
  GetRecordResponseContent as Schemas_GetRecordResponseContent,
  InternalFailure as Schemas_InternalFailure,
  ListRecordsRequest as Schemas_ListRecordsRequest,
  ListRecordsResponseContent as Schemas_ListRecordsResponseContent,
  PutRecordRequest as Schemas_PutRecordRequest,
  ResourceNotFound as Schemas_ResourceNotFound,
  ServiceUnavailable as Schemas_ServiceUnavailable,
  UpdateRecordRequest as Schemas_UpdateRecordRequest,
  ValidationError as Schemas_ValidationError,
} from "./schemas.js";

export const sageMakerFeatureStoreRuntimeService: AwsServiceDefinition = {
  service:
    "com.amazonaws.sagemakerfeaturestoreruntime#AmazonSageMakerFeatureStoreRuntime",
  version: "2020-07-01",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://featurestore-runtime.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://featurestore-runtime.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://featurestore-runtime.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://featurestore-runtime.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://featurestore-runtime.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://featurestore-runtime.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://featurestore-runtime.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://featurestore-runtime.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://featurestore-runtime.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://featurestore-runtime.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://featurestore-runtime.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://featurestore-runtime.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://featurestore-runtime.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sageMakerFeatureStoreRuntimeErrorAccessForbidden = {
  name: "AccessForbidden",
  retryable: null,
  schema: Schemas_AccessForbidden,
};

const sageMakerFeatureStoreRuntimeErrorInternalFailure = {
  name: "InternalFailure",
  retryable: null,
  schema: Schemas_InternalFailure,
};

const sageMakerFeatureStoreRuntimeErrorServiceUnavailable = {
  name: "ServiceUnavailable",
  retryable: null,
  schema: Schemas_ServiceUnavailable,
};

const sageMakerFeatureStoreRuntimeErrorValidationError = {
  name: "ValidationError",
  retryable: null,
  schema: Schemas_ValidationError,
};

const sageMakerFeatureStoreRuntimeErrorResourceNotFound = {
  name: "ResourceNotFound",
  retryable: null,
  schema: Schemas_ResourceNotFound,
};

const sageMakerFeatureStoreRuntimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const batchGetRecordOperation = () =>
  ({
    name: "BatchGetRecord",
    method: "POST",
    path: "/BatchGetRecord",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetRecordRequest.mapFields(
        FxStruct_pick(["ExpirationTimeResponse", "Identifiers"]),
      ),
    },
    input: Schemas_BatchGetRecordRequest,
    output: Schemas_BatchGetRecordResponseContent,
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

const batchWriteRecordOperation = () =>
  ({
    name: "BatchWriteRecord",
    method: "POST",
    path: "/BatchWriteRecord",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchWriteRecordRequest.mapFields(
        FxStruct_pick(["Entries", "TtlDuration"]),
      ),
    },
    input: Schemas_BatchWriteRecordRequest,
    output: Schemas_BatchWriteRecordResponseContent,
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorResourceNotFound,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

const deleteRecordOperation = () =>
  ({
    name: "DeleteRecord",
    method: "DELETE",
    path: "/FeatureGroup/:FeatureGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRecordRequest.mapFields(
        FxStruct_pick(["FeatureGroupName"]),
      ),
      query: Schemas_DeleteRecordRequest.mapFields(
        FxStruct_pick([
          "RecordIdentifierValueAsString",
          "TargetStores",
          "EventTime",
          "DeletionMode",
        ]),
      ),
    },
    input: Schemas_DeleteRecordRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

const getRecordOperation = () =>
  ({
    name: "GetRecord",
    method: "GET",
    path: "/FeatureGroup/:FeatureGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecordRequest.mapFields(
        FxStruct_pick(["FeatureGroupName"]),
      ),
      query: Schemas_GetRecordRequest.mapFields(
        FxStruct_pick([
          "RecordIdentifierValueAsString",
          "ExpirationTimeResponse",
          "FeatureNames",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          FeatureNames: "FeatureName",
        }),
      ),
    },
    input: Schemas_GetRecordRequest,
    output: Schemas_GetRecordResponseContent,
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorResourceNotFound,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

const listRecordsOperation = () =>
  ({
    name: "ListRecords",
    method: "POST",
    path: "/FeatureGroup/:FeatureGroupName/ListRecords",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecordsRequest.mapFields(
        FxStruct_pick(["FeatureGroupName"]),
      ),
      payload: Schemas_ListRecordsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "IncludeSoftDeletedRecords"]),
      ),
    },
    input: Schemas_ListRecordsRequest,
    output: Schemas_ListRecordsResponseContent,
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorResourceNotFound,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

const putRecordOperation = () =>
  ({
    name: "PutRecord",
    method: "PUT",
    path: "/FeatureGroup/:FeatureGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutRecordRequest.mapFields(
        FxStruct_pick(["FeatureGroupName"]),
      ),
      payload: Schemas_PutRecordRequest.mapFields(
        FxStruct_pick(["TargetStores", "Record", "TtlDuration"]),
      ),
    },
    input: Schemas_PutRecordRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

const updateRecordOperation = () =>
  ({
    name: "UpdateRecord",
    method: "POST",
    path: "/FeatureGroup/:FeatureGroupName/Record",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecordRequest.mapFields(
        FxStruct_pick(["FeatureGroupName"]),
      ),
      payload: Schemas_UpdateRecordRequest.mapFields(
        FxStruct_pick([
          "RecordIdentifierValueAsString",
          "TargetStores",
          "Features",
          "TtlDuration",
        ]),
      ),
    },
    input: Schemas_UpdateRecordRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      sageMakerFeatureStoreRuntimeErrorAccessForbidden,
      sageMakerFeatureStoreRuntimeErrorConflictException,
      sageMakerFeatureStoreRuntimeErrorInternalFailure,
      sageMakerFeatureStoreRuntimeErrorResourceNotFound,
      sageMakerFeatureStoreRuntimeErrorServiceUnavailable,
      sageMakerFeatureStoreRuntimeErrorValidationError,
    ],
  }) as const;

/** Retrieves a batch of Records from a FeatureGroup. */
export const makeBatchGetRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      batchGetRecordOperation(),
    ),
  );

/** Writes a batch of Records to one or more FeatureGroups. Use this API for bulk ingestion of records into the OnlineStore and OfflineStore. */
export const makeBatchWriteRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      batchWriteRecordOperation(),
    ),
  );

/** Deletes a Record from a FeatureGroup in the OnlineStore. Feature Store supports both SoftDelete and HardDelete. For SoftDelete (default), feature columns are set to null and the record is no longer retrievable by GetRecord or BatchGetRecord. For HardDelete, the complete Record is removed from the OnlineStore. In both cases, Feature Store appends the deleted record marker to the OfflineStore. The deleted record marker is a record with the same RecordIdentifer as the original, but with is_deleted value set to True, EventTime set to the delete input EventTime, and other feature values set to null. Success means AWS accepted the request. */
export const makeDeleteRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      deleteRecordOperation(),
    ),
  );

/** Use for OnlineStore serving from a FeatureStore. Only the latest records stored in the OnlineStore can be retrieved. If no Record with RecordIdentifierValue is found, then an empty result is returned. */
export const makeGetRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      getRecordOperation(),
    ),
  );

/** Lists the RecordIdentifier values of all records stored in a FeatureGroup's OnlineStore. This enables you to discover which records exist without retrieving the full record data. This call returns one page. Use listRecordsPages to read subsequent pages. */
export const makeListRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      listRecordsOperation(),
    ),
  );

/** The PutRecord API is used to ingest a list of Records into your feature group. Success means AWS accepted the request. */
export const makePutRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      putRecordOperation(),
    ),
  );

/** Updates one or more feature values for an existing record in the specified feature group. Features that you do not include in the request remain unchanged. You can update up to 100 features per call. Success means AWS accepted the request. */
export const makeUpdateRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sageMakerFeatureStoreRuntimeService)(
      updateRecordOperation(),
    ),
  );

/** The makeSageMakerFeatureStoreRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSageMakerFeatureStoreRuntimeClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      sageMakerFeatureStoreRuntimeService,
    );
    const bindOperationPages = aws.bindOperationPages(
      sageMakerFeatureStoreRuntimeService,
    );
    const listRecordsOperationDefinition = listRecordsOperation();
    return {
      /** Retrieves a batch of Records from a FeatureGroup. */
      batchGetRecord: bindOperation(batchGetRecordOperation()),
      /** Writes a batch of Records to one or more FeatureGroups. Use this API for bulk ingestion of records into the OnlineStore and OfflineStore. */
      batchWriteRecord: bindOperation(batchWriteRecordOperation()),
      /** Deletes a Record from a FeatureGroup in the OnlineStore. Feature Store supports both SoftDelete and HardDelete. For SoftDelete (default), feature columns are set to null and the record is no longer retrievable by GetRecord or BatchGetRecord. For HardDelete, the complete Record is removed from the OnlineStore. In both cases, Feature Store appends the deleted record marker to the OfflineStore. The deleted record marker is a record with the same RecordIdentifer as the original, but with is_deleted value set to True, EventTime set to the delete input EventTime, and other feature values set to null. Success means AWS accepted the request. */
      deleteRecord: bindOperation(deleteRecordOperation()),
      /** Use for OnlineStore serving from a FeatureStore. Only the latest records stored in the OnlineStore can be retrieved. If no Record with RecordIdentifierValue is found, then an empty result is returned. */
      getRecord: bindOperation(getRecordOperation()),
      /** Lists the RecordIdentifier values of all records stored in a FeatureGroup's OnlineStore. This enables you to discover which records exist without retrieving the full record data. This call returns one page. Use listRecordsPages to read subsequent pages. */
      listRecords: bindOperation(listRecordsOperationDefinition),
      /** The PutRecord API is used to ingest a list of Records into your feature group. Success means AWS accepted the request. */
      putRecord: bindOperation(putRecordOperation()),
      /** Updates one or more feature values for an existing record in the specified feature group. Features that you do not include in the request remain unchanged. You can update up to 100 features per call. Success means AWS accepted the request. */
      updateRecord: bindOperation(updateRecordOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecordsPages: bindOperationPages(listRecordsOperationDefinition),
    };
  });
