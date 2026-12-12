import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetRequestAuthorizationDetailsInput as Schemas_GetRequestAuthorizationDetailsInput,
  GetRequestAuthorizationDetailsResponseContent as Schemas_GetRequestAuthorizationDetailsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const iamToolboxErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const iamToolboxErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const iamToolboxErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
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
      params: Schemas_GetRequestAuthorizationDetailsInput.mapFields(
        FxStruct_pick(["authorizationId"]),
      ),
      query: Schemas_GetRequestAuthorizationDetailsInput.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_GetRequestAuthorizationDetailsInput,
    output: Schemas_GetRequestAuthorizationDetailsResponseContent,
    errors: [
      iamToolboxErrorAccessDeniedException,
      iamToolboxErrorInternalServerException,
      iamToolboxErrorResourceNotFoundException,
      iamToolboxErrorValidationException,
    ],
  }) as const;

/** Retrieves the authorization details for a specific access denied request. The details include the request context, the evaluations performed, and the policies that were evaluated. This call returns one page. Use getRequestAuthorizationDetailsPages to read subsequent pages. */
export const makeGetRequestAuthorizationDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(iamToolboxService)(
      getRequestAuthorizationDetailsOperation(),
    ),
  );

/** The makeIAMToolboxClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIAMToolboxClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(iamToolboxService);
    const bindOperationPages = aws.bindOperationPages(iamToolboxService);
    const getRequestAuthorizationDetailsOperationDefinition =
      getRequestAuthorizationDetailsOperation();
    return {
      /** Retrieves the authorization details for a specific access denied request. The details include the request context, the evaluations performed, and the policies that were evaluated. This call returns one page. Use getRequestAuthorizationDetailsPages to read subsequent pages. */
      getRequestAuthorizationDetails: bindOperation(
        getRequestAuthorizationDetailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRequestAuthorizationDetailsPages: bindOperationPages(
        getRequestAuthorizationDetailsOperationDefinition,
      ),
    };
  },
);
