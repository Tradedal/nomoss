import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  GetActionRecommendationsRequest as Schemas_GetActionRecommendationsRequest,
  GetActionRecommendationsResponseContent as Schemas_GetActionRecommendationsResponseContent,
  GetPersonalizedRankingRequest as Schemas_GetPersonalizedRankingRequest,
  GetPersonalizedRankingResponseContent as Schemas_GetPersonalizedRankingResponseContent,
  GetRecommendationsRequest as Schemas_GetRecommendationsRequest,
  GetRecommendationsResponseContent as Schemas_GetRecommendationsResponseContent,
  InvalidInputException as Schemas_InvalidInputException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
} from "./schemas.js";

export const personalizeRuntimeService: AwsServiceDefinition = {
  service: "com.amazonaws.personalizeruntime#AmazonPersonalizeRuntime",
  version: "2018-05-22",
  protocol: "restJson1",
  signingName: "personalize",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-runtime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-runtime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-runtime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-runtime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-runtime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-runtime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-runtime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-runtime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-runtime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-runtime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-runtime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-runtime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-runtime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-runtime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-runtime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-runtime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-runtime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-runtime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://personalize-runtime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://personalize-runtime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://personalize-runtime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://personalize-runtime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://personalize-runtime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://personalize-runtime-fips.{region}.api.amazonwebservices.eu",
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

const personalizeRuntimeErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const personalizeRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const getActionRecommendationsOperation = () =>
  ({
    name: "GetActionRecommendations",
    method: "POST",
    path: "/action-recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetActionRecommendationsRequest.mapFields(
        FxStruct_pick([
          "filterValues",
          "filterArn",
          "numResults",
          "userId",
          "campaignArn",
        ]),
      ),
    },
    input: Schemas_GetActionRecommendationsRequest,
    output: Schemas_GetActionRecommendationsResponseContent,
    errors: [
      personalizeRuntimeErrorInvalidInputException,
      personalizeRuntimeErrorResourceNotFoundException,
    ],
  }) as const;

const getPersonalizedRankingOperation = () =>
  ({
    name: "GetPersonalizedRanking",
    method: "POST",
    path: "/personalize-ranking",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetPersonalizedRankingRequest.mapFields(
        FxStruct_pick([
          "filterValues",
          "inputList",
          "filterArn",
          "metadataColumns",
          "context",
          "userId",
          "campaignArn",
        ]),
      ),
    },
    input: Schemas_GetPersonalizedRankingRequest,
    output: Schemas_GetPersonalizedRankingResponseContent,
    errors: [
      personalizeRuntimeErrorInvalidInputException,
      personalizeRuntimeErrorResourceNotFoundException,
    ],
  }) as const;

const getRecommendationsOperation = () =>
  ({
    name: "GetRecommendations",
    method: "POST",
    path: "/recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRecommendationsRequest.mapFields(
        FxStruct_pick([
          "filterValues",
          "itemId",
          "promotions",
          "filterArn",
          "recommenderArn",
          "metadataColumns",
          "context",
          "numResults",
          "userId",
          "campaignArn",
        ]),
      ),
    },
    input: Schemas_GetRecommendationsRequest,
    output: Schemas_GetRecommendationsResponseContent,
    errors: [
      personalizeRuntimeErrorInvalidInputException,
      personalizeRuntimeErrorResourceNotFoundException,
    ],
  }) as const;

/** Returns a list of recommended actions in sorted in descending order by prediction score. Use the GetActionRecommendations API if you have a custom campaign that deploys a solution version trained with a PERSONALIZED_ACTIONS recipe. */
export const makeGetActionRecommendations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeRuntimeService)(
      getActionRecommendationsOperation(),
    ),
  );

/** Re-ranks a list of recommended items for the given user. The first item in the list is deemed the most likely item to be of interest to the user. */
export const makeGetPersonalizedRanking = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeRuntimeService)(
      getPersonalizedRankingOperation(),
    ),
  );

/** Returns a list of recommended items. For campaigns, the campaign's Amazon Resource Name (ARN) is required and the required user and item input depends on the recipe type used to create the solution backing the campaign as follows: */
export const makeGetRecommendations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(personalizeRuntimeService)(getRecommendationsOperation()),
  );

/** The makePersonalizeRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePersonalizeRuntimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(personalizeRuntimeService);
    return {
      /** Returns a list of recommended actions in sorted in descending order by prediction score. Use the GetActionRecommendations API if you have a custom campaign that deploys a solution version trained with a PERSONALIZED_ACTIONS recipe. */
      getActionRecommendations: bindOperation(
        getActionRecommendationsOperation(),
      ),
      /** Re-ranks a list of recommended items for the given user. The first item in the list is deemed the most likely item to be of interest to the user. */
      getPersonalizedRanking: bindOperation(getPersonalizedRankingOperation()),
      /** Returns a list of recommended items. For campaigns, the campaign's Amazon Resource Name (ARN) is required and the required user and item input depends on the recipe type used to create the solution backing the campaign as follows: */
      getRecommendations: bindOperation(getRecommendationsOperation()),
    };
  },
);
