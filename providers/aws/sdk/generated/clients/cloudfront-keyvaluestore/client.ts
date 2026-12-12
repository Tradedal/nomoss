import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  DeleteKeyRequest as Schemas_DeleteKeyRequest,
  DeleteKeyResponseContent as Schemas_DeleteKeyResponseContent,
  DescribeKeyValueStoreRequest as Schemas_DescribeKeyValueStoreRequest,
  DescribeKeyValueStoreResponseContent as Schemas_DescribeKeyValueStoreResponseContent,
  GetKeyRequest as Schemas_GetKeyRequest,
  GetKeyResponseContent as Schemas_GetKeyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListKeysRequest as Schemas_ListKeysRequest,
  ListKeysResponseContent as Schemas_ListKeysResponseContent,
  PutKeyRequest as Schemas_PutKeyRequest,
  PutKeyResponseContent as Schemas_PutKeyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  UpdateKeysRequest as Schemas_UpdateKeysRequest,
  UpdateKeysResponseContent as Schemas_UpdateKeysResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const cloudFrontKeyValueStoreService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudfrontkeyvaluestore#CloudFrontKeyValueStore",
  version: "2022-07-26",
  protocol: "restJson1",
  signingName: "cloudfront-keyvaluestore",
  routes: {
    standard: [],
    fips: [],
    dualStack: [],
    fipsDualStack: [],
    custom: [],
  },
};

const cloudFrontKeyValueStoreErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const cloudFrontKeyValueStoreErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const cloudFrontKeyValueStoreErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const cloudFrontKeyValueStoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cloudFrontKeyValueStoreErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const cloudFrontKeyValueStoreErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const deleteKeyOperation = () =>
  ({
    name: "DeleteKey",
    method: "DELETE",
    path: "/key-value-stores/:KvsARN/keys/:Key",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteKeyRequest.mapFields(
        FxStruct_pick(["KvsARN", "Key"]),
      ),
      headers: Schemas_DeleteKeyRequest.mapFields(
        FxStruct_pick(["IfMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    input: Schemas_DeleteKeyRequest,
    output: Schemas_DeleteKeyResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
      cloudFrontKeyValueStoreErrorServiceQuotaExceededException,
      cloudFrontKeyValueStoreErrorValidationException,
    ],
  }) as const;

const describeKeyValueStoreOperation = () =>
  ({
    name: "DescribeKeyValueStore",
    method: "GET",
    path: "/key-value-stores/:KvsARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeKeyValueStoreRequest.mapFields(
        FxStruct_pick(["KvsARN"]),
      ),
    },
    input: Schemas_DescribeKeyValueStoreRequest,
    output: Schemas_DescribeKeyValueStoreResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
    ],
  }) as const;

const getKeyOperation = () =>
  ({
    name: "GetKey",
    method: "GET",
    path: "/key-value-stores/:KvsARN/keys/:Key",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetKeyRequest.mapFields(FxStruct_pick(["KvsARN", "Key"])),
    },
    input: Schemas_GetKeyRequest,
    output: Schemas_GetKeyResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
    ],
  }) as const;

const listKeysOperation = () =>
  ({
    name: "ListKeys",
    method: "GET",
    path: "/key-value-stores/:KvsARN/keys",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListKeysRequest.mapFields(FxStruct_pick(["KvsARN"])),
      query: Schemas_ListKeysRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListKeysRequest,
    output: Schemas_ListKeysResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
      cloudFrontKeyValueStoreErrorValidationException,
    ],
  }) as const;

const putKeyOperation = () =>
  ({
    name: "PutKey",
    method: "PUT",
    path: "/key-value-stores/:KvsARN/keys/:Key",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutKeyRequest.mapFields(FxStruct_pick(["KvsARN", "Key"])),
      headers: Schemas_PutKeyRequest.mapFields(FxStruct_pick(["IfMatch"])).pipe(
        FxSchema_encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: Schemas_PutKeyRequest.mapFields(FxStruct_pick(["Value"])),
    },
    input: Schemas_PutKeyRequest,
    output: Schemas_PutKeyResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
      cloudFrontKeyValueStoreErrorServiceQuotaExceededException,
      cloudFrontKeyValueStoreErrorValidationException,
    ],
  }) as const;

const updateKeysOperation = () =>
  ({
    name: "UpdateKeys",
    method: "POST",
    path: "/key-value-stores/:KvsARN/keys",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateKeysRequest.mapFields(FxStruct_pick(["KvsARN"])),
      headers: Schemas_UpdateKeysRequest.mapFields(
        FxStruct_pick(["IfMatch"]),
      ).pipe(
        FxSchema_encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: Schemas_UpdateKeysRequest.mapFields(
        FxStruct_pick(["Puts", "Deletes"]),
      ),
    },
    input: Schemas_UpdateKeysRequest,
    output: Schemas_UpdateKeysResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
      cloudFrontKeyValueStoreErrorServiceQuotaExceededException,
      cloudFrontKeyValueStoreErrorValidationException,
    ],
  }) as const;

/** Deletes the key value pair specified by the key. */
export const makeDeleteKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(deleteKeyOperation()),
  );

/** Returns metadata information about Key Value Store. */
export const makeDescribeKeyValueStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(
      describeKeyValueStoreOperation(),
    ),
  );

/** Returns a key value pair. */
export const makeGetKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(getKeyOperation()),
  );

/** Returns a list of key value pairs. This call returns one page. Use listKeysPages to read subsequent pages. */
export const makeListKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(listKeysOperation()),
  );

/** Creates a new key value pair or replaces the value of an existing key. */
export const makePutKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(putKeyOperation()),
  );

/** Puts or Deletes multiple key value pairs in a single, all-or-nothing operation. */
export const makeUpdateKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(updateKeysOperation()),
  );

/** The makeCloudFrontKeyValueStoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFrontKeyValueStoreClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudFrontKeyValueStoreService);
    const bindOperationPages = aws.bindOperationPages(
      cloudFrontKeyValueStoreService,
    );
    const listKeysOperationDefinition = listKeysOperation();
    return {
      /** Deletes the key value pair specified by the key. */
      deleteKey: bindOperation(deleteKeyOperation()),
      /** Returns metadata information about Key Value Store. */
      describeKeyValueStore: bindOperation(describeKeyValueStoreOperation()),
      /** Returns a key value pair. */
      getKey: bindOperation(getKeyOperation()),
      /** Returns a list of key value pairs. This call returns one page. Use listKeysPages to read subsequent pages. */
      listKeys: bindOperation(listKeysOperationDefinition),
      /** Creates a new key value pair or replaces the value of an existing key. */
      putKey: bindOperation(putKeyOperation()),
      /** Puts or Deletes multiple key value pairs in a single, all-or-nothing operation. */
      updateKeys: bindOperation(updateKeysOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeysPages: bindOperationPages(listKeysOperationDefinition),
    };
  },
);
