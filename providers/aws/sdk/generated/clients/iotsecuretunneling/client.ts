import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CloseTunnelRequest as Schemas_CloseTunnelRequest,
  DescribeTunnelRequest as Schemas_DescribeTunnelRequest,
  DescribeTunnelResponse as Schemas_DescribeTunnelResponse,
  LimitExceededException as Schemas_LimitExceededException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTunnelsRequest as Schemas_ListTunnelsRequest,
  ListTunnelsResponse as Schemas_ListTunnelsResponse,
  OpenTunnelRequest as Schemas_OpenTunnelRequest,
  OpenTunnelResponse as Schemas_OpenTunnelResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RotateTunnelAccessTokenRequest as Schemas_RotateTunnelAccessTokenRequest,
  RotateTunnelAccessTokenResponse as Schemas_RotateTunnelAccessTokenResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
} from "./schemas.js";

export const ioTSecureTunnelingService: AwsServiceDefinition = {
  service: "com.amazonaws.iotsecuretunneling#IoTSecuredTunneling",
  version: "2018-10-05",
  protocol: "awsJson1_1",
  signingName: "IoTSecuredTunneling",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.tunneling.iot.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.tunneling.iot.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.tunneling.iot.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.tunneling.iot.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.tunneling.iot.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.tunneling.iot.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.tunneling.iot-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.tunneling.iot-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.tunneling.iot-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.tunneling.iot-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.tunneling.iot-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.tunneling.iot-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iot-tunneling.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iot-tunneling.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.tunneling.iot.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.tunneling.iot.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.tunneling.iot.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.tunneling.iot.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.iot-tunneling-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.iot-tunneling-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.tunneling.iot-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.tunneling.iot-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.tunneling.iot-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.tunneling.iot-fips.{region}.api.amazonwebservices.eu",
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

const ioTSecureTunnelingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTSecureTunnelingErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const closeTunnelOperation = () =>
  ({
    name: "CloseTunnel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.CloseTunnel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CloseTunnelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CloseTunnelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ioTSecureTunnelingErrorResourceNotFoundException],
  }) as const;

const describeTunnelOperation = () =>
  ({
    name: "DescribeTunnel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.DescribeTunnel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTunnelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTunnelRequest,
    output: Schemas_DescribeTunnelResponse,
    errors: [ioTSecureTunnelingErrorResourceNotFoundException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [ioTSecureTunnelingErrorResourceNotFoundException],
  }) as const;

const listTunnelsOperation = () =>
  ({
    name: "ListTunnels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.ListTunnels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTunnelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTunnelsRequest,
    output: Schemas_ListTunnelsResponse,
    errors: [],
  }) as const;

const openTunnelOperation = () =>
  ({
    name: "OpenTunnel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.OpenTunnel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_OpenTunnelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_OpenTunnelRequest,
    output: Schemas_OpenTunnelResponse,
    errors: [ioTSecureTunnelingErrorLimitExceededException],
  }) as const;

const rotateTunnelAccessTokenOperation = () =>
  ({
    name: "RotateTunnelAccessToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.RotateTunnelAccessToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RotateTunnelAccessTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RotateTunnelAccessTokenRequest,
    output: Schemas_RotateTunnelAccessTokenResponse,
    errors: [ioTSecureTunnelingErrorResourceNotFoundException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ioTSecureTunnelingErrorResourceNotFoundException],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTSecuredTunneling.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [ioTSecureTunnelingErrorResourceNotFoundException],
  }) as const;

/** Closes a tunnel identified by the unique tunnel id. When a CloseTunnel request is received, we close the WebSocket connections between the client and proxy server so no data can be transmitted. Success means AWS accepted the request. */
export const makeCloseTunnel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(closeTunnelOperation()),
  );

/** Gets information about a tunnel identified by the unique tunnel id. */
export const makeDescribeTunnel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(describeTunnelOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(
      listTagsForResourceOperation(),
    ),
  );

/** List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in descending order, newer tunnels will be listed before older tunnels. This call returns one page. Use listTunnelsPages to read subsequent pages. */
export const makeListTunnels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(listTunnelsOperation()),
  );

/** Creates a new tunnel, and returns two client access tokens for clients to use to connect to the IoT Secure Tunneling proxy server. */
export const makeOpenTunnel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(openTunnelOperation()),
  );

/** Revokes the current client access token (CAT) and returns new CAT for clients to use when reconnecting to secure tunneling to access the same tunnel. */
export const makeRotateTunnelAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(
      rotateTunnelAccessTokenOperation(),
    ),
  );

/** A resource tag. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTSecureTunnelingService)(untagResourceOperation()),
  );

/** The makeIoTSecureTunnelingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTSecureTunnelingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTSecureTunnelingService);
    const bindOperationPages = aws.bindOperationPages(
      ioTSecureTunnelingService,
    );
    const listTunnelsOperationDefinition = listTunnelsOperation();
    return {
      /** Closes a tunnel identified by the unique tunnel id. When a CloseTunnel request is received, we close the WebSocket connections between the client and proxy server so no data can be transmitted. Success means AWS accepted the request. */
      closeTunnel: bindOperation(closeTunnelOperation()),
      /** Gets information about a tunnel identified by the unique tunnel id. */
      describeTunnel: bindOperation(describeTunnelOperation()),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in descending order, newer tunnels will be listed before older tunnels. This call returns one page. Use listTunnelsPages to read subsequent pages. */
      listTunnels: bindOperation(listTunnelsOperationDefinition),
      /** Creates a new tunnel, and returns two client access tokens for clients to use to connect to the IoT Secure Tunneling proxy server. */
      openTunnel: bindOperation(openTunnelOperation()),
      /** Revokes the current client access token (CAT) and returns new CAT for clients to use when reconnecting to secure tunneling to access the same tunnel. */
      rotateTunnelAccessToken: bindOperation(
        rotateTunnelAccessTokenOperation(),
      ),
      /** A resource tag. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTunnelsPages: bindOperationPages(listTunnelsOperationDefinition),
    };
  },
);
