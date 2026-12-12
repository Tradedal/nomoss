import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  GetDeploymentsRequest as Schemas_GetDeploymentsRequest,
  GetDeploymentsResponseContent as Schemas_GetDeploymentsResponseContent,
  GetDeviceRegistrationRequest as Schemas_GetDeviceRegistrationRequest,
  GetDeviceRegistrationResponseContent as Schemas_GetDeviceRegistrationResponseContent,
  InternalServiceException as Schemas_InternalServiceException,
  SendHeartbeatRequest as Schemas_SendHeartbeatRequest,
} from "./schemas.js";

export const sagemakerEdgeService: AwsServiceDefinition = {
  service: "com.amazonaws.sagemakeredge#AmazonSageMakerEdge",
  version: "2020-09-23",
  protocol: "restJson1",
  signingName: "sagemaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://edge.sagemaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://edge.sagemaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://edge.sagemaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://edge.sagemaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://edge.sagemaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://edge.sagemaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://edge.sagemaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://edge.sagemaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://edge.sagemaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://edge.sagemaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://edge.sagemaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://edge.sagemaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://edge.sagemaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://edge.sagemaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://edge.sagemaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://edge.sagemaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://edge.sagemaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://edge.sagemaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://edge.sagemaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://edge.sagemaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://edge.sagemaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://edge.sagemaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://edge.sagemaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://edge.sagemaker-fips.{region}.api.amazonwebservices.eu",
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

const sagemakerEdgeErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas_InternalServiceException,
};

const getDeploymentsOperation = () =>
  ({
    name: "GetDeployments",
    method: "POST",
    path: "/GetDeployments",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDeploymentsRequest.mapFields(
        FxStruct_pick(["DeviceFleetName", "DeviceName"]),
      ),
    },
    input: Schemas_GetDeploymentsRequest,
    output: Schemas_GetDeploymentsResponseContent,
    errors: [sagemakerEdgeErrorInternalServiceException],
  }) as const;

const getDeviceRegistrationOperation = () =>
  ({
    name: "GetDeviceRegistration",
    method: "POST",
    path: "/GetDeviceRegistration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDeviceRegistrationRequest.mapFields(
        FxStruct_pick(["DeviceFleetName", "DeviceName"]),
      ),
    },
    input: Schemas_GetDeviceRegistrationRequest,
    output: Schemas_GetDeviceRegistrationResponseContent,
    errors: [sagemakerEdgeErrorInternalServiceException],
  }) as const;

const sendHeartbeatOperation = () =>
  ({
    name: "SendHeartbeat",
    method: "POST",
    path: "/SendHeartbeat",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendHeartbeatRequest.mapFields(
        FxStruct_pick([
          "DeviceFleetName",
          "AgentVersion",
          "AgentMetrics",
          "Models",
          "DeploymentResult",
          "DeviceName",
        ]),
      ),
    },
    input: Schemas_SendHeartbeatRequest,
    output: HttpApiSchema_Empty(200),
    errors: [sagemakerEdgeErrorInternalServiceException],
  }) as const;

/** Use to get the active deployments from a device. */
export const makeGetDeployments = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(sagemakerEdgeService)(getDeploymentsOperation()),
  );

/** Use to check if a device is registered with SageMaker Edge Manager. */
export const makeGetDeviceRegistration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(sagemakerEdgeService)(getDeviceRegistrationOperation()),
  );

/** Use to get the current status of devices registered on SageMaker Edge Manager. Success means AWS accepted the request. */
export const makeSendHeartbeat = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(sagemakerEdgeService)(sendHeartbeatOperation()),
  );

/** The makeSagemakerEdgeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSagemakerEdgeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(sagemakerEdgeService);
    return {
      /** Use to get the active deployments from a device. */
      getDeployments: bindOperation(getDeploymentsOperation()),
      /** Use to check if a device is registered with SageMaker Edge Manager. */
      getDeviceRegistration: bindOperation(getDeviceRegistrationOperation()),
      /** Use to get the current status of devices registered on SageMaker Edge Manager. Success means AWS accepted the request. */
      sendHeartbeat: bindOperation(sendHeartbeatOperation()),
    };
  },
);
