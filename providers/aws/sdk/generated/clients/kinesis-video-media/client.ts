import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  ClientLimitExceededException as Schemas_ClientLimitExceededException,
  ConnectionLimitExceededException as Schemas_ConnectionLimitExceededException,
  GetMediaInput as Schemas_GetMediaInput,
  GetMediaOutput as Schemas_GetMediaOutput,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidEndpointException as Schemas_InvalidEndpointException,
  NotAuthorizedException as Schemas_NotAuthorizedException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
} from "./schemas.js";

export const kinesisVideoMediaService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesisvideomedia#AWSAcuityInletService",
  version: "2017-09-30",
  protocol: "restJson1",
  signingName: "kinesisvideo",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kinesisvideo-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kinesisvideo-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kinesisvideo-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kinesisvideo-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kinesisvideo-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kinesisvideo-fips.{region}.api.amazonwebservices.eu",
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

const kinesisVideoMediaErrorClientLimitExceededException = {
  name: "ClientLimitExceededException",
  retryable: null,
  schema: Schemas_ClientLimitExceededException,
};

const kinesisVideoMediaErrorConnectionLimitExceededException = {
  name: "ConnectionLimitExceededException",
  retryable: null,
  schema: Schemas_ConnectionLimitExceededException,
};

const kinesisVideoMediaErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisVideoMediaErrorInvalidEndpointException = {
  name: "InvalidEndpointException",
  retryable: null,
  schema: Schemas_InvalidEndpointException,
};

const kinesisVideoMediaErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas_NotAuthorizedException,
};

const kinesisVideoMediaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const getMediaOperation = () =>
  ({
    name: "GetMedia",
    method: "POST",
    path: "/getMedia",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetMediaInput.mapFields(
        FxStruct_pick(["StreamName", "StartSelector", "StreamARN"]),
      ),
    },
    input: Schemas_GetMediaInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetMediaOutput.mapFields(FxStruct_pick(["ContentType"])).pipe(
          FxSchema_encodeKeys({
            ContentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      kinesisVideoMediaErrorClientLimitExceededException,
      kinesisVideoMediaErrorConnectionLimitExceededException,
      kinesisVideoMediaErrorInvalidArgumentException,
      kinesisVideoMediaErrorInvalidEndpointException,
      kinesisVideoMediaErrorNotAuthorizedException,
      kinesisVideoMediaErrorResourceNotFoundException,
    ],
  }) as const;

/** Use this API to retrieve media content from a Kinesis video stream. In the request, you identify the stream name or stream Amazon Resource Name (ARN), and the starting chunk. Kinesis Video Streams then returns a stream of chunks in order by fragment number. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetMedia = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(kinesisVideoMediaService)(getMediaOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { Payload: response.body }),
      ),
    ),
  );

/** The makeKinesisVideoMediaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisVideoMediaClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindStreamingOperation = aws.bindStreamingOperation(
      kinesisVideoMediaService,
    );
    return {
      /** Use this API to retrieve media content from a Kinesis video stream. In the request, you identify the stream name or stream Amazon Resource Name (ARN), and the starting chunk. Kinesis Video Streams then returns a stream of chunks in order by fragment number. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getMedia: FxFunction_flow(
        bindStreamingOperation(getMediaOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { Payload: response.body }),
        ),
      ),
    };
  },
);
