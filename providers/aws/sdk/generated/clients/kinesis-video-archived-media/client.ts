import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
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
  GetClipInput as Schemas_GetClipInput,
  GetClipOutput as Schemas_GetClipOutput,
  GetDASHStreamingSessionURLInput as Schemas_GetDASHStreamingSessionURLInput,
  GetDASHStreamingSessionURLResponseContent as Schemas_GetDASHStreamingSessionURLResponseContent,
  GetHLSStreamingSessionURLInput as Schemas_GetHLSStreamingSessionURLInput,
  GetHLSStreamingSessionURLResponseContent as Schemas_GetHLSStreamingSessionURLResponseContent,
  GetImagesInput as Schemas_GetImagesInput,
  GetImagesResponseContent as Schemas_GetImagesResponseContent,
  GetMediaForFragmentListInput as Schemas_GetMediaForFragmentListInput,
  GetMediaForFragmentListOutput as Schemas_GetMediaForFragmentListOutput,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidCodecPrivateDataException as Schemas_InvalidCodecPrivateDataException,
  InvalidMediaFrameException as Schemas_InvalidMediaFrameException,
  ListFragmentsInput as Schemas_ListFragmentsInput,
  ListFragmentsResponseContent as Schemas_ListFragmentsResponseContent,
  MissingCodecPrivateDataException as Schemas_MissingCodecPrivateDataException,
  NoDataRetentionException as Schemas_NoDataRetentionException,
  NotAuthorizedException as Schemas_NotAuthorizedException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  UnsupportedStreamMediaTypeException as Schemas_UnsupportedStreamMediaTypeException,
} from "./schemas.js";

export const kinesisVideoArchivedMediaService: AwsServiceDefinition = {
  service: "com.amazonaws.kinesisvideoarchivedmedia#AWSAcuityReader",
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

const kinesisVideoArchivedMediaErrorClientLimitExceededException = {
  name: "ClientLimitExceededException",
  retryable: null,
  schema: Schemas_ClientLimitExceededException,
};

const kinesisVideoArchivedMediaErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const kinesisVideoArchivedMediaErrorInvalidCodecPrivateDataException = {
  name: "InvalidCodecPrivateDataException",
  retryable: null,
  schema: Schemas_InvalidCodecPrivateDataException,
};

const kinesisVideoArchivedMediaErrorInvalidMediaFrameException = {
  name: "InvalidMediaFrameException",
  retryable: null,
  schema: Schemas_InvalidMediaFrameException,
};

const kinesisVideoArchivedMediaErrorMissingCodecPrivateDataException = {
  name: "MissingCodecPrivateDataException",
  retryable: null,
  schema: Schemas_MissingCodecPrivateDataException,
};

const kinesisVideoArchivedMediaErrorNoDataRetentionException = {
  name: "NoDataRetentionException",
  retryable: null,
  schema: Schemas_NoDataRetentionException,
};

const kinesisVideoArchivedMediaErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas_NotAuthorizedException,
};

const kinesisVideoArchivedMediaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kinesisVideoArchivedMediaErrorUnsupportedStreamMediaTypeException = {
  name: "UnsupportedStreamMediaTypeException",
  retryable: null,
  schema: Schemas_UnsupportedStreamMediaTypeException,
};

const getClipOperation = () =>
  ({
    name: "GetClip",
    method: "POST",
    path: "/getClip",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetClipInput.mapFields(
        FxStruct_pick(["StreamName", "ClipFragmentSelector", "StreamARN"]),
      ),
    },
    input: Schemas_GetClipInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetClipOutput.mapFields(FxStruct_pick(["ContentType"])).pipe(
          FxSchema_encodeKeys({
            ContentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      kinesisVideoArchivedMediaErrorClientLimitExceededException,
      kinesisVideoArchivedMediaErrorInvalidArgumentException,
      kinesisVideoArchivedMediaErrorInvalidCodecPrivateDataException,
      kinesisVideoArchivedMediaErrorInvalidMediaFrameException,
      kinesisVideoArchivedMediaErrorMissingCodecPrivateDataException,
      kinesisVideoArchivedMediaErrorNoDataRetentionException,
      kinesisVideoArchivedMediaErrorNotAuthorizedException,
      kinesisVideoArchivedMediaErrorResourceNotFoundException,
      kinesisVideoArchivedMediaErrorUnsupportedStreamMediaTypeException,
    ],
  }) as const;

const getDASHStreamingSessionURLOperation = () =>
  ({
    name: "GetDASHStreamingSessionURL",
    method: "POST",
    path: "/getDASHStreamingSessionURL",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDASHStreamingSessionURLInput.mapFields(
        FxStruct_pick([
          "DisplayFragmentNumber",
          "StreamName",
          "DisplayFragmentTimestamp",
          "DASHFragmentSelector",
          "Expires",
          "StreamARN",
          "MaxManifestFragmentResults",
          "PlaybackMode",
        ]),
      ),
    },
    input: Schemas_GetDASHStreamingSessionURLInput,
    output: Schemas_GetDASHStreamingSessionURLResponseContent,
    errors: [
      kinesisVideoArchivedMediaErrorClientLimitExceededException,
      kinesisVideoArchivedMediaErrorInvalidArgumentException,
      kinesisVideoArchivedMediaErrorInvalidCodecPrivateDataException,
      kinesisVideoArchivedMediaErrorMissingCodecPrivateDataException,
      kinesisVideoArchivedMediaErrorNoDataRetentionException,
      kinesisVideoArchivedMediaErrorNotAuthorizedException,
      kinesisVideoArchivedMediaErrorResourceNotFoundException,
      kinesisVideoArchivedMediaErrorUnsupportedStreamMediaTypeException,
    ],
  }) as const;

const getHLSStreamingSessionURLOperation = () =>
  ({
    name: "GetHLSStreamingSessionURL",
    method: "POST",
    path: "/getHLSStreamingSessionURL",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetHLSStreamingSessionURLInput.mapFields(
        FxStruct_pick([
          "MaxMediaPlaylistFragmentResults",
          "StreamName",
          "DisplayFragmentTimestamp",
          "HLSFragmentSelector",
          "ContainerFormat",
          "Expires",
          "StreamARN",
          "DiscontinuityMode",
          "PlaybackMode",
        ]),
      ),
    },
    input: Schemas_GetHLSStreamingSessionURLInput,
    output: Schemas_GetHLSStreamingSessionURLResponseContent,
    errors: [
      kinesisVideoArchivedMediaErrorClientLimitExceededException,
      kinesisVideoArchivedMediaErrorInvalidArgumentException,
      kinesisVideoArchivedMediaErrorInvalidCodecPrivateDataException,
      kinesisVideoArchivedMediaErrorMissingCodecPrivateDataException,
      kinesisVideoArchivedMediaErrorNoDataRetentionException,
      kinesisVideoArchivedMediaErrorNotAuthorizedException,
      kinesisVideoArchivedMediaErrorResourceNotFoundException,
      kinesisVideoArchivedMediaErrorUnsupportedStreamMediaTypeException,
    ],
  }) as const;

const getImagesOperation = () =>
  ({
    name: "GetImages",
    method: "POST",
    path: "/getImages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetImagesInput.mapFields(
        FxStruct_pick([
          "StreamName",
          "Format",
          "FormatConfig",
          "WidthPixels",
          "NextToken",
          "StartTimestamp",
          "MaxResults",
          "EndTimestamp",
          "StreamARN",
          "SamplingInterval",
          "HeightPixels",
          "ImageSelectorType",
        ]),
      ),
    },
    input: Schemas_GetImagesInput,
    output: Schemas_GetImagesResponseContent,
    errors: [
      kinesisVideoArchivedMediaErrorClientLimitExceededException,
      kinesisVideoArchivedMediaErrorInvalidArgumentException,
      kinesisVideoArchivedMediaErrorNoDataRetentionException,
      kinesisVideoArchivedMediaErrorNotAuthorizedException,
      kinesisVideoArchivedMediaErrorResourceNotFoundException,
    ],
  }) as const;

const getMediaForFragmentListOperation = () =>
  ({
    name: "GetMediaForFragmentList",
    method: "POST",
    path: "/getMediaForFragmentList",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetMediaForFragmentListInput.mapFields(
        FxStruct_pick(["StreamName", "Fragments", "StreamARN"]),
      ),
    },
    input: Schemas_GetMediaForFragmentListInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetMediaForFragmentListOutput.mapFields(
          FxStruct_pick(["ContentType"]),
        ).pipe(
          FxSchema_encodeKeys({
            ContentType: "content-type",
          }),
        ),
      ),
    ),
    errors: [
      kinesisVideoArchivedMediaErrorClientLimitExceededException,
      kinesisVideoArchivedMediaErrorInvalidArgumentException,
      kinesisVideoArchivedMediaErrorNotAuthorizedException,
      kinesisVideoArchivedMediaErrorResourceNotFoundException,
    ],
  }) as const;

const listFragmentsOperation = () =>
  ({
    name: "ListFragments",
    method: "POST",
    path: "/listFragments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFragmentsInput.mapFields(
        FxStruct_pick([
          "StreamName",
          "NextToken",
          "MaxResults",
          "FragmentSelector",
          "StreamARN",
        ]),
      ),
    },
    input: Schemas_ListFragmentsInput,
    output: Schemas_ListFragmentsResponseContent,
    errors: [
      kinesisVideoArchivedMediaErrorClientLimitExceededException,
      kinesisVideoArchivedMediaErrorInvalidArgumentException,
      kinesisVideoArchivedMediaErrorNotAuthorizedException,
      kinesisVideoArchivedMediaErrorResourceNotFoundException,
    ],
  }) as const;

/** Downloads an MP4 file (clip) containing the archived, on-demand media from the specified video stream over the specified time range. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetClip = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(kinesisVideoArchivedMediaService)(
        getClipOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { Payload: response.body }),
      ),
    ),
  );

/** Retrieves an MPEG Dynamic Adaptive Streaming over HTTP (DASH) URL for the stream. You can then open the URL in a media player to view the stream contents. */
export const makeGetDASHStreamingSessionURL = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoArchivedMediaService)(
      getDASHStreamingSessionURLOperation(),
    ),
  );

/** Retrieves an HTTP Live Streaming (HLS) URL for the stream. You can then open the URL in a browser or media player to view the stream contents. */
export const makeGetHLSStreamingSessionURL = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoArchivedMediaService)(
      getHLSStreamingSessionURLOperation(),
    ),
  );

/** Retrieves a list of images corresponding to each timestamp for a given time range, sampling interval, and image format configuration. This call returns one page. Use getImagesPages to read subsequent pages. */
export const makeGetImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoArchivedMediaService)(getImagesOperation()),
  );

/** Gets media for a list of fragments (specified by fragment number) from the archived data in an Amazon Kinesis video stream. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetMediaForFragmentList = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(kinesisVideoArchivedMediaService)(
        getMediaForFragmentListOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { Payload: response.body }),
      ),
    ),
  );

/** Returns a list of Fragment objects from the specified stream and timestamp range within the archived data. This call returns one page. Use listFragmentsPages to read subsequent pages. */
export const makeListFragments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kinesisVideoArchivedMediaService)(
      listFragmentsOperation(),
    ),
  );

/** The makeKinesisVideoArchivedMediaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKinesisVideoArchivedMediaClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindStreamingOperation = aws.bindStreamingOperation(
      kinesisVideoArchivedMediaService,
    );
    const bindOperation = aws.bindOperation(kinesisVideoArchivedMediaService);
    const bindOperationPages = aws.bindOperationPages(
      kinesisVideoArchivedMediaService,
    );
    const getImagesOperationDefinition = getImagesOperation();
    const listFragmentsOperationDefinition = listFragmentsOperation();
    return {
      /** Downloads an MP4 file (clip) containing the archived, on-demand media from the specified video stream over the specified time range. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getClip: FxFunction_flow(
        bindStreamingOperation(getClipOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { Payload: response.body }),
        ),
      ),
      /** Retrieves an MPEG Dynamic Adaptive Streaming over HTTP (DASH) URL for the stream. You can then open the URL in a media player to view the stream contents. */
      getDASHStreamingSessionURL: bindOperation(
        getDASHStreamingSessionURLOperation(),
      ),
      /** Retrieves an HTTP Live Streaming (HLS) URL for the stream. You can then open the URL in a browser or media player to view the stream contents. */
      getHLSStreamingSessionURL: bindOperation(
        getHLSStreamingSessionURLOperation(),
      ),
      /** Retrieves a list of images corresponding to each timestamp for a given time range, sampling interval, and image format configuration. This call returns one page. Use getImagesPages to read subsequent pages. */
      getImages: bindOperation(getImagesOperationDefinition),
      /** Gets media for a list of fragments (specified by fragment number) from the archived data in an Amazon Kinesis video stream. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getMediaForFragmentList: FxFunction_flow(
        bindStreamingOperation(getMediaForFragmentListOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { Payload: response.body }),
        ),
      ),
      /** Returns a list of Fragment objects from the specified stream and timestamp range within the archived data. This call returns one page. Use listFragmentsPages to read subsequent pages. */
      listFragments: bindOperation(listFragmentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getImagesPages: bindOperationPages(getImagesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFragmentsPages: bindOperationPages(listFragmentsOperationDefinition),
    };
  },
);
