import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  DeleteKeyRequest,
  DeleteKeyResponseContent,
  DescribeKeyValueStoreRequest,
  DescribeKeyValueStoreResponseContent,
  GetKeyRequest,
  GetKeyResponseContent,
  InternalServerException,
  ListKeysRequest,
  ListKeysResponseContent,
  PutKeyRequest,
  PutKeyResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  UpdateKeysRequest,
  UpdateKeysResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const cloudFrontKeyValueStoreErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const cloudFrontKeyValueStoreErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const cloudFrontKeyValueStoreErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const cloudFrontKeyValueStoreErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const cloudFrontKeyValueStoreErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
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
      params: DeleteKeyRequest.mapFields(pick(["KvsARN", "Key"])),
      headers: DeleteKeyRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
    },
    input: DeleteKeyRequest,
    output: DeleteKeyResponseContent,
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
      params: DescribeKeyValueStoreRequest.mapFields(pick(["KvsARN"])),
    },
    input: DescribeKeyValueStoreRequest,
    output: DescribeKeyValueStoreResponseContent,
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
      params: GetKeyRequest.mapFields(pick(["KvsARN", "Key"])),
    },
    input: GetKeyRequest,
    output: GetKeyResponseContent,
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
      params: ListKeysRequest.mapFields(pick(["KvsARN"])),
      query: ListKeysRequest.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListKeysRequest,
    output: ListKeysResponseContent,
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
      params: PutKeyRequest.mapFields(pick(["KvsARN", "Key"])),
      headers: PutKeyRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: PutKeyRequest.mapFields(pick(["Value"])),
    },
    input: PutKeyRequest,
    output: PutKeyResponseContent,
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
      params: UpdateKeysRequest.mapFields(pick(["KvsARN"])),
      headers: UpdateKeysRequest.mapFields(pick(["IfMatch"])).pipe(
        encodeKeys({
          IfMatch: "If-Match",
        }),
      ),
      payload: UpdateKeysRequest.mapFields(pick(["Puts", "Deletes"])),
    },
    input: UpdateKeysRequest,
    output: UpdateKeysResponseContent,
    errors: [
      cloudFrontKeyValueStoreErrorAccessDeniedException,
      cloudFrontKeyValueStoreErrorConflictException,
      cloudFrontKeyValueStoreErrorInternalServerException,
      cloudFrontKeyValueStoreErrorResourceNotFoundException,
      cloudFrontKeyValueStoreErrorServiceQuotaExceededException,
      cloudFrontKeyValueStoreErrorValidationException,
    ],
  }) as const;

/** Deletes the key-value pair specified by the key. */
export const makeDeleteKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(deleteKeyOperation()),
  );

/** Returns metadata information about the key value store. */
export const makeDescribeKeyValueStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(
      describeKeyValueStoreOperation(),
    ),
  );

/** Returns a key-value pair. */
export const makeGetKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(getKeyOperation()),
  );

/** Returns a list of key-value pairs. This call returns one page. Use listKeysPages to read subsequent pages. */
export const makeListKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(listKeysOperation()),
  );

/** Creates a new key-value pair or replaces the value of an existing key. */
export const makePutKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(putKeyOperation()),
  );

/** Puts or deletes multiple key-value pairs in a single, all-or-nothing operation. */
export const makeUpdateKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFrontKeyValueStoreService)(updateKeysOperation()),
  );

/** The makeCloudFrontKeyValueStoreClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFrontKeyValueStoreClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudFrontKeyValueStoreService);
    const bindOperationPages = aws.bindOperationPages(
      cloudFrontKeyValueStoreService,
    );
    const listKeysOperationDefinition = listKeysOperation();
    return {
      /** Deletes the key-value pair specified by the key. */
      deleteKey: bindOperation(deleteKeyOperation()),
      /** Returns metadata information about the key value store. */
      describeKeyValueStore: bindOperation(describeKeyValueStoreOperation()),
      /** Returns a key-value pair. */
      getKey: bindOperation(getKeyOperation()),
      /** Returns a list of key-value pairs. This call returns one page. Use listKeysPages to read subsequent pages. */
      listKeys: bindOperation(listKeysOperationDefinition),
      /** Creates a new key-value pair or replaces the value of an existing key. */
      putKey: bindOperation(putKeyOperation()),
      /** Puts or deletes multiple key-value pairs in a single, all-or-nothing operation. */
      updateKeys: bindOperation(updateKeysOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeysPages: bindOperationPages(listKeysOperationDefinition),
    };
  },
);
