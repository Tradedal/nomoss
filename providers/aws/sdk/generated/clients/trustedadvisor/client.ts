import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchUpdateRecommendationResourceExclusionRequest as Schemas_BatchUpdateRecommendationResourceExclusionRequest,
  BatchUpdateRecommendationResourceExclusionResponseContent as Schemas_BatchUpdateRecommendationResourceExclusionResponseContent,
  ConflictException as Schemas_ConflictException,
  GetOrganizationRecommendationRequest as Schemas_GetOrganizationRecommendationRequest,
  GetOrganizationRecommendationResponseContent as Schemas_GetOrganizationRecommendationResponseContent,
  GetRecommendationRequest as Schemas_GetRecommendationRequest,
  GetRecommendationResponseContent as Schemas_GetRecommendationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListChecksRequest as Schemas_ListChecksRequest,
  ListChecksResponseContent as Schemas_ListChecksResponseContent,
  ListOrganizationRecommendationAccountsRequest as Schemas_ListOrganizationRecommendationAccountsRequest,
  ListOrganizationRecommendationAccountsResponseContent as Schemas_ListOrganizationRecommendationAccountsResponseContent,
  ListOrganizationRecommendationResourcesRequest as Schemas_ListOrganizationRecommendationResourcesRequest,
  ListOrganizationRecommendationResourcesResponseContent as Schemas_ListOrganizationRecommendationResourcesResponseContent,
  ListOrganizationRecommendationsRequest as Schemas_ListOrganizationRecommendationsRequest,
  ListOrganizationRecommendationsResponseContent as Schemas_ListOrganizationRecommendationsResponseContent,
  ListRecommendationResourcesRequest as Schemas_ListRecommendationResourcesRequest,
  ListRecommendationResourcesResponseContent as Schemas_ListRecommendationResourcesResponseContent,
  ListRecommendationsForResourceRequest as Schemas_ListRecommendationsForResourceRequest,
  ListRecommendationsForResourceResponseContent as Schemas_ListRecommendationsForResourceResponseContent,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponseContent as Schemas_ListRecommendationsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateOrganizationRecommendationLifecycleRequest as Schemas_UpdateOrganizationRecommendationLifecycleRequest,
  UpdateRecommendationLifecycleRequest as Schemas_UpdateRecommendationLifecycleRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const trustedAdvisorService: AwsServiceDefinition = {
  service: "com.amazonaws.trustedadvisor#TrustedAdvisor",
  version: "2022-09-15",
  protocol: "restJson1",
  signingName: "trustedadvisor",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://trustedadvisor.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://trustedadvisor.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://trustedadvisor.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://trustedadvisor.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://trustedadvisor.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://trustedadvisor.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://trustedadvisor-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://trustedadvisor-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://trustedadvisor-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://trustedadvisor-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://trustedadvisor-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://trustedadvisor-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://trustedadvisor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://trustedadvisor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://trustedadvisor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://trustedadvisor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://trustedadvisor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://trustedadvisor.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://trustedadvisor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://trustedadvisor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://trustedadvisor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://trustedadvisor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://trustedadvisor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://trustedadvisor-fips.{region}.api.amazonwebservices.eu",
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

const trustedAdvisorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const trustedAdvisorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const trustedAdvisorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const trustedAdvisorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const trustedAdvisorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const trustedAdvisorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const batchUpdateRecommendationResourceExclusionOperation = () =>
  ({
    name: "BatchUpdateRecommendationResourceExclusion",
    method: "PUT",
    path: "/v1/batch-update-recommendation-resource-exclusion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_BatchUpdateRecommendationResourceExclusionRequest.mapFields(
          FxStruct_pick(["recommendationResourceExclusions"]),
        ),
    },
    input: Schemas_BatchUpdateRecommendationResourceExclusionRequest,
    output: Schemas_BatchUpdateRecommendationResourceExclusionResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorConflictException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const getOrganizationRecommendationOperation = () =>
  ({
    name: "GetOrganizationRecommendation",
    method: "GET",
    path: "/v1/organization-recommendations/:organizationRecommendationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOrganizationRecommendationRequest.mapFields(
        FxStruct_pick(["organizationRecommendationIdentifier"]),
      ),
    },
    input: Schemas_GetOrganizationRecommendationRequest,
    output: Schemas_GetOrganizationRecommendationResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const getRecommendationOperation = () =>
  ({
    name: "GetRecommendation",
    method: "GET",
    path: "/v1/recommendations/:recommendationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendationRequest.mapFields(
        FxStruct_pick(["recommendationIdentifier"]),
      ),
      query: Schemas_GetRecommendationRequest.mapFields(
        FxStruct_pick(["language"]),
      ),
    },
    input: Schemas_GetRecommendationRequest,
    output: Schemas_GetRecommendationResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listChecksOperation = () =>
  ({
    name: "ListChecks",
    method: "GET",
    path: "/v1/checks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChecksRequest.mapFields(
        FxStruct_pick([
          "pillar",
          "nextToken",
          "maxResults",
          "language",
          "source",
          "awsService",
        ]),
      ),
    },
    input: Schemas_ListChecksRequest,
    output: Schemas_ListChecksResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listOrganizationRecommendationAccountsOperation = () =>
  ({
    name: "ListOrganizationRecommendationAccounts",
    method: "GET",
    path: "/v1/organization-recommendations/:organizationRecommendationIdentifier/accounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListOrganizationRecommendationAccountsRequest.mapFields(
        FxStruct_pick(["organizationRecommendationIdentifier"]),
      ),
      query: Schemas_ListOrganizationRecommendationAccountsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "affectedAccountId"]),
      ),
    },
    input: Schemas_ListOrganizationRecommendationAccountsRequest,
    output: Schemas_ListOrganizationRecommendationAccountsResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listOrganizationRecommendationResourcesOperation = () =>
  ({
    name: "ListOrganizationRecommendationResources",
    method: "GET",
    path: "/v1/organization-recommendations/:organizationRecommendationIdentifier/resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListOrganizationRecommendationResourcesRequest.mapFields(
        FxStruct_pick(["organizationRecommendationIdentifier"]),
      ),
      query: Schemas_ListOrganizationRecommendationResourcesRequest.mapFields(
        FxStruct_pick([
          "regionCode",
          "nextToken",
          "maxResults",
          "exclusionStatus",
          "affectedAccountId",
          "status",
        ]),
      ),
    },
    input: Schemas_ListOrganizationRecommendationResourcesRequest,
    output: Schemas_ListOrganizationRecommendationResourcesResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listOrganizationRecommendationsOperation = () =>
  ({
    name: "ListOrganizationRecommendations",
    method: "GET",
    path: "/v1/organization-recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrganizationRecommendationsRequest.mapFields(
        FxStruct_pick([
          "beforeLastUpdatedAt",
          "pillar",
          "afterLastUpdatedAt",
          "nextToken",
          "maxResults",
          "checkIdentifier",
          "source",
          "type",
          "awsService",
          "status",
        ]),
      ),
    },
    input: Schemas_ListOrganizationRecommendationsRequest,
    output: Schemas_ListOrganizationRecommendationsResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listRecommendationResourcesOperation = () =>
  ({
    name: "ListRecommendationResources",
    method: "GET",
    path: "/v1/recommendations/:recommendationIdentifier/resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendationResourcesRequest.mapFields(
        FxStruct_pick(["recommendationIdentifier"]),
      ),
      query: Schemas_ListRecommendationResourcesRequest.mapFields(
        FxStruct_pick([
          "regionCode",
          "nextToken",
          "maxResults",
          "language",
          "exclusionStatus",
          "status",
        ]),
      ),
    },
    input: Schemas_ListRecommendationResourcesRequest,
    output: Schemas_ListRecommendationResourcesResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    name: "ListRecommendations",
    method: "GET",
    path: "/v1/recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick([
          "beforeLastUpdatedAt",
          "pillar",
          "afterLastUpdatedAt",
          "nextToken",
          "maxResults",
          "checkIdentifier",
          "language",
          "source",
          "type",
          "awsService",
          "status",
        ]),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const listRecommendationsForResourceOperation = () =>
  ({
    name: "ListRecommendationsForResource",
    method: "GET",
    path: "/v1/recommendations-for-resource/:awsResourceArn",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendationsForResourceRequest.mapFields(
        FxStruct_pick(["awsResourceArn"]),
      ),
      query: Schemas_ListRecommendationsForResourceRequest.mapFields(
        FxStruct_pick([
          "pillar",
          "nextToken",
          "maxResults",
          "language",
          "status",
          "checkArn",
        ]),
      ),
    },
    input: Schemas_ListRecommendationsForResourceRequest,
    output: Schemas_ListRecommendationsForResourceResponseContent,
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const updateOrganizationRecommendationLifecycleOperation = () =>
  ({
    name: "UpdateOrganizationRecommendationLifecycle",
    method: "PUT",
    path: "/v1/organization-recommendations/:organizationRecommendationIdentifier/lifecycle",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_UpdateOrganizationRecommendationLifecycleRequest.mapFields(
          FxStruct_pick(["organizationRecommendationIdentifier"]),
        ),
      payload:
        Schemas_UpdateOrganizationRecommendationLifecycleRequest.mapFields(
          FxStruct_pick(["lifecycleStage", "updateReason", "updateReasonCode"]),
        ),
    },
    input: Schemas_UpdateOrganizationRecommendationLifecycleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorConflictException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

const updateRecommendationLifecycleOperation = () =>
  ({
    name: "UpdateRecommendationLifecycle",
    method: "PUT",
    path: "/v1/recommendations/:recommendationIdentifier/lifecycle",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecommendationLifecycleRequest.mapFields(
        FxStruct_pick(["recommendationIdentifier"]),
      ),
      payload: Schemas_UpdateRecommendationLifecycleRequest.mapFields(
        FxStruct_pick(["lifecycleStage", "updateReason", "updateReasonCode"]),
      ),
    },
    input: Schemas_UpdateRecommendationLifecycleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      trustedAdvisorErrorAccessDeniedException,
      trustedAdvisorErrorConflictException,
      trustedAdvisorErrorInternalServerException,
      trustedAdvisorErrorResourceNotFoundException,
      trustedAdvisorErrorThrottlingException,
      trustedAdvisorErrorValidationException,
    ],
  }) as const;

/** Update one or more exclusion statuses for a list of recommendation resources. This API supports up to 25 unique recommendation resource ARNs per request. This API currently doesn't support prioritized recommendation resources. This API updates global recommendations, eliminating the need to call the API in each AWS Region. After submitting an exclusion update, note that it might take a few minutes for the changes to be reflected in the system. */
export const makeBatchUpdateRecommendationResourceExclusion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      batchUpdateRecommendationResourceExclusionOperation(),
    ),
  );

/** Get a specific recommendation within an AWS Organizations organization. This API supports only prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. */
export const makeGetOrganizationRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      getOrganizationRecommendationOperation(),
    ),
  );

/** Get a specific Recommendation. This API provides global recommendations, eliminating the need to call the API in each AWS Region. */
export const makeGetRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(getRecommendationOperation()),
  );

/** List a filterable set of Checks. This API provides global recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listChecksPages to read subsequent pages. */
export const makeListChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(listChecksOperation()),
  );

/** Lists the accounts that own the resources for an organization aggregate recommendation. This API only supports prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listOrganizationRecommendationAccountsPages to read subsequent pages. */
export const makeListOrganizationRecommendationAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      listOrganizationRecommendationAccountsOperation(),
    ),
  );

/** List Resources of a Recommendation within an Organization. This API only supports prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listOrganizationRecommendationResourcesPages to read subsequent pages. */
export const makeListOrganizationRecommendationResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      listOrganizationRecommendationResourcesOperation(),
    ),
  );

/** List a filterable set of Recommendations within an Organization. This API only supports prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listOrganizationRecommendationsPages to read subsequent pages. */
export const makeListOrganizationRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      listOrganizationRecommendationsOperation(),
    ),
  );

/** List Resources of a Recommendation. This API provides global recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listRecommendationResourcesPages to read subsequent pages. */
export const makeListRecommendationResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      listRecommendationResourcesOperation(),
    ),
  );

/** List a filterable set of Recommendations. This API provides global recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(listRecommendationsOperation()),
  );

/** List all Trusted Advisor recommendations for a given AWS resource ARN. This call returns one page. Use listRecommendationsForResourcePages to read subsequent pages. */
export const makeListRecommendationsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      listRecommendationsForResourceOperation(),
    ),
  );

/** Update the lifecycle of a Recommendation within an Organization. This API only supports prioritized recommendations and updates global priority recommendations, eliminating the need to call the API in each AWS Region. Success means AWS accepted the request. */
export const makeUpdateOrganizationRecommendationLifecycle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      updateOrganizationRecommendationLifecycleOperation(),
    ),
  );

/** Update the lifecyle of a Recommendation. This API only supports prioritized recommendations and updates global priority recommendations, eliminating the need to call the API in each AWS Region. Success means AWS accepted the request. */
export const makeUpdateRecommendationLifecycle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(trustedAdvisorService)(
      updateRecommendationLifecycleOperation(),
    ),
  );

/** The makeTrustedAdvisorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTrustedAdvisorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(trustedAdvisorService);
    const bindOperationPages = aws.bindOperationPages(trustedAdvisorService);
    const listChecksOperationDefinition = listChecksOperation();
    const listOrganizationRecommendationAccountsOperationDefinition =
      listOrganizationRecommendationAccountsOperation();
    const listOrganizationRecommendationResourcesOperationDefinition =
      listOrganizationRecommendationResourcesOperation();
    const listOrganizationRecommendationsOperationDefinition =
      listOrganizationRecommendationsOperation();
    const listRecommendationResourcesOperationDefinition =
      listRecommendationResourcesOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    const listRecommendationsForResourceOperationDefinition =
      listRecommendationsForResourceOperation();
    return {
      /** Update one or more exclusion statuses for a list of recommendation resources. This API supports up to 25 unique recommendation resource ARNs per request. This API currently doesn't support prioritized recommendation resources. This API updates global recommendations, eliminating the need to call the API in each AWS Region. After submitting an exclusion update, note that it might take a few minutes for the changes to be reflected in the system. */
      batchUpdateRecommendationResourceExclusion: bindOperation(
        batchUpdateRecommendationResourceExclusionOperation(),
      ),
      /** Get a specific recommendation within an AWS Organizations organization. This API supports only prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. */
      getOrganizationRecommendation: bindOperation(
        getOrganizationRecommendationOperation(),
      ),
      /** Get a specific Recommendation. This API provides global recommendations, eliminating the need to call the API in each AWS Region. */
      getRecommendation: bindOperation(getRecommendationOperation()),
      /** List a filterable set of Checks. This API provides global recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listChecksPages to read subsequent pages. */
      listChecks: bindOperation(listChecksOperationDefinition),
      /** Lists the accounts that own the resources for an organization aggregate recommendation. This API only supports prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listOrganizationRecommendationAccountsPages to read subsequent pages. */
      listOrganizationRecommendationAccounts: bindOperation(
        listOrganizationRecommendationAccountsOperationDefinition,
      ),
      /** List Resources of a Recommendation within an Organization. This API only supports prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listOrganizationRecommendationResourcesPages to read subsequent pages. */
      listOrganizationRecommendationResources: bindOperation(
        listOrganizationRecommendationResourcesOperationDefinition,
      ),
      /** List a filterable set of Recommendations within an Organization. This API only supports prioritized recommendations and provides global priority recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listOrganizationRecommendationsPages to read subsequent pages. */
      listOrganizationRecommendations: bindOperation(
        listOrganizationRecommendationsOperationDefinition,
      ),
      /** List Resources of a Recommendation. This API provides global recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listRecommendationResourcesPages to read subsequent pages. */
      listRecommendationResources: bindOperation(
        listRecommendationResourcesOperationDefinition,
      ),
      /** List a filterable set of Recommendations. This API provides global recommendations, eliminating the need to call the API in each AWS Region. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** List all Trusted Advisor recommendations for a given AWS resource ARN. This call returns one page. Use listRecommendationsForResourcePages to read subsequent pages. */
      listRecommendationsForResource: bindOperation(
        listRecommendationsForResourceOperationDefinition,
      ),
      /** Update the lifecycle of a Recommendation within an Organization. This API only supports prioritized recommendations and updates global priority recommendations, eliminating the need to call the API in each AWS Region. Success means AWS accepted the request. */
      updateOrganizationRecommendationLifecycle: bindOperation(
        updateOrganizationRecommendationLifecycleOperation(),
      ),
      /** Update the lifecyle of a Recommendation. This API only supports prioritized recommendations and updates global priority recommendations, eliminating the need to call the API in each AWS Region. Success means AWS accepted the request. */
      updateRecommendationLifecycle: bindOperation(
        updateRecommendationLifecycleOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChecksPages: bindOperationPages(listChecksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationRecommendationAccountsPages: bindOperationPages(
        listOrganizationRecommendationAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationRecommendationResourcesPages: bindOperationPages(
        listOrganizationRecommendationResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationRecommendationsPages: bindOperationPages(
        listOrganizationRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationResourcesPages: bindOperationPages(
        listRecommendationResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsPages: bindOperationPages(
        listRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsForResourcePages: bindOperationPages(
        listRecommendationsForResourceOperationDefinition,
      ),
    };
  },
);
