import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
  Uint8Array as FxSchema_Uint8Array,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  ContainerNotFoundException as Schemas_ContainerNotFoundException,
  DeleteObjectRequest as Schemas_DeleteObjectRequest,
  DescribeObjectRequest as Schemas_DescribeObjectRequest,
  GetObjectRequest as Schemas_GetObjectRequest,
  GetObjectResponse as Schemas_GetObjectResponse,
  InternalServerError as Schemas_InternalServerError,
  ListItemsRequest as Schemas_ListItemsRequest,
  ListItemsResponseContent as Schemas_ListItemsResponseContent,
  ObjectNotFoundException as Schemas_ObjectNotFoundException,
  PutObjectRequest as Schemas_PutObjectRequest,
  PutObjectResponseContent as Schemas_PutObjectResponseContent,
  RequestedRangeNotSatisfiableException as Schemas_RequestedRangeNotSatisfiableException,
} from "./schemas.js";

export const mediaStoreDataService: AwsServiceDefinition = {
  service: "com.amazonaws.mediastoredata#MediaStoreObject_20170901",
  version: "2017-09-01",
  protocol: "restJson1",
  signingName: "mediastore",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.mediastore.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.mediastore.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.mediastore.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.mediastore.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.mediastore.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.mediastore.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.mediastore-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.mediastore-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.mediastore-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.mediastore-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.mediastore-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.mediastore-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.mediastore.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.mediastore.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.mediastore.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.mediastore.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.mediastore.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.mediastore.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data.mediastore-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data.mediastore-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data.mediastore-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data.mediastore-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data.mediastore-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data.mediastore-fips.{region}.api.amazonwebservices.eu",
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

const mediaStoreDataErrorContainerNotFoundException = {
  name: "ContainerNotFoundException",
  retryable: null,
  schema: Schemas_ContainerNotFoundException,
};

const mediaStoreDataErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const mediaStoreDataErrorObjectNotFoundException = {
  name: "ObjectNotFoundException",
  retryable: null,
  schema: Schemas_ObjectNotFoundException,
};

const mediaStoreDataErrorRequestedRangeNotSatisfiableException = {
  name: "RequestedRangeNotSatisfiableException",
  retryable: null,
  schema: Schemas_RequestedRangeNotSatisfiableException,
};

const deleteObjectOperation = () =>
  ({
    name: "DeleteObject",
    method: "DELETE",
    path: "/{Path+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteObjectRequest.mapFields(FxStruct_pick(["Path"])),
    },
    input: Schemas_DeleteObjectRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaStoreDataErrorContainerNotFoundException,
      mediaStoreDataErrorInternalServerError,
      mediaStoreDataErrorObjectNotFoundException,
    ],
  }) as const;

const describeObjectOperation = () =>
  ({
    name: "DescribeObject",
    method: "HEAD",
    path: "/{Path+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeObjectRequest.mapFields(FxStruct_pick(["Path"])),
    },
    input: Schemas_DescribeObjectRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mediaStoreDataErrorContainerNotFoundException,
      mediaStoreDataErrorInternalServerError,
      mediaStoreDataErrorObjectNotFoundException,
    ],
  }) as const;

const getObjectOperation = () =>
  ({
    name: "GetObject",
    method: "GET",
    path: "/{Path+}",
    rest: {
      status: 200,
      responseCode: "StatusCode",
    },
    requestFields: {
      params: Schemas_GetObjectRequest.mapFields(FxStruct_pick(["Path"])),
      headers: Schemas_GetObjectRequest.mapFields(FxStruct_pick(["Range"])),
    },
    input: Schemas_GetObjectRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetObjectResponse.mapFields(
          FxStruct_pick([
            "CacheControl",
            "ContentRange",
            "ContentLength",
            "ContentType",
            "ETag",
            "LastModified",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            CacheControl: "cache-control",
            ContentRange: "content-range",
            ContentLength: "content-length",
            ContentType: "content-type",
            ETag: "etag",
            LastModified: "last-modified",
          }),
        ),
      ),
    ),
    errors: [
      mediaStoreDataErrorContainerNotFoundException,
      mediaStoreDataErrorInternalServerError,
      mediaStoreDataErrorObjectNotFoundException,
      mediaStoreDataErrorRequestedRangeNotSatisfiableException,
    ],
  }) as const;

const listItemsOperation = () =>
  ({
    name: "ListItems",
    method: "GET",
    path: "/",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListItemsRequest.mapFields(
        FxStruct_pick(["Path", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListItemsRequest,
    output: Schemas_ListItemsResponseContent,
    errors: [
      mediaStoreDataErrorContainerNotFoundException,
      mediaStoreDataErrorInternalServerError,
    ],
  }) as const;

const putObjectOperation = () =>
  ({
    name: "PutObject",
    unsignedPayload: true,
    method: "PUT",
    path: "/{Path+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutObjectRequest.mapFields(FxStruct_pick(["Path"])),
      headers: Schemas_PutObjectRequest.mapFields(
        FxStruct_pick([
          "ContentType",
          "StorageClass",
          "CacheControl",
          "UploadAvailability",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ContentType: "Content-Type",
          StorageClass: "x-amz-storage-class",
          CacheControl: "Cache-Control",
          UploadAvailability: "x-amz-upload-availability",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PutObjectRequest.mapFields(
          FxStruct_assign({ Body: FxSchema_Uint8Array }),
        ),
        (value) => value.Body,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "Body",
        input: Schemas_PutObjectRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_PutObjectRequest,
    output: Schemas_PutObjectResponseContent,
    errors: [
      mediaStoreDataErrorContainerNotFoundException,
      mediaStoreDataErrorInternalServerError,
    ],
  }) as const;

/** Deletes an object at the specified path. Success means AWS accepted the request. */
export const makeDeleteObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreDataService)(deleteObjectOperation()),
  );

/** Gets the headers for an object at the specified path. Success means AWS accepted the request. */
export const makeDescribeObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreDataService)(describeObjectOperation()),
  );

/** Downloads the object at the specified path. If the object’s upload availability is set to streaming, AWS Elemental MediaStore downloads the object even if it’s still uploading the object. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetObject = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(mediaStoreDataService)(getObjectOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { Body: response.body }),
      ),
    ),
  );

/** Provides a list of metadata entries about folders and objects in the specified folder. This call returns one page. Use listItemsPages to read subsequent pages. */
export const makeListItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreDataService)(listItemsOperation()),
  );

/** Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability. */
export const makePutObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaStoreDataService)(putObjectOperation()),
  );

/** The makeMediaStoreDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaStoreDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaStoreDataService);
    const bindStreamingOperation = aws.bindStreamingOperation(
      mediaStoreDataService,
    );
    const bindOperationPages = aws.bindOperationPages(mediaStoreDataService);
    const listItemsOperationDefinition = listItemsOperation();
    return {
      /** Deletes an object at the specified path. Success means AWS accepted the request. */
      deleteObject: bindOperation(deleteObjectOperation()),
      /** Gets the headers for an object at the specified path. Success means AWS accepted the request. */
      describeObject: bindOperation(describeObjectOperation()),
      /** Downloads the object at the specified path. If the object’s upload availability is set to streaming, AWS Elemental MediaStore downloads the object even if it’s still uploading the object. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getObject: FxFunction_flow(
        bindStreamingOperation(getObjectOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { Body: response.body }),
        ),
      ),
      /** Provides a list of metadata entries about folders and objects in the specified folder. This call returns one page. Use listItemsPages to read subsequent pages. */
      listItems: bindOperation(listItemsOperationDefinition),
      /** Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability. */
      putObject: bindOperation(putObjectOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listItemsPages: bindOperationPages(listItemsOperationDefinition),
    };
  },
);
