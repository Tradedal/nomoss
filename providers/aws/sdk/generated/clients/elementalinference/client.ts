import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateFeedRequest,
  AssociateFeedResponseContent,
  ConflictException,
  CreateDictionaryRequest,
  CreateDictionaryResponseContent,
  CreateFeedRequest,
  CreateFeedResponseContent,
  CreateFunctionRequest,
  CreateFunctionResponseContent,
  CreateQuestionSetRequest,
  CreateQuestionSetResponseContent,
  CreateQuestionSetVersionRequest,
  CreateQuestionSetVersionResponseContent,
  CreateScheduleActionRequest,
  CreateScheduleActionResponseContent,
  DeleteDictionaryRequest,
  DeleteDictionaryResponseContent,
  DeleteFeedPolicyRequest,
  DeleteFeedRequest,
  DeleteFeedResponseContent,
  DeleteFunctionRequest,
  DeleteFunctionResponseContent,
  DeleteQuestionSetRequest,
  DeleteQuestionSetResponseContent,
  DeleteQuestionSetVersionRequest,
  DeleteScheduleActionRequest,
  DeleteScheduleActionResponseContent,
  DisassociateFeedRequest,
  DisassociateFeedResponseContent,
  ExportDictionaryEntriesRequest,
  ExportDictionaryEntriesResponseContent,
  GatewayTimedOutException,
  GetDictionaryRequest,
  GetDictionaryResponseContent,
  GetFeedPolicyRequest,
  GetFeedPolicyResponseContent,
  GetFeedRequest,
  GetFeedResponseContent,
  GetFixtureRequest,
  GetFixtureResponseContent,
  GetFunctionRequest,
  GetFunctionResponseContent,
  GetQuestionSetRequest,
  GetQuestionSetResponseContent,
  InternalServerErrorException,
  ListDictionariesRequest,
  ListDictionariesResponseContent,
  ListFeedsRequest,
  ListFeedsResponseContent,
  ListFunctionsRequest,
  ListFunctionsResponseContent,
  ListQuestionSetsRequest,
  ListQuestionSetsResponseContent,
  ListQuestionSetVersionsRequest,
  ListQuestionSetVersionsResponseContent,
  ListScheduleActionsRequest,
  ListScheduleActionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutFeedPolicyRequest,
  ResourceNotFoundException,
  SearchFixturesRequest,
  SearchFixturesResponseContent,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  TagResourceRequest,
  TooManyRequestException,
  UntagResourceRequest,
  UpdateDictionaryRequest,
  UpdateDictionaryResponseContent,
  UpdateFeedRequest,
  UpdateFeedResponseContent,
  UpdateFunctionRequest,
  UpdateFunctionResponseContent,
  UpdateQuestionSetRequest,
  UpdateQuestionSetResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const elementalInferenceErrorConflictException = {
  name: "ConflictException",
  retryable: {},
  schema: ConflictException,
};

const elementalInferenceErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: InternalServerErrorException,
};

const elementalInferenceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const elementalInferenceErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const elementalInferenceErrorTooManyRequestException = {
  name: "TooManyRequestException",
  retryable: {},
  schema: TooManyRequestException,
};

const elementalInferenceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const elementalInferenceErrorGatewayTimedOutException = {
  name: "GatewayTimedOutException",
  retryable: {},
  schema: GatewayTimedOutException,
};

const elementalInferenceErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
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
      params: AssociateFeedRequest.mapFields(pick(["id"])),
      payload: AssociateFeedRequest.mapFields(
        pick(["outputs", "dryRun", "associatedResourceName"]),
      ),
    },
    input: AssociateFeedRequest,
    output: AssociateFeedResponseContent,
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
      payload: CreateDictionaryRequest.mapFields(
        pick(["entries", "name", "language", "tags"]),
      ),
    },
    input: CreateDictionaryRequest,
    output: CreateDictionaryResponseContent,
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
      payload: CreateFeedRequest.mapFields(
        pick(["outputs", "accessRoleArn", "name", "tags"]),
      ),
    },
    input: CreateFeedRequest,
    output: CreateFeedResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const createFunctionOperation = () =>
  ({
    name: "CreateFunction",
    method: "POST",
    path: "/v1/function",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateFunctionRequest.mapFields(
        pick([
          "requestExpression",
          "responseExpression",
          "name",
          "description",
          "eventBridgeDelivery",
          "target",
          "tags",
        ]),
      ),
    },
    input: CreateFunctionRequest,
    output: CreateFunctionResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const createQuestionSetOperation = () =>
  ({
    name: "CreateQuestionSet",
    method: "POST",
    path: "/v1/question-set",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateQuestionSetRequest.mapFields(
        pick(["yesNo", "yesNoPerOption", "name", "chooseOne", "tags"]),
      ),
    },
    input: CreateQuestionSetRequest,
    output: CreateQuestionSetResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorServiceQuotaExceededException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const createQuestionSetVersionOperation = () =>
  ({
    name: "CreateQuestionSetVersion",
    method: "POST",
    path: "/v1/question-set/:id/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQuestionSetVersionRequest.mapFields(pick(["id"])),
      payload: CreateQuestionSetVersionRequest.mapFields(
        pick(["sha256", "description"]),
      ),
    },
    input: CreateQuestionSetVersionRequest,
    output: CreateQuestionSetVersionResponseContent,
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

const createScheduleActionOperation = () =>
  ({
    name: "CreateScheduleAction",
    method: "POST",
    path: "/v1/feed/:id/schedule-actions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateScheduleActionRequest.mapFields(pick(["id"])),
      payload: CreateScheduleActionRequest.mapFields(
        pick(["operations", "startConfiguration", "actionName"]),
      ),
    },
    input: CreateScheduleActionRequest,
    output: CreateScheduleActionResponseContent,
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
      params: DeleteDictionaryRequest.mapFields(pick(["id"])),
    },
    input: DeleteDictionaryRequest,
    output: DeleteDictionaryResponseContent,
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
      params: DeleteFeedRequest.mapFields(pick(["id"])),
    },
    input: DeleteFeedRequest,
    output: DeleteFeedResponseContent,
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
      params: DeleteFeedPolicyRequest.mapFields(pick(["id"])),
    },
    input: DeleteFeedPolicyRequest,
    output: Empty(204),
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/v1/function/:id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteFunctionRequest.mapFields(pick(["id"])),
    },
    input: DeleteFunctionRequest,
    output: DeleteFunctionResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteQuestionSetOperation = () =>
  ({
    name: "DeleteQuestionSet",
    method: "DELETE",
    path: "/v1/question-set/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQuestionSetRequest.mapFields(pick(["id"])),
    },
    input: DeleteQuestionSetRequest,
    output: DeleteQuestionSetResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const deleteQuestionSetVersionOperation = () =>
  ({
    name: "DeleteQuestionSetVersion",
    method: "DELETE",
    path: "/v1/question-set/:id/versions/:questionSetVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQuestionSetVersionRequest.mapFields(
        pick(["id", "questionSetVersion"]),
      ),
    },
    input: DeleteQuestionSetVersionRequest,
    output: Empty(200),
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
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
      params: DeleteScheduleActionRequest.mapFields(pick(["id"])),
      query: DeleteScheduleActionRequest.mapFields(pick(["actionName"])),
    },
    input: DeleteScheduleActionRequest,
    output: DeleteScheduleActionResponseContent,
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
      params: DisassociateFeedRequest.mapFields(pick(["id"])),
      payload: DisassociateFeedRequest.mapFields(
        pick(["dryRun", "associatedResourceName"]),
      ),
    },
    input: DisassociateFeedRequest,
    output: DisassociateFeedResponseContent,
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
      params: ExportDictionaryEntriesRequest.mapFields(pick(["id"])),
    },
    input: ExportDictionaryEntriesRequest,
    output: ExportDictionaryEntriesResponseContent,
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
      params: GetDictionaryRequest.mapFields(pick(["id"])),
    },
    input: GetDictionaryRequest,
    output: GetDictionaryResponseContent,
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
      params: GetFeedRequest.mapFields(pick(["id"])),
    },
    input: GetFeedRequest,
    output: GetFeedResponseContent,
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
      params: GetFeedPolicyRequest.mapFields(pick(["id"])),
    },
    input: GetFeedPolicyRequest,
    output: GetFeedPolicyResponseContent,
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
      params: GetFixtureRequest.mapFields(pick(["fixtureId"])),
    },
    input: GetFixtureRequest,
    output: GetFixtureResponseContent,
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

const getFunctionOperation = () =>
  ({
    name: "GetFunction",
    method: "GET",
    path: "/v1/function/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFunctionRequest.mapFields(pick(["id"])),
    },
    input: GetFunctionRequest,
    output: GetFunctionResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const getQuestionSetOperation = () =>
  ({
    name: "GetQuestionSet",
    method: "GET",
    path: "/v1/question-set/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQuestionSetRequest.mapFields(pick(["id"])),
      query: GetQuestionSetRequest.mapFields(pick(["questionSetVersion"])),
    },
    input: GetQuestionSetRequest,
    output: GetQuestionSetResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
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
      query: ListDictionariesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDictionariesRequest,
    output: ListDictionariesResponseContent,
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
      query: ListFeedsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListFeedsRequest,
    output: ListFeedsResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listFunctionsOperation = () =>
  ({
    name: "ListFunctions",
    method: "GET",
    path: "/v1/functions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListFunctionsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListFunctionsRequest,
    output: ListFunctionsResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listQuestionSetVersionsOperation = () =>
  ({
    name: "ListQuestionSetVersions",
    method: "GET",
    path: "/v1/question-set/:id/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQuestionSetVersionsRequest.mapFields(pick(["id"])),
      query: ListQuestionSetVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListQuestionSetVersionsRequest,
    output: ListQuestionSetVersionsResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const listQuestionSetsOperation = () =>
  ({
    name: "ListQuestionSets",
    method: "GET",
    path: "/v1/question-sets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListQuestionSetsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListQuestionSetsRequest,
    output: ListQuestionSetsResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorInternalServerErrorException,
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
      params: ListScheduleActionsRequest.mapFields(pick(["id"])),
      query: ListScheduleActionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListScheduleActionsRequest,
    output: ListScheduleActionsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: PutFeedPolicyRequest.mapFields(pick(["id"])),
      payload: PutFeedPolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutFeedPolicyRequest,
    output: Empty(200),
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
      payload: SearchFixturesRequest.mapFields(
        pick([
          "endDate",
          "maxResults",
          "nextToken",
          "filters",
          "sport",
          "startDate",
        ]),
      ),
    },
    input: SearchFixturesRequest,
    output: SearchFixturesResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateDictionaryRequest.mapFields(pick(["id"])),
      payload: UpdateDictionaryRequest.mapFields(
        pick(["entries", "name", "language"]),
      ),
    },
    input: UpdateDictionaryRequest,
    output: UpdateDictionaryResponseContent,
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
      params: UpdateFeedRequest.mapFields(pick(["id"])),
      payload: UpdateFeedRequest.mapFields(
        pick(["outputs", "accessRoleArn", "name"]),
      ),
    },
    input: UpdateFeedRequest,
    output: UpdateFeedResponseContent,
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

const updateFunctionOperation = () =>
  ({
    name: "UpdateFunction",
    method: "PATCH",
    path: "/v1/function/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFunctionRequest.mapFields(pick(["id"])),
      payload: UpdateFunctionRequest.mapFields(
        pick([
          "requestExpression",
          "responseExpression",
          "name",
          "description",
          "eventBridgeDelivery",
          "target",
        ]),
      ),
    },
    input: UpdateFunctionRequest,
    output: UpdateFunctionResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

const updateQuestionSetOperation = () =>
  ({
    name: "UpdateQuestionSet",
    method: "PATCH",
    path: "/v1/question-set/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQuestionSetRequest.mapFields(pick(["id"])),
      payload: UpdateQuestionSetRequest.mapFields(
        pick(["yesNo", "yesNoPerOption", "name", "chooseOne"]),
      ),
    },
    input: UpdateQuestionSetRequest,
    output: UpdateQuestionSetResponseContent,
    errors: [
      elementalInferenceErrorAccessDeniedException,
      elementalInferenceErrorConflictException,
      elementalInferenceErrorInternalServerErrorException,
      elementalInferenceErrorResourceNotFoundException,
      elementalInferenceErrorTooManyRequestException,
      elementalInferenceErrorValidationException,
    ],
  }) as const;

/** Associates a resource with the feed. The resource provides the input that Elemental Inference needs in order to perform an Elemental Inference feature, such as cropping video. You always provide the resource by associating it with a feed. You can associate only one resource with each feed. With an association, a specific source media is claiming ownership of the feed. */
export const makeAssociateFeed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(associateFeedOperation()),
  );

/** Creates a custom dictionary for improving transcription accuracy. A dictionary contains custom words and phrases that the ASR engine might not recognize, such as brand names, technical terms, or proper nouns. You can reference a dictionary when configuring a smart subtitles output. */
export const makeCreateDictionary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(createDictionaryOperation()),
  );

/** Creates a feed. The feed is the target for the live media stream that is being sent by the calling application. An example of a calling application is AWS Elemental MediaLive. */
export const makeCreateFeed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(createFeedOperation()),
  );

/** Creates a function. A function analyzes a feed by building a request from the feed's media and metadata, optionally sending that request to an Amazon Bedrock model in your account, and publishing the result to the feed's metadata timeline. */
export const makeCreateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(createFunctionOperation()),
  );

/** Creates a question set. Use a question set to get answers about content that's specific to your business, in addition to the built-in contextual metadata classifications. A question set contains your own questions. You ask Elemental Inference these questions about each shot or scene of the media in a contextual metadata output, and Elemental Inference answers each question with scores. To use a question set, reference it in the customQuestions property of the contextual metadata configuration of a feed output. */
export const makeCreateQuestionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(createQuestionSetOperation()),
  );

/** Publishes the DRAFT version of the specified question set as a new version. The new version has the same name and questions as DRAFT, and you can't change it. DRAFT doesn't change, so you can continue to update it. */
export const makeCreateQuestionSetVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      createQuestionSetVersionOperation(),
    ),
  );

/** Creates a schedule action on a feed. A schedule action applies configuration changes to the feed at a time that you specify, in the same way as an UpdateFeed request. */
export const makeCreateScheduleAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      createScheduleActionOperation(),
    ),
  );

/** Deletes the specified dictionary. You cannot delete a dictionary that is referenced by a feed. You must first remove the dictionary reference from the feed's subtitling configuration. */
export const makeDeleteDictionary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteDictionaryOperation()),
  );

/** Deletes the specified feed. You can delete the feed at any time. Elemental Inference doesn't block you from deleting a feed when the calling application is calling PutMedia or GetMetadata on that feed, although both these calls will start to fail. For more information about managing inactive feeds, see the Elemental Inference User Guide. */
export const makeDeleteFeed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteFeedOperation()),
  );

/** Deletes the resource-based policy attached to the specified feed. After you delete the policy, the operation revokes the cross-account access that the policy granted. Success means AWS accepted the request. */
export const makeDeleteFeedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteFeedPolicyOperation()),
  );

/** Deletes a function. If any feed still references the function, the operation returns a ConflictException. A disabled function output still references the function. Use GetFunction to find those feeds, then remove the function output from each one with UpdateFeed, or delete the feed, before retrying. */
export const makeDeleteFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteFunctionOperation()),
  );

/** Deletes the specified question set, including its DRAFT version and all its published versions. You can't delete a question set while any feed references any of its versions, including an archived feed. You must first remove the question set from the customQuestions configuration of each feed output that references it, or delete those feeds. */
export const makeDeleteQuestionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(deleteQuestionSetOperation()),
  );

/** Deletes a published version of the specified question set. You can't delete a version while a feed references it, including an archived feed. You can't restore a deleted version, and Elemental Inference doesn't reuse its number. Success means AWS accepted the request. */
export const makeDeleteQuestionSetVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      deleteQuestionSetVersionOperation(),
    ),
  );

/** Deletes a schedule action from a feed. A deleted action never runs. */
export const makeDeleteScheduleAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      deleteScheduleActionOperation(),
    ),
  );

/** Releases the resource (the source media) that is associated with this feed. The outputs in the feed become DISABLED. */
export const makeDisassociateFeed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(disassociateFeedOperation()),
  );

/** Exports the entries from the specified dictionary. */
export const makeExportDictionaryEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      exportDictionaryEntriesOperation(),
    ),
  );

/** Retrieves information about the specified dictionary. */
export const makeGetDictionary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getDictionaryOperation()),
  );

/** Retrieves information about the specified feed. */
export const makeGetFeed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFeedOperation()),
  );

/** Retrieves the resource-based policy attached to the specified feed. */
export const makeGetFeedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFeedPolicyOperation()),
  );

/** Retrieves information about the specified fixture (a sports event, such as a specific basketball game). You obtain a fixtureId from SearchFixtures, or from the clipping output of a feed. */
export const makeGetFixture = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFixtureOperation()),
  );

/** Retrieves the details of a function, including its expressions, the media context that Elemental Inference derived from the request expression, and the feeds that currently reference it. */
export const makeGetFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getFunctionOperation()),
  );

/** Retrieves information about the specified question set at one version. By default, GetQuestionSet returns the DRAFT version. To retrieve a published version, specify questionSetVersion. */
export const makeGetQuestionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(getQuestionSetOperation()),
  );

/** Lists the dictionaries in your account. This call returns one page. Use listDictionariesPages to read subsequent pages. */
export const makeListDictionaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(listDictionariesOperation()),
  );

/** Displays a list of feeds that belong to this AWS account. This call returns one page. Use listFeedsPages to read subsequent pages. */
export const makeListFeeds = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(listFeedsOperation()),
  );

/** Lists the functions in this account, in this Region. Each entry is a summary. To get the expressions of a function, use GetFunction. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(listFunctionsOperation()),
  );

/** Lists the versions of the specified question set. The list starts with the DRAFT version, followed by the published versions from the highest version number to the lowest. The list doesn't include deleted versions. This call returns one page. Use listQuestionSetVersionsPages to read subsequent pages. */
export const makeListQuestionSetVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      listQuestionSetVersionsOperation(),
    ),
  );

/** Lists the question sets in your account. The response doesn't include the questions in each question set. To retrieve them, use GetQuestionSet. This call returns one page. Use listQuestionSetsPages to read subsequent pages. */
export const makeListQuestionSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(listQuestionSetsOperation()),
  );

/** Displays a list of the schedule actions on a feed, including the status of each action and, for a failed action, information about why it failed. This call returns one page. Use listScheduleActionsPages to read subsequent pages. */
export const makeListScheduleActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      listScheduleActionsOperation(),
    ),
  );

/** List all tags that are on an Elemental Inference resource in the current region. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(
      listTagsForResourceOperation(),
    ),
  );

/** Attaches or replaces a resource-based policy on the specified feed. A resource-based policy grants cross-account access to the feed. Success means AWS accepted the request. */
export const makePutFeedPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(putFeedPolicyOperation()),
  );

/** Searches for the fixtures (sports events, such as a specific basketball game) that are available for a sport in a date window. Each fixture in the response includes a fixtureId that you specify in the clipping output of a feed, so that Elemental Inference maps the event data for that fixture onto the clipping metadata. This operation is paginated: if there are more fixtures than fit in one page, the response includes a nextToken that you pass in a subsequent request. This call returns one page. Use searchFixturesPages to read subsequent pages. */
export const makeSearchFixtures = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(searchFixturesOperation()),
  );

/** Associates the specified tags to the resource identified by the specified resourceArn in the current region. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(tagResourceOperation()),
  );

/** Deletes specified tags from the specified resource in the current region. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(untagResourceOperation()),
  );

/** Updates the specified dictionary. */
export const makeUpdateDictionary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(updateDictionaryOperation()),
  );

/** Updates the name and/or outputs in a feed. */
export const makeUpdateFeed = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(updateFeedOperation()),
  );

/** Updates a function. Include only the parameters that you want to change; parameters that you don't include aren't affected. Elemental Inference validates the updated expressions in the same way as CreateFunction. */
export const makeUpdateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(updateFunctionOperation()),
  );

/** Updates the DRAFT version of the specified question set. UpdateQuestionSet doesn't create a version and doesn't change published versions. To publish the updated DRAFT as a new version, use CreateQuestionSetVersion. */
export const makeUpdateQuestionSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elementalInferenceService)(updateQuestionSetOperation()),
  );

/** The makeElementalInferenceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElementalInferenceClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elementalInferenceService);
    const bindOperationPages = aws.bindOperationPages(
      elementalInferenceService,
    );
    const listDictionariesOperationDefinition = listDictionariesOperation();
    const listFeedsOperationDefinition = listFeedsOperation();
    const listFunctionsOperationDefinition = listFunctionsOperation();
    const listQuestionSetVersionsOperationDefinition =
      listQuestionSetVersionsOperation();
    const listQuestionSetsOperationDefinition = listQuestionSetsOperation();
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
      /** Creates a function. A function analyzes a feed by building a request from the feed's media and metadata, optionally sending that request to an Amazon Bedrock model in your account, and publishing the result to the feed's metadata timeline. */
      createFunction: bindOperation(createFunctionOperation()),
      /** Creates a question set. Use a question set to get answers about content that's specific to your business, in addition to the built-in contextual metadata classifications. A question set contains your own questions. You ask Elemental Inference these questions about each shot or scene of the media in a contextual metadata output, and Elemental Inference answers each question with scores. To use a question set, reference it in the customQuestions property of the contextual metadata configuration of a feed output. */
      createQuestionSet: bindOperation(createQuestionSetOperation()),
      /** Publishes the DRAFT version of the specified question set as a new version. The new version has the same name and questions as DRAFT, and you can't change it. DRAFT doesn't change, so you can continue to update it. */
      createQuestionSetVersion: bindOperation(
        createQuestionSetVersionOperation(),
      ),
      /** Creates a schedule action on a feed. A schedule action applies configuration changes to the feed at a time that you specify, in the same way as an UpdateFeed request. */
      createScheduleAction: bindOperation(createScheduleActionOperation()),
      /** Deletes the specified dictionary. You cannot delete a dictionary that is referenced by a feed. You must first remove the dictionary reference from the feed's subtitling configuration. */
      deleteDictionary: bindOperation(deleteDictionaryOperation()),
      /** Deletes the specified feed. You can delete the feed at any time. Elemental Inference doesn't block you from deleting a feed when the calling application is calling PutMedia or GetMetadata on that feed, although both these calls will start to fail. For more information about managing inactive feeds, see the Elemental Inference User Guide. */
      deleteFeed: bindOperation(deleteFeedOperation()),
      /** Deletes the resource-based policy attached to the specified feed. After you delete the policy, the operation revokes the cross-account access that the policy granted. Success means AWS accepted the request. */
      deleteFeedPolicy: bindOperation(deleteFeedPolicyOperation()),
      /** Deletes a function. If any feed still references the function, the operation returns a ConflictException. A disabled function output still references the function. Use GetFunction to find those feeds, then remove the function output from each one with UpdateFeed, or delete the feed, before retrying. */
      deleteFunction: bindOperation(deleteFunctionOperation()),
      /** Deletes the specified question set, including its DRAFT version and all its published versions. You can't delete a question set while any feed references any of its versions, including an archived feed. You must first remove the question set from the customQuestions configuration of each feed output that references it, or delete those feeds. */
      deleteQuestionSet: bindOperation(deleteQuestionSetOperation()),
      /** Deletes a published version of the specified question set. You can't delete a version while a feed references it, including an archived feed. You can't restore a deleted version, and Elemental Inference doesn't reuse its number. Success means AWS accepted the request. */
      deleteQuestionSetVersion: bindOperation(
        deleteQuestionSetVersionOperation(),
      ),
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
      /** Retrieves the details of a function, including its expressions, the media context that Elemental Inference derived from the request expression, and the feeds that currently reference it. */
      getFunction: bindOperation(getFunctionOperation()),
      /** Retrieves information about the specified question set at one version. By default, GetQuestionSet returns the DRAFT version. To retrieve a published version, specify questionSetVersion. */
      getQuestionSet: bindOperation(getQuestionSetOperation()),
      /** Lists the dictionaries in your account. This call returns one page. Use listDictionariesPages to read subsequent pages. */
      listDictionaries: bindOperation(listDictionariesOperationDefinition),
      /** Displays a list of feeds that belong to this AWS account. This call returns one page. Use listFeedsPages to read subsequent pages. */
      listFeeds: bindOperation(listFeedsOperationDefinition),
      /** Lists the functions in this account, in this Region. Each entry is a summary. To get the expressions of a function, use GetFunction. This call returns one page. Use listFunctionsPages to read subsequent pages. */
      listFunctions: bindOperation(listFunctionsOperationDefinition),
      /** Lists the versions of the specified question set. The list starts with the DRAFT version, followed by the published versions from the highest version number to the lowest. The list doesn't include deleted versions. This call returns one page. Use listQuestionSetVersionsPages to read subsequent pages. */
      listQuestionSetVersions: bindOperation(
        listQuestionSetVersionsOperationDefinition,
      ),
      /** Lists the question sets in your account. The response doesn't include the questions in each question set. To retrieve them, use GetQuestionSet. This call returns one page. Use listQuestionSetsPages to read subsequent pages. */
      listQuestionSets: bindOperation(listQuestionSetsOperationDefinition),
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
      /** Updates a function. Include only the parameters that you want to change; parameters that you don't include aren't affected. Elemental Inference validates the updated expressions in the same way as CreateFunction. */
      updateFunction: bindOperation(updateFunctionOperation()),
      /** Updates the DRAFT version of the specified question set. UpdateQuestionSet doesn't create a version and doesn't change published versions. To publish the updated DRAFT as a new version, use CreateQuestionSetVersion. */
      updateQuestionSet: bindOperation(updateQuestionSetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDictionariesPages: bindOperationPages(
        listDictionariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFeedsPages: bindOperationPages(listFeedsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionsPages: bindOperationPages(listFunctionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQuestionSetVersionsPages: bindOperationPages(
        listQuestionSetVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQuestionSetsPages: bindOperationPages(
        listQuestionSetsOperationDefinition,
      ),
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
