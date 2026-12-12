import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  InternalServerException as Schemas_InternalServerException,
  ListRecommendedActionsRequest as Schemas_ListRecommendedActionsRequest,
  ListRecommendedActionsResponse as Schemas_ListRecommendedActionsResponse,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bcmRecommendedActionsService: AwsServiceDefinition = {
  service:
    "com.amazonaws.bcmrecommendedactions#AWSBillingAndCostManagementRecommendedActions",
  version: "2024-11-14",
  protocol: "awsJson1_0",
  signingName: "bcm-recommended-actions",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://bcm-recommended-actions.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-recommended-actions.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-recommended-actions.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-recommended-actions.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-recommended-actions.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-recommended-actions.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-recommended-actions.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-recommended-actions.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-recommended-actions.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-recommended-actions.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-recommended-actions.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-recommended-actions.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://bcm-recommended-actions-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-recommended-actions-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-recommended-actions-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-recommended-actions-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-recommended-actions-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-recommended-actions-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-recommended-actions-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-recommended-actions-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-recommended-actions-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-recommended-actions-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-recommended-actions-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-recommended-actions-fips.{region}.api.amazonwebservices.eu",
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

const bcmRecommendedActionsErrorValidationException = {
  name: "ValidationException",
  code: "BCMRecommendedActionsValidation",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bcmRecommendedActionsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "BCMRecommendedActionsAccessDenied",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bcmRecommendedActionsErrorThrottlingException = {
  name: "ThrottlingException",
  code: "BCMRecommendedActionsThrottling",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bcmRecommendedActionsErrorInternalServerException = {
  name: "InternalServerException",
  code: "BCMRecommendedActionsInternalServer",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const listRecommendedActionsOperation = () =>
  ({
    name: "ListRecommendedActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBillingAndCostManagementRecommendedActions.ListRecommendedActions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRecommendedActionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRecommendedActionsRequest,
    output: Schemas_ListRecommendedActionsResponse,
    errors: [
      bcmRecommendedActionsErrorValidationException,
      bcmRecommendedActionsErrorAccessDeniedException,
      bcmRecommendedActionsErrorThrottlingException,
      bcmRecommendedActionsErrorInternalServerException,
    ],
  }) as const;

/** Returns a list of recommended actions that match the filter criteria. This call returns one page. Use listRecommendedActionsPages to read subsequent pages. */
export const makeListRecommendedActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmRecommendedActionsService)(
      listRecommendedActionsOperation(),
    ),
  );

/** The makeBCMRecommendedActionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBCMRecommendedActionsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bcmRecommendedActionsService);
    const bindOperationPages = aws.bindOperationPages(
      bcmRecommendedActionsService,
    );
    const listRecommendedActionsOperationDefinition =
      listRecommendedActionsOperation();
    return {
      /** Returns a list of recommended actions that match the filter criteria. This call returns one page. Use listRecommendedActionsPages to read subsequent pages. */
      listRecommendedActions: bindOperation(
        listRecommendedActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendedActionsPages: bindOperationPages(
        listRecommendedActionsOperationDefinition,
      ),
    };
  },
);
