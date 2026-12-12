import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  DeleteConnectionRecordingPreferencesRequest as Schemas_DeleteConnectionRecordingPreferencesRequest,
  DeleteConnectionRecordingPreferencesResponseContent as Schemas_DeleteConnectionRecordingPreferencesResponseContent,
  GetConnectionRecordingPreferencesResponseContent as Schemas_GetConnectionRecordingPreferencesResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UpdateConnectionRecordingPreferencesRequest as Schemas_UpdateConnectionRecordingPreferencesRequest,
  UpdateConnectionRecordingPreferencesResponseContent as Schemas_UpdateConnectionRecordingPreferencesResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ssmGuiConnectService: AwsServiceDefinition = {
  service: "com.amazonaws.ssmguiconnect#SSMGuiConnect",
  version: "2021-05-01",
  protocol: "restJson1",
  signingName: "ssm-guiconnect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-guiconnect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-guiconnect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-guiconnect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-guiconnect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-guiconnect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-guiconnect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-guiconnect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-guiconnect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-guiconnect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-guiconnect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-guiconnect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-guiconnect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-guiconnect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-guiconnect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-guiconnect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-guiconnect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-guiconnect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-guiconnect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-guiconnect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-guiconnect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-guiconnect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-guiconnect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-guiconnect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-guiconnect-fips.{region}.api.amazonwebservices.eu",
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

const ssmGuiConnectErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ssmGuiConnectErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ssmGuiConnectErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ssmGuiConnectErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ssmGuiConnectErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ssmGuiConnectErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ssmGuiConnectErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const deleteConnectionRecordingPreferencesOperation = () =>
  ({
    name: "DeleteConnectionRecordingPreferences",
    method: "POST",
    path: "/DeleteConnectionRecordingPreferences",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteConnectionRecordingPreferencesRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ),
    },
    input: Schemas_DeleteConnectionRecordingPreferencesRequest,
    output: Schemas_DeleteConnectionRecordingPreferencesResponseContent,
    errors: [
      ssmGuiConnectErrorAccessDeniedException,
      ssmGuiConnectErrorConflictException,
      ssmGuiConnectErrorInternalServerException,
      ssmGuiConnectErrorResourceNotFoundException,
      ssmGuiConnectErrorServiceQuotaExceededException,
      ssmGuiConnectErrorThrottlingException,
      ssmGuiConnectErrorValidationException,
    ],
  }) as const;

const getConnectionRecordingPreferencesOperation = () =>
  ({
    name: "GetConnectionRecordingPreferences",
    method: "POST",
    path: "/GetConnectionRecordingPreferences",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetConnectionRecordingPreferencesResponseContent,
    errors: [
      ssmGuiConnectErrorAccessDeniedException,
      ssmGuiConnectErrorConflictException,
      ssmGuiConnectErrorInternalServerException,
      ssmGuiConnectErrorResourceNotFoundException,
      ssmGuiConnectErrorServiceQuotaExceededException,
      ssmGuiConnectErrorThrottlingException,
      ssmGuiConnectErrorValidationException,
    ],
  }) as const;

const updateConnectionRecordingPreferencesOperation = () =>
  ({
    name: "UpdateConnectionRecordingPreferences",
    method: "POST",
    path: "/UpdateConnectionRecordingPreferences",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateConnectionRecordingPreferencesRequest.mapFields(
        FxStruct_pick(["ConnectionRecordingPreferences", "ClientToken"]),
      ),
    },
    input: Schemas_UpdateConnectionRecordingPreferencesRequest,
    output: Schemas_UpdateConnectionRecordingPreferencesResponseContent,
    errors: [
      ssmGuiConnectErrorAccessDeniedException,
      ssmGuiConnectErrorConflictException,
      ssmGuiConnectErrorInternalServerException,
      ssmGuiConnectErrorResourceNotFoundException,
      ssmGuiConnectErrorServiceQuotaExceededException,
      ssmGuiConnectErrorThrottlingException,
      ssmGuiConnectErrorValidationException,
    ],
  }) as const;

/** Deletes the preferences for recording RDP connections. */
export const makeDeleteConnectionRecordingPreferences = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ssmGuiConnectService)(
      deleteConnectionRecordingPreferencesOperation(),
    ),
  );

/** Returns the preferences specified for recording RDP connections in the requesting Amazon Web Services account and Amazon Web Services Region. */
export const makeGetConnectionRecordingPreferences = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ssmGuiConnectService)(
      getConnectionRecordingPreferencesOperation(),
    ),
  );

/** Updates the preferences for recording RDP connections. */
export const makeUpdateConnectionRecordingPreferences = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(ssmGuiConnectService)(
      updateConnectionRecordingPreferencesOperation(),
    ),
  );

/** The makeSSMGuiConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMGuiConnectClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssmGuiConnectService);
    return {
      /** Deletes the preferences for recording RDP connections. */
      deleteConnectionRecordingPreferences: bindOperation(
        deleteConnectionRecordingPreferencesOperation(),
      ),
      /** Returns the preferences specified for recording RDP connections in the requesting Amazon Web Services account and Amazon Web Services Region. */
      getConnectionRecordingPreferences: bindOperation(
        getConnectionRecordingPreferencesOperation(),
      ),
      /** Updates the preferences for recording RDP connections. */
      updateConnectionRecordingPreferences: bindOperation(
        updateConnectionRecordingPreferencesOperation(),
      ),
    };
  },
);
