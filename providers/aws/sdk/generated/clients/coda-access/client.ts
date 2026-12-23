import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  InternalServerException,
  IssueGrantContextInput,
  IssueGrantContextOutput,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const codaAccessService: AwsServiceDefinition = {
  service: "com.amazonaws.codaaccess#CODAAccess_20261007",
  version: "2026-10-07",
  protocol: "awsJson1_0",
  signingName: "coda-access",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://coda-access.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://coda-access.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://coda-access.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://coda-access.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://coda-access.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://coda-access.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://coda-access-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://coda-access-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://coda-access-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://coda-access-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://coda-access-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://coda-access-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const codaAccessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const codaAccessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const codaAccessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const codaAccessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const issueGrantContextOperation = () =>
  ({
    name: "IssueGrantContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CODAAccess_20261007.IssueGrantContext",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: IssueGrantContextInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: IssueGrantContextInput,
    output: IssueGrantContextOutput,
    errors: [
      codaAccessErrorAccessDeniedException,
      codaAccessErrorThrottlingException,
      codaAccessErrorValidationException,
      codaAccessErrorInternalServerException,
    ],
  }) as const;

/** Returns a grant context for a capability grant. To assume the grant's role, call the STS AssumeRole operation with the grant context's RoleArn as the role to assume and its ProvidedContext as an entry in ProvidedContexts. You must have permission for sts:AssumeRole and sts:SetContext on the role. */
export const makeIssueGrantContext = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(codaAccessService)(issueGrantContextOperation()),
  );

/** The makeCODAAccessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCODAAccessClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codaAccessService);
  return {
    /** Returns a grant context for a capability grant. To assume the grant's role, call the STS AssumeRole operation with the grant context's RoleArn as the role to assume and its ProvidedContext as an entry in ProvidedContexts. You must have permission for sts:AssumeRole and sts:SetContext on the role. */
    issueGrantContext: bindOperation(issueGrantContextOperation()),
  };
});
