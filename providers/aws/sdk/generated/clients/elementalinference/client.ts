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
  AssociateFeedRequest as Schemas_AssociateFeedRequest,
  AssociateFeedResponseContent as Schemas_AssociateFeedResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateDictionaryRequest as Schemas_CreateDictionaryRequest,
  CreateDictionaryResponseContent as Schemas_CreateDictionaryResponseContent,
  CreateFeedRequest as Schemas_CreateFeedRequest,
  CreateFeedResponseContent as Schemas_CreateFeedResponseContent,
  CreateScheduleActionRequest as Schemas_CreateScheduleActionRequest,
  CreateScheduleActionResponseContent as Schemas_CreateScheduleActionResponseContent,
  DeleteDictionaryRequest as Schemas_DeleteDictionaryRequest,
  DeleteDictionaryResponseContent as Schemas_DeleteDictionaryResponseContent,
  DeleteFeedPolicyRequest as Schemas_DeleteFeedPolicyRequest,
  DeleteFeedRequest as Schemas_DeleteFeedRequest,
  DeleteFeedResponseContent as Schemas_DeleteFeedResponseContent,
  DeleteScheduleActionRequest as Schemas_DeleteScheduleActionRequest,
  DeleteScheduleActionResponseContent as Schemas_DeleteScheduleActionResponseContent,
  DisassociateFeedRequest as Schemas_DisassociateFeedRequest,
  DisassociateFeedResponseContent as Schemas_DisassociateFeedResponseContent,
  ExportDictionaryEntriesRequest as Schemas_ExportDictionaryEntriesRequest,
  ExportDictionaryEntriesResponseContent as Schemas_ExportDictionaryEntriesResponseContent,
  GatewayTimedOutException as Schemas_GatewayTimedOutException,
  GetDictionaryRequest as Schemas_GetDictionaryRequest,
  GetDictionaryResponseContent as Schemas_GetDictionaryResponseContent,
  GetFeedPolicyRequest as Schemas_GetFeedPolicyRequest,
  GetFeedPolicyResponseContent as Schemas_GetFeedPolicyResponseContent,
  GetFeedRequest as Schemas_GetFeedRequest,
  GetFeedResponseContent as Schemas_GetFeedResponseContent,
  GetFixtureRequest as Schemas_GetFixtureRequest,
  GetFixtureResponseContent as Schemas_GetFixtureResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  ListDictionariesRequest as Schemas_ListDictionariesRequest,
  ListDictionariesResponseContent as Schemas_ListDictionariesResponseContent,
  ListFeedsRequest as Schemas_ListFeedsRequest,
  ListFeedsResponseContent as Schemas_ListFeedsResponseContent,
  ListScheduleActionsRequest as Schemas_ListScheduleActionsRequest,
  ListScheduleActionsResponseContent as Schemas_ListScheduleActionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutFeedPolicyRequest as Schemas_PutFeedPolicyRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchFixturesRequest as Schemas_SearchFixturesRequest,
  SearchFixturesResponseContent as Schemas_SearchFixturesResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestException as Schemas_TooManyRequestException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDictionaryRequest as Schemas_UpdateDictionaryRequest,
  UpdateDictionaryResponseContent as Schemas_UpdateDictionaryResponseContent,
  UpdateFeedRequest as Schemas_UpdateFeedRequest,
  UpdateFeedResponseContent as Schemas_UpdateFeedResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const elementalInferenceService: AwsServiceDefinition = {
  service: "com.amazonaws.elementalinference#ElementalInference",
  version: "2018-11-14",
  protocol: "restJson1",
  signingName: "elemental-inference",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elemental-inference.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elemental-inference.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elemental-inference.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elemental-inference.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elemental-inference.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elemental-inference.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elemental-inference-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elemental-inference-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elemental-inference-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elemental-inference-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elemental-inference-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elemental-inference-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elemental-inference.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elemental-inference.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elemental-inference.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elemental-inference.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elemental-inference.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elemental-inference.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elemental-inference-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elemental-inference-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elemental-inference-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elemental-inference-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elemental-inference-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elemental-inference-fips.{region}.api.amazonwebservices.eu",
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

const elementalInferenceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const elementalInferenceErrorConflictException = {
  name: "ConflictException",
  retryable: {},
  schema: Schemas_ConflictException,
};

const elementalInferenceErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: Schemas_InternalServerErrorException,
};

const elementalInferenceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const elementalInferenceErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const elementalInferenceErrorTooManyRequestException = {
  name: "TooManyRequestException",
  retryable: {},
  schema: Schemas_TooManyRequestException,
};

const elementalInferenceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const elementalInferenceErrorGatewayTimedOutException = {
  name: "GatewayTimedOutException",
  retryable: {},
  schema: Schemas_GatewayTimedOutException,
};

const elementalInferenceErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas_ServiceUnavailableException,
};

const associateFeedOperation = () =>
  ({
    name: "AssociateFeed",
    method: "POST",
    path: "/v1/feed/:id/associate",
    idempotencyTokens: ["associatedResourceName"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateFeedRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_AssociateFeedRequest.mapFields(
        FxStruct_pick(["outputs", "dryRun", "associatedResourceName"]),
      ),
    },
    input: Schemas_AssociateFeedRequest,
    output: Schemas_AssociateFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const createDictionaryOperation = () =>
  ({
    name: "CreateDictionary",
    method: "POST",
    path: "/v1/dictionary",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateDictionaryRequest.mapFields(
        FxStruct_pick(["entries", "name", "language", "tags"]),
      ),
    },
    input: Schemas_CreateDictionaryRequest,
    output: Schemas_CreateDictionaryResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const createFeedOperation = () =>
  ({
    name: "CreateFeed",
    method: "POST",
    path: "/v1/feed",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateFeedRequest.mapFields(
        FxStruct_pick(["outputs", "accessRoleArn", "name", "tags"]),
      ),
    },
    input: Schemas_CreateFeedRequest,
    output: Schemas_CreateFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const createScheduleActionOperation = () =>
  ({
    name: "CreateScheduleAction",
    method: "POST",
    path: "/v1/feed/:id/schedule-actions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateScheduleActionRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_CreateScheduleActionRequest.mapFields(
        FxStruct_pick(["operations", "startConfiguration", "actionName"]),
      ),
    },
    input: Schemas_CreateScheduleActionRequest,
    output: Schemas_CreateScheduleActionResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteDictionaryOperation = () =>
  ({
    name: "DeleteDictionary",
    method: "DELETE",
    path: "/v1/dictionary/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteDictionaryRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteDictionaryRequest,
    output: Schemas_DeleteDictionaryResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteFeedOperation = () =>
  ({
    name: "DeleteFeed",
    method: "DELETE",
    path: "/v1/feed/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteFeedRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteFeedRequest,
    output: Schemas_DeleteFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteFeedPolicyOperation = () =>
  ({
    name: "DeleteFeedPolicy",
    method: "DELETE",
    path: "/v1/feed/:id/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFeedPolicyRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteFeedPolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteScheduleActionOperation = () =>
  ({
    name: "DeleteScheduleAction",
    method: "DELETE",
    path: "/v1/feed/:id/schedule-actions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteScheduleActionRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_DeleteScheduleActionRequest.mapFields(
        FxStruct_pick(["actionName"]),
      ),
    },
    input: Schemas_DeleteScheduleActionRequest,
    output: Schemas_DeleteScheduleActionResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const disassociateFeedOperation = () =>
  ({
    name: "DisassociateFeed",
    method: "POST",
    path: "/v1/feed/:id/disassociate",
    idempotencyTokens: ["associatedResourceName"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateFeedRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_DisassociateFeedRequest.mapFields(
        FxStruct_pick(["dryRun", "associatedResourceName"]),
      ),
    },
    input: Schemas_DisassociateFeedRequest,
    output: Schemas_DisassociateFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const exportDictionaryEntriesOperation = () =>
  ({
    name: "ExportDictionaryEntries",
    method: "GET",
    path: "/v1/dictionary/:id/entries/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExportDictionaryEntriesRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_ExportDictionaryEntriesRequest,
    output: Schemas_ExportDictionaryEntriesResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const getDictionaryOperation = () =>
  ({
    name: "GetDictionary",
    method: "GET",
    path: "/v1/dictionary/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDictionaryRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetDictionaryRequest,
    output: Schemas_GetDictionaryResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const getFeedOperation = () =>
  ({
    name: "GetFeed",
    method: "GET",
    path: "/v1/feed/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFeedRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetFeedRequest,
    output: Schemas_GetFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
    ],
  }) as const;

const getFeedPolicyOperation = () =>
  ({
    name: "GetFeedPolicy",
    method: "GET",
    path: "/v1/feed/:id/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFeedPolicyRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetFeedPolicyRequest,
    output: Schemas_GetFeedPolicyResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const getFixtureOperation = () =>
  ({
    name: "GetFixture",
    method: "GET",
    path: "/v1/fixtures/:fixtureId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFixtureRequest.mapFields(FxStruct_pick(["fixtureId"])),
    },
    input: Schemas_GetFixtureRequest,
    output: Schemas_GetFixtureResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorGatewayTimedOutException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorServiceUnavailableException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listDictionariesOperation = () =>
  ({
    name: "ListDictionaries",
    method: "GET",
    path: "/v1/dictionaries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDictionariesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDictionariesRequest,
    output: Schemas_ListDictionariesResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listFeedsOperation = () =>
  ({
    name: "ListFeeds",
    method: "GET",
    path: "/v1/feeds",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFeedsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFeedsRequest,
    output: Schemas_ListFeedsResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listScheduleActionsOperation = () =>
  ({
    name: "ListScheduleActions",
    method: "GET",
    path: "/v1/feed/:id/schedule-actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListScheduleActionsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_ListScheduleActionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListScheduleActionsRequest,
    output: Schemas_ListScheduleActionsResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const putFeedPolicyOperation = () =>
  ({
    name: "PutFeedPolicy",
    method: "PUT",
    path: "/v1/feed/:id/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutFeedPolicyRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_PutFeedPolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_PutFeedPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const searchFixturesOperation = () =>
  ({
    name: "SearchFixtures",
    method: "POST",
    path: "/v1/fixtures",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchFixturesRequest.mapFields(
        FxStruct_pick([
          "endDate",
          "maxResults",
          "nextToken",
          "filters",
          "sport",
          "startDate",
        ]),
      ),
    },
    input: Schemas_SearchFixturesRequest,
    output: Schemas_SearchFixturesResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorGatewayTimedOutException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorServiceUnavailableException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const updateDictionaryOperation = () =>
  ({
    name: "UpdateDictionary",
    method: "PATCH",
    path: "/v1/dictionary/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDictionaryRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateDictionaryRequest.mapFields(
        FxStruct_pick(["entries", "name", "language"]),
      ),
    },
    input: Schemas_UpdateDictionaryRequest,
    output: Schemas_UpdateDictionaryResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const updateFeedOperation = () =>
  ({
    name: "UpdateFeed",
    method: "PUT",
    path: "/v1/feed/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFeedRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateFeedRequest.mapFields(
        FxStruct_pick(["outputs", "accessRoleArn", "name"]),
      ),
    },
    input: Schemas_UpdateFeedRequest,
    output: Schemas_UpdateFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

/** Associates a resource with the feed. The resource provides the input that Elemental Inference needs in order to perform an Elemental Inference feature, such as cropping video. You always provide the resource by associating it with a feed. You can associate only one resource with each feed. With an association, a specific source media is claiming ownership of the feed. */
export const makeAssociateFeed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(associateFeedOperation()),
  );

/** Creates a custom dictionary for improving transcription accuracy. A dictionary contains custom words and phrases that the ASR engine might not recognize, such as brand names, technical terms, or proper nouns. You can reference a dictionary when configuring a smart subtitles output. */
export const makeCreateDictionary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(createDictionaryOperation()),
  );

/** Creates a feed. The feed is the target for the live media stream that is being sent by the calling application. An example of a calling application is AWS Elemental MediaLive. */
export const makeCreateFeed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(createFeedOperation()),
  );

/** Creates a schedule action on a feed. A schedule action applies configuration changes to the feed at a time that you specify, in the same way as an UpdateFeed request. */
export const makeCreateScheduleAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      createScheduleActionOperation(),
    ),
  );

/** Deletes the specified dictionary. You cannot delete a dictionary that is referenced by a feed. You must first remove the dictionary reference from the feed's subtitling configuration. */
export const makeDeleteDictionary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteDictionaryOperation()),
  );

/** Deletes the specified feed. You can delete the feed at any time. Elemental Inference doesn't block you from deleting a feed when the calling application is calling PutMedia or GetMetadata on that feed, although both these calls will start to fail. For more information about managing inactive feeds, see the Elemental Inference User Guide. */
export const makeDeleteFeed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteFeedOperation()),
  );

/** Deletes the resource-based policy attached to the specified feed. After you delete the policy, the operation revokes the cross-account access that the policy granted. Success means AWS accepted the request. */
export const makeDeleteFeedPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteFeedPolicyOperation()),
  );

/** Deletes a schedule action from a feed. A deleted action never runs. */
export const makeDeleteScheduleAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      deleteScheduleActionOperation(),
    ),
  );

/** Releases the resource (the source media) that is associated with this feed. The outputs in the feed become DISABLED. */
export const makeDisassociateFeed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(disassociateFeedOperation()),
  );

/** Exports the entries from the specified dictionary. */
export const makeExportDictionaryEntries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      exportDictionaryEntriesOperation(),
    ),
  );

/** Retrieves information about the specified dictionary. */
export const makeGetDictionary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getDictionaryOperation()),
  );

/** Retrieves information about the specified feed. */
export const makeGetFeed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFeedOperation()),
  );

/** Retrieves the resource-based policy attached to the specified feed. */
export const makeGetFeedPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFeedPolicyOperation()),
  );

/** Retrieves information about the specified fixture (a sports event, such as a specific basketball game). You obtain a fixtureId from SearchFixtures, or from the clipping output of a feed. */
export const makeGetFixture = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFixtureOperation()),
  );

/** Lists the dictionaries in your account. This call returns one page. Use listDictionariesPages to read subsequent pages. */
export const makeListDictionaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(listDictionariesOperation()),
  );

/** Displays a list of feeds that belong to this AWS account. This call returns one page. Use listFeedsPages to read subsequent pages. */
export const makeListFeeds = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(listFeedsOperation()),
  );

/** Displays a list of the schedule actions on a feed, including the status of each action and, for a failed action, information about why it failed. This call returns one page. Use listScheduleActionsPages to read subsequent pages. */
export const makeListScheduleActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      listScheduleActionsOperation(),
    ),
  );

/** List all tags that are on an Elemental Inference resource in the current region. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      listTagsForResourceOperation(),
    ),
  );

/** Attaches or replaces a resource-based policy on the specified feed. A resource-based policy grants cross-account access to the feed. Success means AWS accepted the request. */
export const makePutFeedPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(putFeedPolicyOperation()),
  );

/** Searches for the fixtures (sports events, such as a specific basketball game) that are available for a sport in a date window. Each fixture in the response includes a fixtureId that you specify in the clipping output of a feed, so that Elemental Inference maps the event data for that fixture onto the clipping metadata. This operation is paginated: if there are more fixtures than fit in one page, the response includes a nextToken that you pass in a subsequent request. This call returns one page. Use searchFixturesPages to read subsequent pages. */
export const makeSearchFixtures = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(searchFixturesOperation()),
  );

/** Associates the specified tags to the resource identified by the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(tagResourceOperation()),
  );

/** Deletes specified tags from the specified resource in the current region. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(untagResourceOperation()),
  );

/** Updates the specified dictionary. */
export const makeUpdateDictionary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(updateDictionaryOperation()),
  );

/** Updates the name and/or outputs in a feed. */
export const makeUpdateFeed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(updateFeedOperation()),
  );

/** The makeElementalInferenceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElementalInferenceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elementalInferenceService);
    const bindOperationPages = aws.bindOperationPages(
      elementalInferenceService,
    );
    const listDictionariesOperationDefinition = listDictionariesOperation();
    const listFeedsOperationDefinition = listFeedsOperation();
    const listScheduleActionsOperationDefinition =
      listScheduleActionsOperation();
    const searchFixturesOperationDefinition = searchFixturesOperation();
    return {
      /** Associates a resource with the feed. The resource provides the input that Elemental Inference needs in order to perform an Elemental Inference feature, such as cropping video. You always provide the resource by associating it with a feed. You can associate only one resource with each feed. With an association, a specific source media is claiming ownership of the feed. */
      associateFeed: bindOperation(associateFeedOperation()),
      /** Creates a custom dictionary for improving transcription accuracy. A dictionary contains custom words and phrases that the ASR engine might not recognize, such as brand names, technical terms, or proper nouns. You can reference a dictionary when configuring a smart subtitles output. */
      createDictionary: bindOperation(createDictionaryOperation()),
      /** Creates a feed. The feed is the target for the live media stream that is being sent by the calling application. An example of a calling application is AWS Elemental MediaLive. */
      createFeed: bindOperation(createFeedOperation()),
      /** Creates a schedule action on a feed. A schedule action applies configuration changes to the feed at a time that you specify, in the same way as an UpdateFeed request. */
      createScheduleAction: bindOperation(createScheduleActionOperation()),
      /** Deletes the specified dictionary. You cannot delete a dictionary that is referenced by a feed. You must first remove the dictionary reference from the feed's subtitling configuration. */
      deleteDictionary: bindOperation(deleteDictionaryOperation()),
      /** Deletes the specified feed. You can delete the feed at any time. Elemental Inference doesn't block you from deleting a feed when the calling application is calling PutMedia or GetMetadata on that feed, although both these calls will start to fail. For more information about managing inactive feeds, see the Elemental Inference User Guide. */
      deleteFeed: bindOperation(deleteFeedOperation()),
      /** Deletes the resource-based policy attached to the specified feed. After you delete the policy, the operation revokes the cross-account access that the policy granted. Success means AWS accepted the request. */
      deleteFeedPolicy: bindOperation(deleteFeedPolicyOperation()),
      /** Deletes a schedule action from a feed. A deleted action never runs. */
      deleteScheduleAction: bindOperation(deleteScheduleActionOperation()),
      /** Releases the resource (the source media) that is associated with this feed. The outputs in the feed become DISABLED. */
      disassociateFeed: bindOperation(disassociateFeedOperation()),
      /** Exports the entries from the specified dictionary. */
      exportDictionaryEntries: bindOperation(
        exportDictionaryEntriesOperation(),
      ),
      /** Retrieves information about the specified dictionary. */
      getDictionary: bindOperation(getDictionaryOperation()),
      /** Retrieves information about the specified feed. */
      getFeed: bindOperation(getFeedOperation()),
      /** Retrieves the resource-based policy attached to the specified feed. */
      getFeedPolicy: bindOperation(getFeedPolicyOperation()),
      /** Retrieves information about the specified fixture (a sports event, such as a specific basketball game). You obtain a fixtureId from SearchFixtures, or from the clipping output of a feed. */
      getFixture: bindOperation(getFixtureOperation()),
      /** Lists the dictionaries in your account. This call returns one page. Use listDictionariesPages to read subsequent pages. */
      listDictionaries: bindOperation(listDictionariesOperationDefinition),
      /** Displays a list of feeds that belong to this AWS account. This call returns one page. Use listFeedsPages to read subsequent pages. */
      listFeeds: bindOperation(listFeedsOperationDefinition),
      /** Displays a list of the schedule actions on a feed, including the status of each action and, for a failed action, information about why it failed. This call returns one page. Use listScheduleActionsPages to read subsequent pages. */
      listScheduleActions: bindOperation(
        listScheduleActionsOperationDefinition,
      ),
      /** List all tags that are on an Elemental Inference resource in the current region. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Attaches or replaces a resource-based policy on the specified feed. A resource-based policy grants cross-account access to the feed. Success means AWS accepted the request. */
      putFeedPolicy: bindOperation(putFeedPolicyOperation()),
      /** Searches for the fixtures (sports events, such as a specific basketball game) that are available for a sport in a date window. Each fixture in the response includes a fixtureId that you specify in the clipping output of a feed, so that Elemental Inference maps the event data for that fixture onto the clipping metadata. This operation is paginated: if there are more fixtures than fit in one page, the response includes a nextToken that you pass in a subsequent request. This call returns one page. Use searchFixturesPages to read subsequent pages. */
      searchFixtures: bindOperation(searchFixturesOperationDefinition),
      /** Associates the specified tags to the resource identified by the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes specified tags from the specified resource in the current region. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified dictionary. */
      updateDictionary: bindOperation(updateDictionaryOperation()),
      /** Updates the name and/or outputs in a feed. */
      updateFeed: bindOperation(updateFeedOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDictionariesPages: bindOperationPages(
        listDictionariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFeedsPages: bindOperationPages(listFeedsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScheduleActionsPages: bindOperationPages(
        listScheduleActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchFixturesPages: bindOperationPages(
        searchFixturesOperationDefinition,
      ),
    };
  },
);
