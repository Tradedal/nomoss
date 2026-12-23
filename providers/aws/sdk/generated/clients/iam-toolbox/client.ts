import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  GetRequestAuthorizationDetailsInput,
  GetRequestAuthorizationDetailsResponseContent,
  GetRequestAuthorizationPolicyInput,
  GetRequestAuthorizationPolicyResponseContent,
  InternalServerException,
  ResourceNotFoundException,
  TestRequestAuthorizationPoliciesInput,
  TestRequestAuthorizationPoliciesResponseContent,
  ValidationException,
} from "./schemas.js";

export const iamToolboxService: AwsServiceDefinition = {
  service: "com.amazonaws.iamtoolbox#AuthRequestService",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "iam",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iam-toolbox.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-toolbox.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-toolbox.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-toolbox.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-toolbox.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-toolbox.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iam-toolbox-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-toolbox-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-toolbox-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-toolbox-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-toolbox-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-toolbox-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iam-toolbox.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-toolbox.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-toolbox.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-toolbox.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-toolbox.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-toolbox.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iam-toolbox-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iam-toolbox-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iam-toolbox-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iam-toolbox-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iam-toolbox-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iam-toolbox-fips.{region}.api.amazonwebservices.eu",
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

const iamToolboxErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const iamToolboxErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const iamToolboxErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const iamToolboxErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const getRequestAuthorizationDetailsOperation = () =>
  ({
    name: "GetRequestAuthorizationDetails",
    method: "GET",
    path: "/authorization-details/:authorizationId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRequestAuthorizationDetailsInput.mapFields(
        pick(["authorizationId"]),
      ),
      query: GetRequestAuthorizationDetailsInput.mapFields(pick(["nextToken"])),
    },
    input: GetRequestAuthorizationDetailsInput,
    output: GetRequestAuthorizationDetailsResponseContent,
    errors: [
      iamToolboxErrorAccessDeniedException,
      iamToolboxErrorInternalServerException,
      iamToolboxErrorResourceNotFoundException,
      iamToolboxErrorValidationException,
    ],
  }) as const;

const getRequestAuthorizationPolicyOperation = () =>
  ({
    name: "GetRequestAuthorizationPolicy",
    method: "GET",
    path: "/authorization-details/:authorizationId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRequestAuthorizationPolicyInput.mapFields(
        pick(["authorizationId"]),
      ),
      query: GetRequestAuthorizationPolicyInput.mapFields(pick(["policyUri"])),
    },
    input: GetRequestAuthorizationPolicyInput,
    output: GetRequestAuthorizationPolicyResponseContent,
    errors: [
      iamToolboxErrorAccessDeniedException,
      iamToolboxErrorInternalServerException,
      iamToolboxErrorResourceNotFoundException,
      iamToolboxErrorValidationException,
    ],
  }) as const;

const testRequestAuthorizationPoliciesOperation = () =>
  ({
    name: "TestRequestAuthorizationPolicies",
    method: "POST",
    path: "/authorization-details/:authorizationId/test",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TestRequestAuthorizationPoliciesInput.mapFields(
        pick(["authorizationId"]),
      ),
      payload: TestRequestAuthorizationPoliciesInput.mapFields(
        pick(["policyOverrides"]),
      ),
    },
    input: TestRequestAuthorizationPoliciesInput,
    output: TestRequestAuthorizationPoliciesResponseContent,
    errors: [
      iamToolboxErrorAccessDeniedException,
      iamToolboxErrorInternalServerException,
      iamToolboxErrorResourceNotFoundException,
      iamToolboxErrorValidationException,
    ],
  }) as const;

/** Retrieves the authorization details for a specific access denied request. The details include the request context, the evaluations performed, and the policies that were evaluated. This call returns one page. Use getRequestAuthorizationDetailsPages to read subsequent pages. */
export const makeGetRequestAuthorizationDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamToolboxService)(
      getRequestAuthorizationDetailsOperation(),
    ),
  );

/** Retrieves a policy that was evaluated for a specific access denied request. The operation returns the structured JSON document of the policy that was captured with the original authorization request. It doesn't retrieve the current version of the policy. */
export const makeGetRequestAuthorizationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamToolboxService)(
      getRequestAuthorizationPolicyOperation(),
    ),
  );

/** Re-evaluates a copy of a captured authorization request after replacing one or more policies that were evaluated for the request. The operation uses the replacement documents that you provide and the captured versions of policies that you don't replace. */
export const makeTestRequestAuthorizationPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamToolboxService)(
      testRequestAuthorizationPoliciesOperation(),
    ),
  );

/** The makeIAMToolboxClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIAMToolboxClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(iamToolboxService);
  const bindOperationPages = aws.bindOperationPages(iamToolboxService);
  const getRequestAuthorizationDetailsOperationDefinition =
    getRequestAuthorizationDetailsOperation();
  return {
    /** Retrieves the authorization details for a specific access denied request. The details include the request context, the evaluations performed, and the policies that were evaluated. This call returns one page. Use getRequestAuthorizationDetailsPages to read subsequent pages. */
    getRequestAuthorizationDetails: bindOperation(
      getRequestAuthorizationDetailsOperationDefinition,
    ),
    /** Retrieves a policy that was evaluated for a specific access denied request. The operation returns the structured JSON document of the policy that was captured with the original authorization request. It doesn't retrieve the current version of the policy. */
    getRequestAuthorizationPolicy: bindOperation(
      getRequestAuthorizationPolicyOperation(),
    ),
    /** Re-evaluates a copy of a captured authorization request after replacing one or more policies that were evaluated for the request. The operation uses the replacement documents that you provide and the captured versions of policies that you don't replace. */
    testRequestAuthorizationPolicies: bindOperation(
      testRequestAuthorizationPoliciesOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getRequestAuthorizationDetailsPages: bindOperationPages(
      getRequestAuthorizationDetailsOperationDefinition,
    ),
  };
});
