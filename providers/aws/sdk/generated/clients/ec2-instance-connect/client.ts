import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AuthException as Schemas_AuthException,
  EC2InstanceNotFoundException as Schemas_EC2InstanceNotFoundException,
  EC2InstanceStateInvalidException as Schemas_EC2InstanceStateInvalidException,
  EC2InstanceTypeInvalidException as Schemas_EC2InstanceTypeInvalidException,
  EC2InstanceUnavailableException as Schemas_EC2InstanceUnavailableException,
  InvalidArgsException as Schemas_InvalidArgsException,
  SendSerialConsoleSSHPublicKeyRequest as Schemas_SendSerialConsoleSSHPublicKeyRequest,
  SendSerialConsoleSSHPublicKeyResponse as Schemas_SendSerialConsoleSSHPublicKeyResponse,
  SendSSHPublicKeyRequest as Schemas_SendSSHPublicKeyRequest,
  SendSSHPublicKeyResponse as Schemas_SendSSHPublicKeyResponse,
  SerialConsoleAccessDisabledException as Schemas_SerialConsoleAccessDisabledException,
  SerialConsoleSessionLimitExceededException as Schemas_SerialConsoleSessionLimitExceededException,
  SerialConsoleSessionUnavailableException as Schemas_SerialConsoleSessionUnavailableException,
  SerialConsoleSessionUnsupportedException as Schemas_SerialConsoleSessionUnsupportedException,
  ServiceException as Schemas_ServiceException,
  ThrottlingException as Schemas_ThrottlingException,
} from "./schemas.js";

export const ec2InstanceConnectService: AwsServiceDefinition = {
  service: "com.amazonaws.ec2instanceconnect#AWSEC2InstanceConnectService",
  version: "2018-04-02",
  protocol: "awsJson1_1",
  signingName: "ec2-instance-connect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2-instance-connect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-instance-connect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-instance-connect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-instance-connect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-instance-connect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-instance-connect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2-instance-connect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-instance-connect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-instance-connect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-instance-connect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-instance-connect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-instance-connect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2-instance-connect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-instance-connect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-instance-connect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-instance-connect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-instance-connect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-instance-connect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2-instance-connect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-instance-connect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-instance-connect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-instance-connect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-instance-connect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-instance-connect-fips.{region}.api.amazonwebservices.eu",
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

const ec2InstanceConnectErrorEC2InstanceStateInvalidException = {
  name: "EC2InstanceStateInvalidException",
  code: "EC2InstanceStateInvalid",
  retryable: null,
  schema: Schemas_EC2InstanceStateInvalidException,
};

const ec2InstanceConnectErrorInvalidArgsException = {
  name: "InvalidArgsException",
  code: "InvalidArguments",
  retryable: null,
  schema: Schemas_InvalidArgsException,
};

const ec2InstanceConnectErrorAuthException = {
  name: "AuthException",
  code: "Forbidden",
  retryable: null,
  schema: Schemas_AuthException,
};

const ec2InstanceConnectErrorEC2InstanceNotFoundException = {
  name: "EC2InstanceNotFoundException",
  code: "EC2InstanceNotFound",
  retryable: null,
  schema: Schemas_EC2InstanceNotFoundException,
};

const ec2InstanceConnectErrorThrottlingException = {
  name: "ThrottlingException",
  code: "TooManyRequests",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ec2InstanceConnectErrorServiceException = {
  name: "ServiceException",
  code: "InternalServerError",
  retryable: null,
  schema: Schemas_ServiceException,
};

const ec2InstanceConnectErrorEC2InstanceUnavailableException = {
  name: "EC2InstanceUnavailableException",
  code: "EC2InstanceUnavailable",
  retryable: null,
  schema: Schemas_EC2InstanceUnavailableException,
};

const ec2InstanceConnectErrorEC2InstanceTypeInvalidException = {
  name: "EC2InstanceTypeInvalidException",
  code: "EC2InstanceTypeInvalid",
  retryable: null,
  schema: Schemas_EC2InstanceTypeInvalidException,
};

const ec2InstanceConnectErrorSerialConsoleSessionLimitExceededException = {
  name: "SerialConsoleSessionLimitExceededException",
  code: "SerialConsoleSessionLimitExceeded",
  retryable: null,
  schema: Schemas_SerialConsoleSessionLimitExceededException,
};

const ec2InstanceConnectErrorSerialConsoleSessionUnsupportedException = {
  name: "SerialConsoleSessionUnsupportedException",
  code: "SerialConsoleSessionUnsupported",
  retryable: null,
  schema: Schemas_SerialConsoleSessionUnsupportedException,
};

const ec2InstanceConnectErrorSerialConsoleAccessDisabledException = {
  name: "SerialConsoleAccessDisabledException",
  code: "SerialConsoleAccessDisabled",
  retryable: null,
  schema: Schemas_SerialConsoleAccessDisabledException,
};

const ec2InstanceConnectErrorSerialConsoleSessionUnavailableException = {
  name: "SerialConsoleSessionUnavailableException",
  code: "SerialConsoleSessionUnavailable",
  retryable: null,
  schema: Schemas_SerialConsoleSessionUnavailableException,
};

const sendSSHPublicKeyOperation = () =>
  ({
    name: "SendSSHPublicKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSEC2InstanceConnectService.SendSSHPublicKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendSSHPublicKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendSSHPublicKeyRequest,
    output: Schemas_SendSSHPublicKeyResponse,
    errors: [
      ec2InstanceConnectErrorEC2InstanceStateInvalidException,
      ec2InstanceConnectErrorInvalidArgsException,
      ec2InstanceConnectErrorAuthException,
      ec2InstanceConnectErrorEC2InstanceNotFoundException,
      ec2InstanceConnectErrorThrottlingException,
      ec2InstanceConnectErrorServiceException,
      ec2InstanceConnectErrorEC2InstanceUnavailableException,
    ],
  }) as const;

const sendSerialConsoleSSHPublicKeyOperation = () =>
  ({
    name: "SendSerialConsoleSSHPublicKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendSerialConsoleSSHPublicKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendSerialConsoleSSHPublicKeyRequest,
    output: Schemas_SendSerialConsoleSSHPublicKeyResponse,
    errors: [
      ec2InstanceConnectErrorEC2InstanceStateInvalidException,
      ec2InstanceConnectErrorEC2InstanceTypeInvalidException,
      ec2InstanceConnectErrorInvalidArgsException,
      ec2InstanceConnectErrorSerialConsoleSessionLimitExceededException,
      ec2InstanceConnectErrorSerialConsoleSessionUnsupportedException,
      ec2InstanceConnectErrorAuthException,
      ec2InstanceConnectErrorSerialConsoleAccessDisabledException,
      ec2InstanceConnectErrorEC2InstanceNotFoundException,
      ec2InstanceConnectErrorThrottlingException,
      ec2InstanceConnectErrorSerialConsoleSessionUnavailableException,
      ec2InstanceConnectErrorServiceException,
      ec2InstanceConnectErrorEC2InstanceUnavailableException,
    ],
  }) as const;

/** Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key remains for 60 seconds. For more information, see Connect to your Linux instance using EC2 Instance Connect in the Amazon EC2 User Guide. */
export const makeSendSSHPublicKey = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ec2InstanceConnectService)(sendSSHPublicKeyOperation()),
  );

/** Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which gives you 60 seconds to establish a serial console connection to the instance using SSH. For more information, see EC2 Serial Console in the Amazon EC2 User Guide. */
export const makeSendSerialConsoleSSHPublicKey = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ec2InstanceConnectService)(
      sendSerialConsoleSSHPublicKeyOperation(),
    ),
  );

/** The makeEC2InstanceConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEC2InstanceConnectClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ec2InstanceConnectService);
    return {
      /** Pushes an SSH public key to the specified EC2 instance for use by the specified user. The key remains for 60 seconds. For more information, see Connect to your Linux instance using EC2 Instance Connect in the Amazon EC2 User Guide. */
      sendSSHPublicKey: bindOperation(sendSSHPublicKeyOperation()),
      /** Pushes an SSH public key to the specified EC2 instance. The key remains for 60 seconds, which gives you 60 seconds to establish a serial console connection to the instance using SSH. For more information, see EC2 Serial Console in the Amazon EC2 User Guide. */
      sendSerialConsoleSSHPublicKey: bindOperation(
        sendSerialConsoleSSHPublicKeyOperation(),
      ),
    };
  },
);
