import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetRevocationStatusRequest as Schemas_GetRevocationStatusRequest,
  GetRevocationStatusResponseContent as Schemas_GetRevocationStatusResponseContent,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const signerDataService: AwsServiceDefinition = {
  service: "com.amazonaws.signerdata#SignerDataPlane",
  version: "2017-08-25",
  protocol: "restJson1",
  signingName: "signer",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-signer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-signer.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-signer.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-signer.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-signer.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-signer.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-signer-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-signer-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-signer-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-signer-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-signer-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-signer-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-signer.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-signer.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-signer.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-signer.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-signer.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-signer.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-signer-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-signer-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-signer-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-signer-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-signer-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-signer-fips.{region}.api.amazonwebservices.eu",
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
    customFips: [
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
    customDualStack: [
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
    customFipsDualStack: [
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

const signerDataErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const signerDataErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const signerDataErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const signerDataErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const getRevocationStatusOperation = () =>
  ({
    name: "GetRevocationStatus",
    method: "GET",
    path: "/revocations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetRevocationStatusRequest.mapFields(
        FxStruct_pick([
          "certificateHashes",
          "profileVersionArn",
          "platformId",
          "jobArn",
          "signatureTimestamp",
        ]),
      ),
    },
    input: Schemas_GetRevocationStatusRequest,
    output: Schemas_GetRevocationStatusResponseContent,
    errors: [
      signerDataErrorAccessDeniedException,
      signerDataErrorInternalServiceErrorException,
      signerDataErrorTooManyRequestsException,
      signerDataErrorValidationException,
    ],
  }) as const;

/** Retrieves the revocation status for a signed artifact by checking if the signing profile, job, or certificate has been revoked. */
export const makeGetRevocationStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(signerDataService)(getRevocationStatusOperation()),
  );

/** The makeSignerDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSignerDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(signerDataService);
    return {
      /** Retrieves the revocation status for a signed artifact by checking if the signing profile, job, or certificate has been revoked. */
      getRevocationStatus: bindOperation(getRevocationStatusOperation()),
    };
  },
);
